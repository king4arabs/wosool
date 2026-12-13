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
const requiredSelectorPairFeatureIds = new Set([
  "ABOUT-BILINGUAL-PARITY-001",
  "ECOSYSTEM-CALENDAR-FILTER-001",
])

function selectorNameExists(name, source) {
  const tokens = name
    .replace(/<[^>]+>/gu, " ")
    .split(/[^\p{L}\p{N}@]+/u)
    .map((token) => token.trim().replace(/^@/u, "").toLocaleLowerCase())
    .filter((token) => token.length >= 2)
  if (tokens.length === 0) return false

  const haystack = source.toLocaleLowerCase()
  let startOffset = 0
  while (startOffset < haystack.length) {
    const start = haystack.indexOf(tokens[0], startOffset)
    if (start === -1) return false
    let end = start + tokens[0].length
    let complete = true
    for (const token of tokens.slice(1)) {
      const index = haystack.indexOf(token, end)
      if (index === -1) {
        complete = false
        break
      }
      end = index + token.length
    }
    if (complete && end - start <= 512) return true
    startOffset = start + 1
  }
  return false
}

const rolePatterns = {
  button: /<button\b|getByRole\(\s*["']button["']/u,
  combobox: /<select\b|role\s*=\s*["']combobox["']|getByRole\(\s*["']combobox["']/u,
  complementary: /<aside\b|role\s*=\s*["']complementary["']|getByRole\(\s*["']complementary["']/u,
  heading: /<h[1-6]\b|getByRole\(\s*["']heading["']/u,
  link: /<Link\b|<a\b|getByRole\(\s*["']link["']/u,
  searchbox: /type\s*=\s*["']search["']|role\s*=\s*["']searchbox["']|getByRole\(\s*["']searchbox["']/u,
  status: /role\s*=\s*(?:["']status["']|\{[^}]*["']status["'][^}]*\})|getByRole\(\s*["']status["']/u,
  textbox: /<input\b|<textarea\b|getByRole\(\s*["']textbox["']/u,
}

function selectorEvidence(feature, root, problems) {
  const relativePaths = feature?.evidence?.selector_sources
  if (!Array.isArray(relativePaths) || relativePaths.length === 0) {
    problems.push(`selector evidence missing for ${feature?.id || "missing"}`)
    return ""
  }

  const contents = []
  for (const relative of relativePaths) {
    if (typeof relative !== "string" || relative === "" || path.isAbsolute(relative) || relative.includes("..")) {
      problems.push(`selector evidence path invalid for ${feature?.id || "missing"}`)
    } else if (!fs.existsSync(path.join(root, relative))) {
      problems.push(`selector evidence path missing for ${feature?.id || "missing"}: ${relative}`)
    } else {
      contents.push(fs.readFileSync(path.join(root, relative), "utf8"))
    }
  }
  return contents.join("\n")
}

function selectorPairEvidence(feature, root, problems) {
  const relativePaths = feature?.evidence?.selector_pair_sources
  if (!Array.isArray(relativePaths) || relativePaths.length === 0) {
    if (requiredSelectorPairFeatureIds.has(feature?.id)) {
      problems.push(`selector pair evidence missing for ${feature.id}`)
    }
    return ""
  }

  const contents = []
  for (const relative of relativePaths) {
    if (typeof relative !== "string" || relative === "" || path.isAbsolute(relative) || relative.includes("..")) {
      problems.push(`selector pair evidence path invalid for ${feature?.id || "missing"}`)
    } else if (!fs.existsSync(path.join(root, relative))) {
      problems.push(`selector pair evidence path missing for ${feature?.id || "missing"}: ${relative}`)
    } else {
      contents.push(fs.readFileSync(path.join(root, relative), "utf8"))
    }
  }
  return contents.join("\n")
}

function selectorPairExists(selector, source) {
  if (!source) return true
  return source.split("\n").some((line) =>
    (rolePatterns[selector.role]?.test(line) || new RegExp(`\\brole\\s*:\\s*["']${selector.role}["']`, "u").test(line)) &&
    requiredWebLocales.every((locale) => selectorNameExists(selector.name[locale], line)),
  )
}

function routeSourceMatches(value, relative) {
  if (typeof value !== "string" || !value.startsWith("/") || value.includes("..")) return false
  if (typeof relative !== "string" || !relative.startsWith("frontend/src/app/") || !relative.endsWith("/page.tsx")) {
    return false
  }

  const sourceSegments = relative.slice("frontend/src/app/".length, -"/page.tsx".length).split("/").filter(Boolean)
  const valueSegments = value.split("/").filter(Boolean)
  return (
    sourceSegments.length === valueSegments.length &&
    sourceSegments.every((segment, index) => /^\[[^\]]+\]$/.test(segment) || segment === valueSegments[index])
  )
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
      const selectorSource = selectorEvidence(feature, root, problems)
      const pairSource = selectorPairEvidence(feature, root, problems)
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
          } else if (!rolePatterns[selector.role]?.test(selectorSource)) {
            problems.push(`selector role drift for ${feature?.id || "missing"}: ${selector.role}`)
          }
          for (const locale of requiredWebLocales) {
            if (typeof selector?.name?.[locale] !== "string" || selector.name[locale].trim() === "") {
              problems.push(`selector name ${locale} missing for ${feature?.id || "missing"}`)
            } else if (!selectorNameExists(selector.name[locale], selectorSource)) {
              problems.push(`selector name ${locale} drift for ${feature?.id || "missing"}: ${selector.name[locale]}`)
            }
          }
          if (!selectorPairExists(selector, pairSource)) {
            problems.push(`selector pair drift for ${feature?.id || "missing"}: ${selector.role}`)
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
        const routeSource = feature?.entry_point?.route_source
        if (
          typeof routeSource !== "string" ||
          path.isAbsolute(routeSource) ||
          routeSource.includes("..") ||
          !fs.existsSync(path.join(root, routeSource)) ||
          !routeSourceMatches(value, routeSource)
        ) {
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
