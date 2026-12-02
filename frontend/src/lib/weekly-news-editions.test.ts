import assert from "node:assert/strict"
import test from "node:test"
import editions from "../data/weekly-news-editions.json"

test("weekly newsroom editions have valid, unique dates and appear newest first", () => {
  assert.ok(editions.length > 0)
  const dates = editions.map(edition => edition.publishedOn)
  assert.deepEqual(dates, [...new Set(dates)].sort().reverse())
  for (const date of dates) {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/)
    assert.equal(new Date(date + "T00:00:00Z").toISOString().slice(0, 10), date)
  }
})

test("each weekly story provides a bilingual update, founder takeaway and source", () => {
  for (const { stories } of editions) {
    assert.ok(stories.length > 0)
    assert.equal(new Set(stories.map(story => story.sourceUrl)).size, stories.length)
    for (const story of stories) {
      assert.ok(story.sourceName.trim())
      assert.equal(new URL(story.sourceUrl).protocol, "https:")
      for (const field of [story.title, story.update, story.insight]) {
        assert.ok(field.en.trim())
        assert.match(field.ar, /\p{Script=Arabic}/u)
      }
    }
  }
})
