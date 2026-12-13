import assert from "node:assert/strict"
import { test } from "node:test"
import { regionalHeroValues } from "./regional-hero-metrics"

test("regions retain four metric slots; unavailable evidence remains null", () => {
  assert.equal(regionalHeroValues.length, 4)
  for (const metrics of regionalHeroValues) {
    assert.equal(metrics.length, 4)
    for (const value of metrics) assert.ok(value === null || Number.isFinite(value))
    assert.ok(metrics[1] > 0)
  }
})

test("worldwide founder cohort is distinct from Startup Genome company coverage", () => {
  assert.equal(regionalHeroValues[3][0], 1000000)
  assert.equal(regionalHeroValues[3][1], 5500000)
})

test("December retrieval changes coverage counts without changing growth periods", () => {
  assert.deepEqual(regionalHeroValues[0], [808, 762, 7, -39])
  assert.deepEqual(regionalHeroValues[1], [2992, 2429, 3.6, -33.3])
  assert.deepEqual(regionalHeroValues[2], [10465, 7790, 12.2, -33])
  assert.deepEqual(regionalHeroValues[3], [1000000, 5500000, 65, -17])
})
