import test from "node:test"
import assert from "node:assert/strict"
import {
  buildProbes,
  describeNetworkError,
  expectedReleaseRevision,
  formatResponseDiagnostics,
  normalizeReleaseRevision,
  probeEndpoint,
  runSmoke,
  validateOrigin,
} from "./production-smoke.mjs"

function healthySmokeFetcher() {
  const probes = buildProbes("https://wosool.org", "https://api.wosool.org")
  const responses = new Map(probes.map((probe) => [probe.url + "|" + (probe.method || "GET"), probe]))
  return async (url, options) => {
    const probe = responses.get(url + "|" + options.method)
    if (probe.kind === "html") return new Response("<title>Wosool</title>", { headers: { "content-type": "text/html" } })
    if (probe.kind === "validation") {
      const fields = probe.fields || ["email", "locale", "consent"]
      return Response.json({ errors: Object.fromEntries(fields.map((field) => [field, ["Required"]])) }, { status: 422 })
    }
    if (probe.kind === "protected") return Response.json({ message: "Unauthenticated." }, { status: 401 })
    if (probe.kind === "empty-founder-list") return Response.json({ data: [], meta: { total: 0 } })
    if (probe.kind === "openapi") return Response.json({
      openapi: probe.openapiVersion,
      info: { version: probe.apiVersion },
      paths: Object.fromEntries(Object.entries(probe.operations).map(([path, operationId]) => [path, { get: { operationId } }])),
    })
    return Response.json({ status: probe.status, service: probe.service, revision: probe.revisionRole === "frontend" ? "1111111" : "2222222" })
  }
}

test("covers website, direct Laravel endpoints, and the frontend proxy", () => {
  const probes = buildProbes("https://wosool.org", "https://api.wosool.org")
  assert.equal(probes.length, 19)
  assert.ok(probes.some((p) => p.url === "https://wosool.org/api/health"))
  assert.ok(probes.some((p) => p.url === "https://api.wosool.org/api/ready"))
  assert.ok(probes.some((p) => p.url === "https://wosool.org/api/openapi.json" && p.kind === "openapi"))
  assert.deepEqual(
    probes.filter((p) => p.revisionRole).map((p) => p.revisionRole),
    ["frontend", "backend", "backend", "backend"],
  )
})

test("requires the downloadable OpenAPI contract and its documented operations", async () => {
  const spec = buildProbes("https://wosool.org", "https://api.wosool.org")
    .find(probe => probe.kind === "openapi")
  assert.ok(spec)
  const contract = {
    openapi: spec.openapiVersion,
    info: { version: spec.apiVersion },
    paths: Object.fromEntries(Object.entries(spec.operations).map(([path, operationId]) => [path, { get: { operationId } }])),
  }
  await probeEndpoint(spec, async () => Response.json(contract))
  await assert.rejects(
    () => probeEndpoint(spec, async () => Response.json({ ...contract, info: { version: "1.7.0" } })),
    /Expected OpenAPI 3\.1\.0 contract 1\.9\.0/,
  )
  await assert.rejects(
    () => probeEndpoint(spec, async () => Response.json({ ...contract, paths: {} })),
    /missing getHealth/,
  )
  await assert.rejects(
    () => probeEndpoint(spec, async () => new Response("<html>Not found</html>", { status: 404, headers: { "content-type": "text/html" } })),
    /Expected HTTP 200; got HTTP 404/,
  )
})

test("newsletter probes detect stale routes without submitting an address or consent", async () => {
  const probes = buildProbes("https://wosool.org", "https://api.wosool.org").filter(probe => probe.kind === "validation" && !probe.fields)
  assert.equal(probes.length, 2)
  for (const spec of probes) {
    await probeEndpoint(spec, async (_url, options) => {
      assert.equal(options.method, "POST")
      assert.equal(options.body, "{}")
      assert.equal(options.redirect, "manual")
      return Response.json({ errors: { email: ["Required"], locale: ["Required"], consent: ["Required"] } }, { status: 422 })
    })
    await assert.rejects(() => probeEndpoint(spec, async () => Response.json({ message: "Route not found" }, { status: 404 })), /Expected HTTP 422; got HTTP 404/)
    await assert.rejects(() => probeEndpoint(spec, async () => Response.json({ message: "Wrong validator" }, { status: 422 })), /newsletter validation/)
    await assert.rejects(() => probeEndpoint(spec, async () => Response.json({ message: "Accepted" }, { status: 202 })), /got HTTP 202/)
  }
})

