import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"
import { validateFeatureMap } from "./lib/feature-map.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const source = JSON.parse(fs.readFileSync(path.join(root, "docs/verification/feature-map.json"), "utf8"))

test("checked-in feature map has unique identities and live evidence paths", () => {
  assert.deepEqual(validateFeatureMap(source, root), [])
})

test("feature map drift gate rejects duplicate identities, missing evidence and entry drift", () => {
  const duplicate = structuredClone(source)
  duplicate.features.push(structuredClone(duplicate.features[0]))
  assert.match(validateFeatureMap(duplicate, root).join("\n"), /duplicate feature id/)

  const missing = structuredClone(source)
  missing.features[0].evidence.test = "backend/tests/Feature/MissingTest.php"
  assert.match(validateFeatureMap(missing, root).join("\n"), /test path missing/)

  const drift = structuredClone(source)
  drift.features[1].entry_point.value = "wosool:missing-command"
  assert.match(validateFeatureMap(drift, root).join("\n"), /entry point drift/)

  const webJourney = structuredClone(source)
  webJourney.features.find((feature) => feature.id === "EVENT-BILINGUAL-DISPLAY-001").selectors = []
  assert.match(validateFeatureMap(webJourney, root).join("\n"), /selectors missing/)

  const regionalJourney = structuredClone(source)
  delete regionalJourney.features.find((feature) => feature.id === "HOME-REGIONAL-METRICS-001").selectors[1].name.ar
  assert.match(validateFeatureMap(regionalJourney, root).join("\n"), /selector name ar missing for HOME-REGIONAL-METRICS-001/)

  const missingLocaleMetadata = structuredClone(source)
  const missingLocaleFeature = missingLocaleMetadata.features.find((feature) => feature.id === "HOME-REGIONAL-METRICS-001")
  delete missingLocaleFeature.locales
  delete missingLocaleFeature.selectors[0].name.en
  assert.match(
    validateFeatureMap(missingLocaleMetadata, root).join("\n"),
    /selector name en missing for HOME-REGIONAL-METRICS-001/,
  )

  const emptySteps = structuredClone(source)
  emptySteps.features.find((feature) => feature.id === "HOME-REGIONAL-METRICS-001").steps = ["", null]
  assert.match(validateFeatureMap(emptySteps, root).join("\n"), /steps missing for HOME-REGIONAL-METRICS-001/)

  const undocumentedState = structuredClone(source)
  undocumentedState.features.find((feature) => feature.id === "HOME-REGIONAL-METRICS-001").states.success = ""
  assert.match(validateFeatureMap(undocumentedState, root).join("\n"), /states missing for HOME-REGIONAL-METRICS-001/)

  const adjacentRepository = structuredClone(source)
  adjacentRepository.repository = "another/project"
  assert.match(validateFeatureMap(adjacentRepository, root).join("\n"), /repository must be king4arabs\/wosool/)

  const removedJourney = structuredClone(source)
  removedJourney.features = removedJourney.features.filter(
    (feature) => feature.id !== "ECOSYSTEM-CALENDAR-FILTER-001",
  )
  assert.match(
    validateFeatureMap(removedJourney, root).join("\n"),
    /required feature missing: ECOSYSTEM-CALENDAR-FILTER-001/,
  )

  const inventedSelector = structuredClone(source)
  inventedSelector.features.find((feature) => feature.id === "ECOSYSTEM-CALENDAR-FILTER-001").selectors[0].name.en =
    "Deliberately nonexistent accessible heading"
  assert.match(
    validateFeatureMap(inventedSelector, root).join("\n"),
    /selector name en drift for ECOSYSTEM-CALENDAR-FILTER-001/,
  )

  const inventedRoute = structuredClone(source)
  inventedRoute.features.find((feature) => feature.id === "ECOSYSTEM-CALENDAR-FILTER-001").entry_point.value =
    "/not-a-real-route/events"
  assert.match(
    validateFeatureMap(inventedRoute, root).join("\n"),
    /entry point route missing for ECOSYSTEM-CALENDAR-FILTER-001/,
  )

  const crossFeatureSelector = structuredClone(source)
  crossFeatureSelector.features.find(
    (feature) => feature.id === "ECOSYSTEM-CALENDAR-FILTER-001",
  ).selectors[0].name.en = "The gap we work to close"
  assert.match(
    validateFeatureMap(crossFeatureSelector, root).join("\n"),
    /selector name en drift for ECOSYSTEM-CALENDAR-FILTER-001/,
  )

  const wrongRole = structuredClone(source)
  wrongRole.features.find((feature) => feature.id === "ECOSYSTEM-CALENDAR-FILTER-001").selectors[0].role =
    "checkbox"
  assert.match(
    validateFeatureMap(wrongRole, root).join("\n"),
    /selector role drift for ECOSYSTEM-CALENDAR-FILTER-001/,
  )

  const mismatchedExistingRole = structuredClone(source)
  mismatchedExistingRole.features.find(
    (feature) => feature.id === "ECOSYSTEM-CALENDAR-FILTER-001",
  ).selectors[0].role = "button"
  assert.match(
    validateFeatureMap(mismatchedExistingRole, root).join("\n"),
    /selector pair drift for ECOSYSTEM-CALENDAR-FILTER-001/,
  )

  const mismatchedExistingName = structuredClone(source)
  mismatchedExistingName.features.find(
    (feature) => feature.id === "ECOSYSTEM-CALENDAR-FILTER-001",
  ).selectors[0].name.en = "Year"
  assert.match(
    validateFeatureMap(mismatchedExistingName, root).join("\n"),
    /selector pair drift for ECOSYSTEM-CALENDAR-FILTER-001/,
  )

  const aboutWrongExistingRole = structuredClone(source)
  aboutWrongExistingRole.features.find(
    (feature) => feature.id === "ABOUT-BILINGUAL-PARITY-001",
  ).selectors[0].role = "link"
  assert.match(
    validateFeatureMap(aboutWrongExistingRole, root).join("\n"),
    /selector pair drift for ABOUT-BILINGUAL-PARITY-001/,
  )

  const reorderedExistingName = structuredClone(source)
  reorderedExistingName.features.find(
    (feature) => feature.id === "ABOUT-BILINGUAL-PARITY-001",
  ).selectors[0].name.en = "close to work we gap The"
  assert.match(
    validateFeatureMap(reorderedExistingName, root).join("\n"),
    /selector name en drift for ABOUT-BILINGUAL-PARITY-001/,
  )

  const unrelatedExistingRoute = structuredClone(source)
  unrelatedExistingRoute.features.find(
    (feature) => feature.id === "ECOSYSTEM-CALENDAR-FILTER-001",
  ).entry_point.value = "/"
  assert.match(
    validateFeatureMap(unrelatedExistingRoute, root).join("\n"),
    /entry point route missing for ECOSYSTEM-CALENDAR-FILTER-001/,
  )
})
