import fs from "node:fs"
import path from "node:path"

const allowedStatuses = new Set([
  "unverified",
  "verified-source-and-isolated-test",
  "verified-source-pending-hosted-test",
])

const requiredWebLocales = ["en", "ar"]
const requiredFeatureIds = new Set([
  "DB-READINESS-ADMIN-001",
  "DB-AGENT-CORRECTION-001",
  "EVENT-BILINGUAL-DISPLAY-001",
  "HOME-REGIONAL-METRICS-001",
  "PUBLIC-OUTAGE-RECOVERY-001",
  "EOA-APPLY-AVAILABILITY-001",
  "EOA-CONTACT-001",
  "ABOUT-BILINGUAL-PARITY-001",
  "ECOSYSTEM-CALENDAR-FILTER-001",
  "PARTNER-DIRECTORY-NAVIGATION-001",
  "FOUNDER-DIRECTORY-DISCOVERY-001",
  "WOW-SOCIAL-LINK-LABEL-001",
])

const frontendSourceCache = new Map()

function frontendSource(root) {
  if (frontendSourceCache.has(root)) return frontendSourceCache.get(root)

  const extensions = new Set([".js", ".json", ".mjs", ".ts", ".tsx"])
  const contents = []
  for (const relativeRoot of ["frontend/src", "frontend/scripts"]) {
    const directory = path.join(root, relativeRoot)
    const pending = fs.existsSync(directory) ? [directory] : []
    while (pending.length > 0) {
      const current = pending.pop()
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const absolute = path.join(current, entry.name)
        if (entry.isDirectory()) pending.push(absolute)
        else if (extensions.has(path.extname(entry.name))) contents.push(fs.readFileSync(absolute, "utf8"))
      }
    }
  }

  const joined = contents.join("\n")
  frontendSourceCache.set(root, joined)
  return joined
}

function selectorNameExists(name, source) {
  const tokens = name
    .replace(/<[^>]+>/gu, " ")
    .split(/[^\p{L}\p{N}@]+/u)
    .map((token) => token.trim().replace(/^@/u, ""))
    .filter((token) => token.length >= 2)
  return tokens.length > 0 && tokens.every((token) => source.includes(token))
}

function nextRouteExists(root, value) {
  if (!value.startsWith("/") || value.includes("..")) return false
  const segments = value.split("/").filter(Boolean)
  let candidates = [path.join(root, "frontend/src/app")]

  for (const segment of segments) {
    candidates = candidates.flatMap((directory) => {
      if (!fs.existsSync(directory)) return []
      return fs
        .readdirSync(directory, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && (entry.name === segment || /^\[[^\]]+\]$/.test(entry.name)))
        .map((entry) => path.join(directory, entry.name))
    })
  }

  return candidates.some((directory) => fs.existsSync(path.join(directory, "page.tsx")))
}

function hasDocumentedStates(states) {
  if (Array.isArray(states)) {
    return states.length >= 2 && states.every((state) => typeof state === "string" && state.trim() !== "")
  }

  return Boolean(
    states &&
      typeof states === "object" &&
      !Array.isArray(states) &&
      Object.keys(states).length >= 2 &&
      Object.entries(states).every(
        ([state, expectation]) => state.trim() !== "" && typeof expectation === "string" && expectation.trim() !== "",
      ),
  )
}

export function validateFeatureMap(map, root) {
  const problems = []
  if (map?.schema_version !== 1) problems.push("schema_version must be 1")
  if (map?.project !== "wosool") problems.push("project must be wosool")
  if (map?.repository !== "king4arabs/wosool") problems.push("repository must be king4arabs/wosool")
  if (!Array.isArray(map?.features) || map.features.length === 0) problems.push("features must be a non-empty array")

  const ids = new Set()
  for (const feature of map?.features || []) {
    if (!/^([A-Z]+-)+[0-9]{3}$/.test(feature?.id || "")) problems.push(`invalid feature id: ${feature?.id || "missing"}`)
    if (ids.has(feature?.id)) problems.push(`duplicate feature id: ${feature.id}`)
    ids.add(feature?.id)
    if (!allowedStatuses.has(feature?.status)) problems.push(`invalid status for ${feature?.id || "missing"}`)
    if (!hasDocumentedStates(feature?.states)) problems.push(`states missing for ${feature?.id || "missing"}`)

    if (feature?.platforms?.includes("web")) {
      if (
        !Array.isArray(feature?.steps) ||
        feature.steps.length < 2 ||
        !feature.steps.every((step) => typeof step === "string" && step.trim() !== "")
      ) {
        problems.push(`steps missing for ${feature?.id || "missing"}`)
      }
      if (!Array.isArray(feature?.selectors) || feature.selectors.length === 0) {
        problems.push(`selectors missing for ${feature?.id || "missing"}`)
      } else {
        for (const selector of feature.selectors) {
          if (typeof selector?.role !== "string" || selector.role.trim() === "") {
            problems.push(`selector role missing for ${feature?.id || "missing"}`)
          }
          for (const locale of requiredWebLocales) {
            if (typeof selector?.name?.[locale] !== "string" || selector.name[locale].trim() === "") {
              problems.push(`selector name ${locale} missing for ${feature?.id || "missing"}`)
            } else if (!selectorNameExists(selector.name[locale], frontendSource(root))) {
              problems.push(`selector name ${locale} drift for ${feature?.id || "missing"}: ${selector.name[locale]}`)
            }
          }
        }
      }
    }

    for (const [label, relative] of Object.entries({
      entry_source: feature?.entry_point?.source,
      implementation: feature?.evidence?.implementation,
      test: feature?.evidence?.test,
    })) {
      if (typeof relative !== "string" || relative === "" || path.isAbsolute(relative) || relative.includes("..")) {
        problems.push(`${label} path invalid for ${feature?.id || "missing"}`)
      } else if (!fs.existsSync(path.join(root, relative))) {
        problems.push(`${label} path missing for ${feature?.id || "missing"}: ${relative}`)
      }
    }

    const source = feature?.entry_point?.source
    const value = feature?.entry_point?.value
    if (typeof source === "string" && typeof value === "string" && fs.existsSync(path.join(root, source))) {
      const contents = fs.readFileSync(path.join(root, source), "utf8")
      const token = feature.entry_point.type === "http" ? value.split("/").at(-1) : value
      if (!contents.includes(token)) problems.push(`entry point drift for ${feature.id}: ${value}`)

      if (feature.entry_point.type === "http" && feature?.platforms?.includes("web")) {
        if (!nextRouteExists(root, value)) {
          problems.push(`entry point route missing for ${feature.id}: ${value}`)
        }
      }
    }
  }

  for (const id of requiredFeatureIds) {
    if (!ids.has(id)) problems.push(`required feature missing: ${id}`)
  }

  return problems
}
