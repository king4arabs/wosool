import fs from "node:fs"
import path from "node:path"

const allowedStatuses = new Set([
  "unverified",
  "verified-source-and-isolated-test",
  "verified-source-pending-hosted-test",
])

const requiredWebLocales = ["en", "ar"]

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
    }
  }

  return problems
}
