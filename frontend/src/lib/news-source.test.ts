import test from "node:test"
import assert from "node:assert/strict"
import news from "../data/startup-news.json"
import { localizeNewsSource } from "./news-source"

test("English pages keep the published attribution unchanged", () => {
  assert.equal(localizeNewsSource("Sooner press release via Zawya (25 November 2026)", "en"), "Sooner press release via Zawya (25 November 2026)")
  assert.equal(localizeNewsSource(undefined, "ar"), "")
})

test("Arabic pages translate the connecting words and dates but keep publisher names", () => {
  const cases: [string, string][] = [
    ["Sooner press release via Zawya (25 November 2026)", "بيان صحفي من Sooner عبر Zawya (25 نوفمبر 2026)"],
    ["Ziina company announcement via Wamda (18 November 2026)", "إعلان من شركة Ziina عبر Wamda (18 نوفمبر 2026)"],
    ["Alwaleed Philanthropies (13 Nov statement via PR Newswire)", "Alwaleed Philanthropies (بيان بتاريخ 13 نوفمبر عبر PR Newswire)"],
    ["iMENA (official announcement, 16 November 2026)", "iMENA (إعلان رسمي بتاريخ 16 نوفمبر 2026)"],
    ["EntArabi (citing MAGNiTT)", "EntArabi (نقلاً عن MAGNiTT)"],
    ["Wamda (Merak Capital company announcement)", "Wamda (إعلان من شركة Merak Capital)"],
    ["Raff press release (Zawya)", "بيان صحفي من Raff (Zawya)"],
    ["Wamda (16 November 2026)", "Wamda (16 نوفمبر 2026)"],
  ]
  for (const [english, arabic] of cases) assert.equal(localizeNewsSource(english, "ar"), arabic)
})

test("names and unknown formats pass through untouched", () => {
  for (const name of ["Reuters", "Synapse Analytics / GlobeNewswire", "BRKZ (GlobeNewswire)", "واس · Saudi Press Agency", "Penny AI"]) {
    assert.equal(localizeNewsSource(name, "ar"), name)
  }
})

test("no catalog source line shows English attribution wording on Arabic pages", () => {
  const english = /\b(press|release|statement|announcement|official|company|via|citing|interview|investor|opinion|report|January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/
  const leftovers = (news as { sourceName?: string }[])
    .map(item => localizeNewsSource(item.sourceName, "ar"))
    .filter(source => english.test(source))
  assert.deepEqual([...new Set(leftovers)], [])
})