test("requires safe origins", () => {
  assert.equal(validateOrigin("https://wosool.org/"), "https://wosool.org")
  assert.throws(() => validateOrigin("http://wosool.org"), /HTTPS origin/)
  assert.throws(() => validateOrigin("https://api.wosool.org/api"), /HTTPS origin/)
  assert.equal(validateOrigin("http://localhost:3000", true), "http://localhost:3000")
})

test("accepts a valid JSON health response", async () => {
  const spec = { url: "https://wosool.org/health", kind: "json", status: "healthy", service: "wosool-frontend" }
  const fetcher = async () => new Response('{"status":"healthy","service":"wosool-frontend","revision":"ABCDEF1234567"}', { headers: { "content-type": "application/json" } })
  assert.deepEqual(await probeEndpoint(spec, fetcher), { revision: "abcdef1234567" })
})

test("validates reported and expected release revisions without accepting arbitrary environment text", async () => {
  assert.equal(normalizeReleaseRevision(" ABCDEF1234567 "), "abcdef1234567")
  assert.equal(normalizeReleaseRevision("release-main"), null)
  assert.equal(expectedReleaseRevision("", "EXPECTED"), null)
  assert.throws(() => expectedReleaseRevision("release-main", "EXPECTED"), /EXPECTED must be/)

  const spec = { url: "https://api.wosool.org/api/health", kind: "json", status: "healthy" }
  await assert.rejects(
    () => probeEndpoint(spec, async () => Response.json({ status: "healthy", revision: "private-environment-value" })),
    /not a hexadecimal Git revision/,
  )
})

test("fails the production run when a configured expected revision does not match", async () => {
  const originalError = console.error
  const originalLog = console.log
  console.error = () => {}
  console.log = () => {}
  try {
    assert.equal(await runSmoke({
      WOSOOL_SITE_ORIGIN: "https://wosool.org",
      WOSOOL_API_ORIGIN: "https://api.wosool.org",
      WOSOOL_EXPECTED_FRONTEND_REVISION: "3333333",
      WOSOOL_EXPECTED_BACKEND_REVISION: "2222222",
    }, healthySmokeFetcher()), false)
  } finally {
    console.error = originalError
    console.log = originalLog
  }
})

test("scheduled monitoring rejects healthy endpoints with unreported release revisions", async () => {
  const baseFetcher = healthySmokeFetcher()
  const fetcher = async (url, options) => {
    const response = await baseFetcher(url, options)
    if (!url.endsWith("/health") && !url.endsWith("/ready")) return response
    const data = await response.json()
    return Response.json({ ...data, revision: null })
  }
  const errors = []
  const originalError = console.error
  const originalLog = console.log
  console.error = (...parts) => errors.push(parts.join(" "))
  console.log = () => {}
  try {
    const env = {
      WOSOOL_SITE_ORIGIN: "https://wosool.org",
      WOSOOL_API_ORIGIN: "https://api.wosool.org",
    }
    assert.equal(await runSmoke(env, fetcher), true, "default mode keeps the documented release transition")
    assert.equal(await runSmoke({ ...env, WOSOOL_REQUIRE_RELEASE_REVISIONS: "1" }, fetcher), false)
  } finally {
    console.error = originalError
    console.log = originalLog
  }
  assert.ok(errors.some(message => message.includes("Missing frontend release revision")))
  assert.ok(errors.some(message => message.includes("Missing backend release revision")))
})

