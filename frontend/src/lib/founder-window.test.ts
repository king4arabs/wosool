import { test } from "node:test"
import assert from "node:assert/strict"
import { renderRailCard } from "./founder-window"

test("the full shuffled rail stays reachable with bounded card rendering", () => {
  const indexes = Array.from({ length: 562 }, (_, i) => i)
  for (const start of indexes) {
    const visible = indexes.filter(i => renderRailCard(i, indexes.length, start))
    assert.ok(visible.length <= 15)
    for (const i of indexes.slice(start, start + 3)) assert.ok(visible.includes(i))
  }
  assert.ok(renderRailCard(561, 562, 0))
  assert.ok(renderRailCard(42, 49, 0))
})
