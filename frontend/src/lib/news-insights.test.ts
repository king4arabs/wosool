import assert from "node:assert/strict"
import test from "node:test"
import { matchingInsights } from "./news-insights"

test("insights cover all three subjects in both languages", () => {
  assert.deepEqual(matchingInsights("", false).map(row => row[0]), ["Founders", "Companies", "Companies", "Entrepreneurship"])
  assert.deepEqual(matchingInsights("", true).map(row => row[0]), ["المؤسسون", "الشركات", "الشركات", "ريادة الأعمال"])
})

test("search matches across languages and returns the selected language", () => {
  assert.equal(matchingInsights("DELIVERY fees", true)[0][0], "الشركات")
  assert.equal(matchingInsights("ريادة الأعمال", false)[0][0], "Entrepreneurship")
  assert.deepEqual(matchingInsights("unrelated query", false), [])
})

test("the worker-housing insight is found in either language", () => {
  assert.equal(matchingInsights("Balady", false)[0][1], "Do you need a licence to house your workers?")
  assert.equal(matchingInsights("سكن عمالك", true)[0][1], "هل تحتاج إلى ترخيص لسكن عمالك؟")
})

test("insight titles are unique in each language so the news page can key panels by title", () => {
  for (const arabic of [false, true]) {
    const titles = matchingInsights("", arabic).map(row => row[1])
    assert.equal(new Set(titles).size, titles.length)
  }
})

