import { pathToFileURL } from "node:url"

export function validateOrigin(value, allowLocalHttp = false) {
  const url = new URL(value)
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
  if (
    (url.protocol !== "https:" && !(allowLocalHttp && local && url.protocol === "http:")) ||
    url.username || url.password || url.pathname !== "/" || url.search || url.hash
  ) throw new Error("Smoke-check target must be an HTTPS origin without paths or credentials")
  return url.origin
}

export function normalizeReleaseRevision(value) {
  if (typeof value !== "string") return null
  const revision = value.trim()
  return /^[0-9a-f]{7,40}$/i.test(revision) ? revision.toLowerCase() : null
}

export function expectedReleaseRevision(value, variableName) {
  if (typeof value !== "string" || value.trim() === "") return null
  const revision = normalizeReleaseRevision(value)
  if (!revision) throw new Error(variableName + " must be a 7-40 character hexadecimal Git revision")
  return revision
}

export function buildProbes(site, api) {
  return [
    { name: "Frontend liveness", url: site + "/health", kind: "json", status: "healthy", service: "wosool-frontend", revisionRole: "frontend" },
    { name: "Homepage", url: site + "/", kind: "html", contains: /Wosool|وصول/i },
    { name: "Accelerator page", url: site + "/eoa", kind: "html" },
    {
      name: "OpenAPI contract download",
      url: site + "/api/openapi.json",
      kind: "openapi",
      openapiVersion: "3.1.0",
      apiVersion: "1.9.0",
      operations: {
        "/api/health": "getHealth",
        "/api/ready": "getReadiness",
        "/api/v1/founders": "listFounders",
        "/api/v1/founders/discover/cards": "discoverFounders",
        "/api/v1/founders/{slug}": "getFounder",
        "/api/v1/companies": "listCompanies",
        "/api/v1/companies/{slug}": "getCompany",
        "/api/v1/news": "listNews",
        "/api/v1/news/{slug}": "getNews",
        "/api/v1/startup-directory": "listStartups",
      },
    },
    { name: "Laravel liveness", url: api + "/api/health", kind: "json", status: "healthy", revisionRole: "backend" },
    { name: "Laravel readiness", url: api + "/api/ready", kind: "json", status: "ready", revisionRole: "backend" },
    { name: "Same-origin API proxy", url: site + "/api/health", kind: "json", status: "healthy", revisionRole: "backend" },
    // Detect stale API releases that ignore the exact founder slug filter even
    // when /api/ready reports healthy. No accounts or private records are read.
    ...[["Direct", api], ["Same-origin", site]].map(([label, origin]) => ({
      name: `${label} founder slug lookup`,
      url: origin + "/api/v1/founders?slug=wosool-smoke-no-founder-0000000000000000&per_page=1",
      kind: "empty-founder-list",
    })),
    ...[["Direct", api], ["Same-origin", site]].flatMap(([label, origin]) => [
      ...["verify", "resend"].map(action => ({
        name: `${label} registration ${action}`, url: origin + "/api/v1/auth/registration/" + action,
        kind: "protected", method: "POST", expectedStatus: 401,
      })),
      { name: `${label} registration application`, url: origin + "/api/v1/registration/application", kind: "protected", expectedStatus: 401 },
      { name: `${label} registration validation`, url: origin + "/api/v1/auth/register", kind: "validation", method: "POST", expectedStatus: 422,
        fields: ["name", "email", "password", "consent"] },
    ]),
    // Empty JSON must fail validation before persistence or mail delivery.
    ...[["Direct newsletter route", api], ["Same-origin newsletter route", site]].map(([name, origin]) => ({
      name, url: origin + "/api/v1/newsletter/subscribe", kind: "validation", method: "POST", expectedStatus: 422,
    })),
  ]
}

const diagnosticHeaders = ["x-hcdn-request-id", "x-hcdn-cache-status"]

export function formatResponseDiagnostics(response) {
  const values = diagnosticHeaders.flatMap((name) => {
    const value = response.headers.get(name)
    if (!value || value.length > 160 || !/^[A-Za-z0-9._: /-]+$/.test(value)) return []
    return [`${name}=${value}`]
  })
  return values.length ? ` [${values.join("; ")}]` : ""
}

