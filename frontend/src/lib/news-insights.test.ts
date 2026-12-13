import assert from "node:assert/strict"
import test from "node:test"
import { matchingInsights } from "./news-insights"

test("insights cover all three subjects in both languages", () => {
  assert.deepEqual(matchingInsights("", false).map(row => row[0]), ["Founders", "Companies", "Entrepreneurship"])
  assert.deepEqual(matchingInsights("", true).map(row => row[0]), ["المؤسسون", "الشركات", "ريادة الأعمال"])
})

test("search matches across languages and returns the selected language", () => {
  assert.equal(matchingInsights("DELIVERY fees", true)[0][0], "الشركات")
  assert.equal(matchingInsights("ريادة الأعمال", false)[0][0], "Entrepreneurship")
  assert.deepEqual(matchingInsights("unrelated query", false), [])
})