test("rejects server errors, wrong types, and unhealthy dependencies", async () => {
  const spec = { url: "https://api.wosool.org/api/ready", kind: "json", status: "ready" }
  await assert.rejects(() => probeEndpoint(spec, async () => new Response("bad", { status: 503 })), /HTTP 503/)
  await assert.rejects(() => probeEndpoint(spec, async () => new Response("<html />", { headers: { "content-type": "text/html" } })), /JSON/)
  await assert.rejects(() => probeEndpoint(spec, async () => new Response('{"status":"unavailable"}', { headers: { "content-type": "application/json" } })), /health status/)
})

test("reports safe Hostinger request diagnostics without logging response bodies", async () => {
  const response = new Response("private failure details", {
    status: 500,
    headers: {
      "x-hcdn-request-id": "abc-123",
      "x-hcdn-cache-status": "DYNAMIC",
    },
  })
  assert.equal(
    formatResponseDiagnostics(response),
    " [x-hcdn-request-id=abc-123; x-hcdn-cache-status=DYNAMIC]",
  )
  await assert.rejects(
    () => probeEndpoint({ url: "https://wosool.org/", kind: "html" }, async () => response),
    (error) => error.message.includes("HTTP 500") && error.message.includes("abc-123") && !error.message.includes("private"),
  )
})

test("names the network failure behind fetch failed without logging arbitrary text", async () => {
  const fetchFailed = (cause) => Object.assign(new TypeError("fetch failed"), { cause })
  const spec = { url: "https://wosool.org/health", kind: "json", status: "healthy" }
  await assert.rejects(
    () => probeEndpoint(spec, async () => { throw fetchFailed(Object.assign(new Error("getaddrinfo ENOTFOUND wosool.org"), { code: "ENOTFOUND" })) }),
    { message: "Network request failed before any HTTP response: DNS lookup failed (ENOTFOUND)" },
  )
  assert.equal(
    describeNetworkError(fetchFailed(Object.assign(new Error("connect"), { code: "ECONNREFUSED" }))),
    "Network request failed before any HTTP response: connection refused (ECONNREFUSED)",
  )
  // undici may nest the system error one level deeper.
  assert.match(
    describeNetworkError(fetchFailed(new Error("wrapper", { cause: Object.assign(new Error("x"), { code: "CERT_HAS_EXPIRED" }) }))),
    /TLS certificate expired \(CERT_HAS_EXPIRED\)$/,
  )
  assert.equal(describeNetworkError(new DOMException("The operation was aborted due to timeout", "TimeoutError")), "No response within 12 seconds")
  // Unknown codes, shapes and injected text fall back to a fixed message.
  assert.equal(describeNetworkError(fetchFailed(Object.assign(new Error("x"), { code: "E_NEW_CODE" }))), "Network request failed before any HTTP response")
  assert.equal(describeNetworkError(fetchFailed(Object.assign(new Error("x"), { code: "HOLDOUT_MARKER" }))), "Network request failed before any HTTP response")
  assert.equal(describeNetworkError(fetchFailed(Object.assign(new Error("x"), { code: "bad\nforged-log" }))), "Network request failed before any HTTP response")
  assert.equal(describeNetworkError(new TypeError("fetch failed")), "Network request failed before any HTTP response")
})

test("keeps unknown network codes out of final smoke logs", async () => {
  const marker = "HOLDOUT_MARKER"
  const messages = []
  const originalError = console.error
  const originalLog = console.log
  console.error = (...parts) => messages.push(parts.join(" "))
  console.log = () => {}
  try {
    assert.equal(await runSmoke({
      WOSOOL_SITE_ORIGIN: "https://wosool.org",
      WOSOOL_API_ORIGIN: "https://api.wosool.org",
    }, async () => {
      throw Object.assign(new TypeError("fetch failed"), { cause: Object.assign(new Error("private"), { code: marker }) })
    }), false)
  } finally {
    console.error = originalError
    console.log = originalLog
  }
  assert.ok(messages.some(message => message.includes("Network request failed before any HTTP response")))
  assert.ok(messages.every(message => !message.includes(marker) && !message.includes("private")))
})

