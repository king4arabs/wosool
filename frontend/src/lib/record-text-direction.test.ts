import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import test from "node:test"

// Programs, sponsors and events are often entered in English only. On an Arabic page that
// text inherits right-to-left direction, so punctuation and numbers move to the wrong end
// ("growth metrics, and traction playbooks." renders as ".growth metrics…", "6 weekly
// workshops" as "weekly workshops 6"). Record text is wrapped in <bdi>, which isolates it and
// takes its direction from the text itself, while the card keeps the page's alignment.
// (dir="auto" on the block fixes the order too but left-aligns English titles beside
// right-aligned icons and badges.)
const sections = join(process.cwd(), "src", "components", "sections")

const cards: Record<string, RegExp> = {
  "ProgramCard.tsx": /\{(?:program\.(?:name|description|duration)|benefit)\}/,
  "SponsorCard.tsx": /\{sponsor\.(?:name|description)\}/,
  "EventCard.tsx": /\{text\.(?:title|description|location)\}/,
}

for (const [file, recordText] of Object.entries(cards)) {
  test(`${file} isolates every piece of record text in <bdi>`, () => {
    const source = readFileSync(join(sections, file), "utf8")
    const printed = [...source.matchAll(/<(\w+)(?:\s[^<>]*?)?>(\{[^{}<]+\})</g)].filter(([, , value]) => recordText.test(value))
    assert.ok(printed.length > 0, `${file} no longer prints the expected record fields; update this test`)
    assert.deepEqual(printed.filter(([, tag]) => tag !== "bdi").map(([element]) => element), [])
  })
}
