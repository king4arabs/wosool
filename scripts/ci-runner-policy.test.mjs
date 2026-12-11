import test from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import {
  PLAYWRIGHT_RUNNER,
  assertPlaywrightRunnerPolicy,
  frontendRunner,
} from "./ci-runner-policy.mjs"

const workflow = await readFile(new URL("../.github/workflows/ci.yml", import.meta.url), "utf8")

test("pins the Playwright frontend job to the verified Ubuntu image", () => {
  assert.equal(frontendRunner(workflow), PLAYWRIGHT_RUNNER)
  assert.doesNotThrow(() => assertPlaywrightRunnerPolicy(workflow))
})

test("rejects ubuntu-latest so the Ubuntu 26.04 regression cannot return silently", () => {
  const fixture = `jobs:\n  frontend:\n    runs-on: ubuntu-latest\n    steps:\n      - run: npx playwright install --with-deps chromium\n  backend:\n    runs-on: ubuntu-latest\n`

  assert.equal(frontendRunner(fixture), "ubuntu-latest")
  assert.throws(
    () => assertPlaywrightRunnerPolicy(fixture),
    /must run on ubuntu-24\.04; found ubuntu-latest/,
  )
})

test("does not accept a runner from another job when frontend is missing one", () => {
  const fixture = `jobs:\n  frontend:\n    steps:\n      - run: npm test\n  backend:\n    runs-on: ubuntu-24.04\n`

  assert.equal(frontendRunner(fixture), null)
  assert.throws(() => assertPlaywrightRunnerPolicy(fixture), /found no runner/)
})

test("does not cross a commented next-job header to borrow its runner", () => {
  const fixture = `jobs:\n  frontend:\n    steps:\n      - run: npm test\n  backend: # backend checks\n    runs-on: ubuntu-24.04\n`

  assert.equal(frontendRunner(fixture), null)
  assert.throws(() => assertPlaywrightRunnerPolicy(fixture), /found no runner/)
})

test("accepts an inline explanation on the pinned frontend runner", () => {
  const fixture = `jobs:\n  frontend: # browser matrix\n    runs-on: ubuntu-24.04 # pinned pending upstream repair\n    steps:\n      - run: npm test\n`

  assert.equal(frontendRunner(fixture), PLAYWRIGHT_RUNNER)
  assert.doesNotThrow(() => assertPlaywrightRunnerPolicy(fixture))
})
