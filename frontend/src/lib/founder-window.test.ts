import { test } from "node:test"
import assert from "node:assert/strict"
import { founderRailLabels, renderRailCard } from "./founder-window"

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

test("each founder rail on a page gets its own region name in both languages", () => {
  for (const ar of [true, false]) {
    const plain = founderRailLabels(ar)
    const featured = founderRailLabels(ar, ar ? "مؤسسون تحت الضوء" : "Featured founders")
    const directory = founderRailLabels(ar, ar ? "جميع المؤسسين" : "All founders")
    assert.notEqual(featured.row, directory.row)
    assert.notEqual(featured.controls, directory.controls)
    assert.notEqual(featured.row, plain.row)
    assert.match(featured.row, ar ? /^مؤسسون تحت الضوء: / : /^Featured founders: /)
    assert.match(directory.row, ar ? /الأسهم/ : /arrow keys/)
    assert.deepEqual(founderRailLabels(ar, "  "), plain)
  }
  assert.equal(founderRailLabels(false).row, "Founder card row. Use arrow keys to browse.")
})