const networkErrorReasons = {
  ENOTFOUND: "DNS lookup failed",
  EAI_AGAIN: "DNS lookup timed out",
  ECONNREFUSED: "connection refused",
  ECONNRESET: "connection reset",
  EHOSTUNREACH: "host unreachable",
  ENETUNREACH: "network unreachable",
  ETIMEDOUT: "connection timed out",
  UND_ERR_CONNECT_TIMEOUT: "connection timed out",
  UND_ERR_HEADERS_TIMEOUT: "no response headers in time",
  UND_ERR_SOCKET: "connection closed by the server",
  CERT_HAS_EXPIRED: "TLS certificate expired",
  ERR_TLS_CERT_ALTNAME_INVALID: "TLS certificate does not match the host name",
  DEPTH_ZERO_SELF_SIGNED_CERT: "self-signed TLS certificate",
  UNABLE_TO_VERIFY_LEAF_SIGNATURE: "TLS certificate chain incomplete",
}

// Node's fetch reports every transport failure as "fetch failed" and keeps the
// reason in error.cause. Name only explicitly allowlisted reasons so an outage
// can be told apart from DNS, TLS or timeout problems without echoing provider
// or attacker-controlled codes.
export function describeNetworkError(error) {
  if (error?.name === "TimeoutError" || error?.name === "AbortError") {
    return "No response within 12 seconds"
  }
  let cause = error?.cause
  for (let depth = 0; depth < 3 && cause && typeof cause.code !== "string"; depth += 1) cause = cause.cause
  const code = typeof cause?.code === "string" ? cause.code : null
  if (!code || !Object.hasOwn(networkErrorReasons, code)) return "Network request failed before any HTTP response"
  return "Network request failed before any HTTP response: " + networkErrorReasons[code] + " (" + code + ")"
}

async function readJsonResponse(response) {
  try {
    return await response.json()
  } catch {
    throw new Error("Response body was not valid JSON")
  }
}

async function readHtmlResponse(response) {
  try {
    return await response.text()
  } catch {
    throw new Error("Could not read HTML response body")
  }
}

export async function probeEndpoint(spec, fetchImpl = fetch) {
  let response
  try {
    response = await fetchImpl(spec.url, {
      method: spec.method || "GET", redirect: "manual",
      headers: { Accept: spec.kind === "html" ? "text/html" : "application/json", ...(spec.kind === "validation" ? { "Content-Type": "application/json" } : {}) },
      ...(spec.kind === "validation" ? { body: "{}" } : {}),
      signal: AbortSignal.timeout(12000),
    })
  } catch (error) {
    throw new Error(describeNetworkError(error))
  }
  const expectedStatus = spec.expectedStatus || 200
  if (response.status !== expectedStatus) {
    throw new Error("Expected HTTP " + expectedStatus + "; got HTTP " + response.status + formatResponseDiagnostics(response))
  }
  const contentType = response.headers.get("content-type") || ""
  if (spec.kind === "validation") {
    if (!contentType.includes("application/json")) throw new Error("Expected JSON content type")
    const data = await readJsonResponse(response)
    if (!(spec.fields || ["email", "locale", "consent"]).every(field => Array.isArray(data?.errors?.[field]) && data.errors[field].length > 0)) {
      throw new Error(spec.fields ? "Expected current registration validation errors" : "Expected newsletter validation errors")
    }
  } else if (spec.kind === "empty-founder-list") {
    if (!contentType.includes("application/json")) throw new Error("Expected JSON public founder collection")
    const data = await readJsonResponse(response)
    if (!Array.isArray(data?.data) || data.data.length !== 0 || data?.meta?.total !== 0) {
      throw new Error("Founder slug filter is missing or returns unrelated profiles; deploy matching Laravel API before publishing account card links")
    }
  } else if (spec.kind === "protected") {
    if (!contentType.includes("application/json")) throw new Error("Expected JSON authentication response")
    const data = await readJsonResponse(response)
    if (typeof data?.message !== "string" || data.user) throw new Error("Expected unauthenticated response")
  } else if (spec.kind === "openapi") {
    if (!contentType.includes("application/json")) throw new Error("Expected JSON OpenAPI contract")
    const data = await readJsonResponse(response)
    if (data?.openapi !== spec.openapiVersion || data?.info?.version !== spec.apiVersion) {
      throw new Error(`Expected OpenAPI ${spec.openapiVersion} contract ${spec.apiVersion}`)
    }
    for (const [path, operationId] of Object.entries(spec.operations)) {
      if (data?.paths?.[path]?.get?.operationId !== operationId) {
        throw new Error(`OpenAPI contract is missing ${operationId} at ${path}`)
      }
    }
  } else if (spec.kind === "json") {
    if (!contentType.includes("application/json")) throw new Error("Expected JSON content type")
    const data = await readJsonResponse(response)
    if (data?.status !== spec.status || (spec.service && data?.service !== spec.service)) {
      throw new Error("Unexpected health status")
    }
    if (data?.revision !== undefined && data.revision !== null && !normalizeReleaseRevision(data.revision)) {
      throw new Error("Health revision is not a hexadecimal Git revision")
    }
    return { revision: normalizeReleaseRevision(data?.revision) }
  } else {
    if (!contentType.includes("text/html")) throw new Error("Expected HTML content type")
    const html = await readHtmlResponse(response)
    if (spec.contains && !spec.contains.test(html)) throw new Error("Expected Wosool homepage content")
  }

  return { revision: null }
}