test("keeps malformed response bodies out of final smoke logs", async () => {
  const marker = "SyntheticBodyMarker"
  const messages = []
  const originalError = console.error
  const originalLog = console.log
  console.error = (...parts) => messages.push(parts.join(" "))
  console.log = () => {}
  try {
    assert.equal(await runSmoke({
      WOSOOL_SITE_ORIGIN: "https://wosool.org",
      WOSOOL_API_ORIGIN: "https://api.wosool.org",
    }, async (_url, options) => new Response(marker, {
      status: options.method === "POST" ? (options.headers["Content-Type"] ? 422 : 401) : 200,
      headers: { "content-type": "application/json" },
    })), false)
  } finally {
    console.error = originalError
    console.log = originalLog
  }
  assert.ok(messages.some(message => message.includes("Response body was not valid JSON")))
  assert.ok(messages.every(message => !message.includes(marker) && !message.includes("Unexpected token")))
})

test("drops malformed diagnostic headers instead of allowing log injection", () => {
  const response = { headers: { get: () => "request\nforged-log" } }
  assert.equal(formatResponseDiagnostics(response), "")
})

test("rejects an empty or placeholder homepage", async () => {
  const spec = { url: "https://wosool.org/", kind: "html", contains: /Wosool|وصول/i }
  await assert.rejects(() => probeEndpoint(spec, async () => new Response("Maintenance", { headers: { "content-type": "text/html" } })), /homepage/)
  await assert.doesNotReject(() => probeEndpoint(spec, async () => new Response("<title>Wosool</title>", { headers: { "content-type": "text/html" } })))
})

 test("registration monitoring rejects missing OTP routes and pre-OTP registration versions", async () => {
  const probes = buildProbes("https://wosool.org", "https://api.wosool.org")
  for (const spec of probes.filter(p => p.kind === "protected")) {
    await probeEndpoint(spec, async (_url, options) => {
      assert.equal(options.headers.Cookie, undefined)
      assert.equal(options.headers.Origin, undefined)
      return Response.json({ message: "Unauthenticated." }, { status: 401 })
    })
    await assert.rejects(probeEndpoint(spec, async () => Response.json({ message: "Not found" }, { status: 404 })), /got HTTP 404/)
  }
  for (const spec of probes.filter(p => p.fields)) {
    await assert.rejects(probeEndpoint(spec, async () => Response.json({ errors: { name: ["Required"], email: ["Required"], password: ["Required"] } }, { status: 422 })), /current registration/)
    await probeEndpoint(spec, async (_url, options) => {
      assert.equal(options.body, "{}")
      return Response.json({ errors: Object.fromEntries(spec.fields.map(field => [field, ["Required"]])) }, { status: 422 })
    })
  }
})

test("production smoke rejects an API version that ignores a nonexistent founder slug", async () => {
  const probes = buildProbes("https://wosool.org", "https://api.wosool.org")
    .filter(spec => spec.kind === "empty-founder-list")
  assert.equal(probes.length, 2)
  for (const spec of probes) {
    assert.match(spec.url, /\/api\/v1\/founders\?slug=/)
    await probeEndpoint(spec, async (_url, options) => {
      assert.equal(options.method, "GET")
      assert.equal(options.body, undefined)
      assert.equal(options.headers.Accept, "application/json")
      return Response.json({ data: [], meta: { total: 0 } })
    })
    await assert.rejects(
      () => probeEndpoint(spec, async () => Response.json({ data: [{ id: 1, slug: "unrelated-founder" }], meta: { total: 29 } })),
      /slug filter is missing or returns unrelated profiles/,
    )
    await assert.rejects(
      () => probeEndpoint(spec, async () => Response.json({ message: "Not found" }, { status: 404 })),
      /Expected HTTP 200; got HTTP 404/,
    )
    await assert.rejects(
      () => probeEndpoint(spec, async () => new Response("<html>Wrong route</html>", { headers: { "content-type": "text/html" } })),
      /Expected JSON public founder collection/,
    )
  }
})