export async function runSmoke(env = process.env, fetchImpl = fetch) {
  const site = validateOrigin(env.WOSOOL_SITE_ORIGIN || "https://wosool.org", env.SMOKE_ALLOW_HTTP === "1")
  const api = validateOrigin(env.WOSOOL_API_ORIGIN || "https://api.wosool.org", env.SMOKE_ALLOW_HTTP === "1")
  if (site === api) throw new Error("Site and API monitoring origins must be different")
  const expectedRevisions = {
    frontend: expectedReleaseRevision(env.WOSOOL_EXPECTED_FRONTEND_REVISION, "WOSOOL_EXPECTED_FRONTEND_REVISION"),
    backend: expectedReleaseRevision(env.WOSOOL_EXPECTED_BACKEND_REVISION, "WOSOOL_EXPECTED_BACKEND_REVISION"),
  }
  const requireReleaseRevisions = env.WOSOOL_REQUIRE_RELEASE_REVISIONS === "1"
  const probes = buildProbes(site, api)
  const observedRevisions = new Map()
  let failures = 0
  for (const spec of probes) {
    try {
      const result = await probeEndpoint(spec, fetchImpl)
      if (spec.revisionRole) {
        const revision = result.revision
        const expected = expectedRevisions[spec.revisionRole]
        const observed = observedRevisions.get(spec.revisionRole)
        if (requireReleaseRevisions && !revision) {
          throw new Error(`Missing ${spec.revisionRole} release revision`)
        }
        if (expected && revision !== expected) {
          throw new Error(`Expected ${spec.revisionRole} revision ${expected}; got ${revision || "unreported"}`)
        }
        if (observed && revision && observed !== revision) {
          throw new Error(`Conflicting ${spec.revisionRole} revisions: ${observed} and ${revision}`)
        }
        if (revision) observedRevisions.set(spec.revisionRole, revision)
        console.log(`PASS ${spec.name} revision=${revision || "unreported"}`)
      } else {
        console.log("PASS " + spec.name)
      }
    } catch (error) {
      failures += 1
      // Do not log response bodies, tokens, or session data.
      console.error("FAIL " + spec.name + ": " + (error instanceof Error ? error.message : "Request failed"))
    }
  }
  console.log("Wosool production checks: " + (probes.length - failures) + "/" + probes.length + " passed")
  return failures === 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runSmoke()
    .then((success) => { if (!success) process.exitCode = 1 })
    .catch((error) => {
      console.error("Production smoke checks could not start: " + error.message)
      process.exitCode = 1
    })
}
