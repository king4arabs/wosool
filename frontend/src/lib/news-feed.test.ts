import test from "node:test"
import assert from "node:assert/strict"
import { relatedNews, curatedNews, mergeNews, companyMatches, safeNewsUrl, newsDate, newsPillars, NEWS_PILLARS_SINCE } from "./news-feed"
import { companyAliases, newsFounders } from "./founder-spotlight"
import { getLocalizedNewsContent } from "./news-content"
import type { NewsItem } from "../types"

const story: NewsItem = { id: "n1", slug: "real-story", title: "Real reporting", excerpt: "Real details", content: "First paragraph.\n\nSecond paragraph.", category: "Funding", publishedAt: "2026-09-01", author: "Publisher", tags: [], companies: ["Foodics"] }

test("published content is never replaced with legacy invented demo news", () => {
  const localized = getLocalizedNewsContent(story, "ar")
  assert.equal(localized.title, story.title)
  assert.deepEqual(localized.body, ["First paragraph.", "Second paragraph."])
})

test("source merge deduplicates, prefers live corrections and sorts by publication", () => {
  const sourceUrl = "https://www.wamda.com/example"
  const snapshot = { ...story, sourceUrl }
  const correction = { ...snapshot, id: "100", title: "Corrected reporting" }
  const older = { ...story, slug: "older", publishedAt: "2025-01-01" }
  assert.deepEqual(mergeNews([correction, older], [snapshot]).map(item => item.title), ["Corrected reporting", "Real reporting"])
})

test("RSS duplicates preserve the independent brief and its offline-readable route", () => {
  const snapshot = { ...story, sourceUrl: "https://www.microsoft.com/story" }
  const rss = { ...snapshot, slug: "rss-generated-hash", content: "", excerpt: "Publisher excerpt" }
  assert.deepEqual(mergeNews([rss], [snapshot]), [snapshot])
})

test("profile news uses exact company associations, not incidental mentions", () => {
  assert.equal(companyMatches(story, ["foodics"]), true)
  assert.equal(companyMatches(story, ["Food"]), false)
  assert.equal(companyMatches({ ...story, companies: [] }, ["Real reporting"]), false)
  assert.equal(companyMatches({ ...story, companies: [], tags: ["Foodics"] }, ["foodics"]), true)
  assert.equal(newsFounders(story)[0]?.slug, "foodics")
  assert.ok(companyAliases(["فودكس", "foodics"]).includes("Foodics"))
})

test("external news URLs reject executable, insecure and credentialed links", () => {
  for (const value of ["javascript:alert(1)", "http://example.com", "//example.com", `https://${"reader"}@example.com`]) assert.equal(safeNewsUrl(value), undefined)
  assert.equal(safeNewsUrl("https://www.wamda.com/story"), "https://www.wamda.com/story")
  assert.equal(newsDate("", "en"), "Date unavailable")
})

test("curated newsroom has unique, dated, sourced stories with credited images when present", () => {
  assert.ok(curatedNews.length >= 30)
  assert.equal(new Set(curatedNews.map(item => item.slug)).size, curatedNews.length)
  assert.equal(new Set(curatedNews.map(item => item.sourceUrl)).size, curatedNews.length)
  for (const item of curatedNews) {
    assert.ok(safeNewsUrl(item.sourceUrl))
    // Stories without a verified publisher image render a branded source tile instead.
    if (item.imageUrl) assert.ok((safeNewsUrl(item.imageUrl) || item.imageUrl.startsWith("/")) && item.imageCredit, item.slug)
    assert.ok(item.sourceName && item.content && item.translations?.ar.body.length)
    assert.ok(Date.parse(item.publishedAt) <= Date.now())
  }
})

test("Saudi and GCC coverage carries region, key facts and Arabic key facts", () => {
  const regional = curatedNews.filter(item => item.region && item.region !== "global")
  assert.ok(regional.filter(item => item.region === "saudi").length >= 8)
  for (const item of regional) {
    assert.ok((item.keyFacts?.length ?? 0) >= 3, item.slug)
    assert.equal(item.translations?.ar.keyFacts?.length, item.keyFacts?.length, item.slug)
  }
})

test("new stories carry an editorial pillar and a reference, with Saudi coverage leading", () => {
  const recent = curatedNews.filter(item => item.publishedAt >= NEWS_PILLARS_SINCE)
  assert.ok(recent.length >= 10)
  for (const item of recent) {
    assert.ok(newsPillars(item).length >= 1, `${item.slug} needs a newsroom topic tag`)
    assert.ok(safeNewsUrl(item.sourceUrl) && item.sourceName, item.slug)
  }
  const regions = recent.map(item => item.region)
  assert.ok(regions.filter(region => region === "saudi").length >= regions.filter(region => region === "gcc").length)
  for (const host of ["zto.sa", "jawlah.co"]) {
    assert.ok(recent.some(item => new URL(item.sourceUrl!).hostname.endsWith(host)), `${host} should be represented in current coverage`)
  }
})

test("related news prefers the same company, then the same region", () => {
  const barq = curatedNews.find(item => item.slug === "barq-329-million-series-a-unicorn")!
  const related = relatedNews(barq, curatedNews)
  assert.ok(related.length > 0)
  assert.ok(related.every(item => item.slug !== barq.slug))
  assert.ok(related[0].companies?.includes("Barq"))
})

test("Saudi Endeavor and TalMal sourced briefs preserve real dates and Arabic facts", () => {
  for (const [slug, date] of [
    ["endeavor-saudi-entrepreneurs-2025-revenue-october-2026", "2026-10-30"],
    ["talmal-saudi-preseed-september-2026", "2026-09-21"],
  ]) {
    const item = curatedNews.find(story => story.slug === slug)!
    assert.ok(item, slug)
    assert.equal(item.region, "saudi")
    assert.equal(item.publishedAt, date)
    assert.equal(item.keyFacts?.length, item.translations?.ar.keyFacts?.length)
    assert.ok(item.translations?.ar.body.length)
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.equal(item.imageUrl, "")
  }
})

test("3 November sourced briefs preserve verified publication dates, bilingual facts and image rights", () => {
  for (const [slug, date, region] of [
    ["pif-aramco-humain-transaction-november-2026", "2026-11-01", "saudi"],
    ["mozn-humain-strategic-investment-august-2026", "2026-08-03", "saudi"],
    ["1001-sovereign-ai-series-a-june-2026", "2026-06-30", "gcc"],
  ] as const) {
    const item = curatedNews.find(story => story.slug === slug)!
    assert.ok(item, slug)
    assert.equal(item.publishedAt, date)
    assert.equal(item.region, region)
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(item.translations?.ar.body.length)
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.equal(item.imageUrl, "")
  }
})

test('2 November verified stories retain dated Arabic and English facts without process copy', () => {
  for (const [slug, date] of [
    ['erad-22m-series-a-september-2026', '2026-09-28'],
    ['tracxn-uae-tech-nine-months-2026', '2026-10-30'],
    ['solink-over-100m-funding-october-2026', '2026-10-29'],
    ['abwab-ai-four-million-seed-september-2026', '2026-09-21'],
  ]) {
    const item = curatedNews.find(story => story.slug === slug)!
    assert.ok(item, slug)
    assert.equal(item.publishedAt, date)
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.equal(item.imageUrl, '')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(item.content && item.translations?.ar.body[0])
  }
  const endeavor = curatedNews.find(story => story.slug === 'endeavor-saudi-entrepreneurs-2025-revenue-october-2026')!
  assert.ok(endeavor)
  assert.doesNotMatch(endeavor.content, /Wosool (?:revenue|membership)/)
  assert.doesNotMatch(endeavor.translations!.ar.body.join(' '), /إيرادات «وصول»|أرقام عضويتها/)
})

test('4 November sourced briefs retain real dates, Arabic facts and licensed-image safeguards', () => {
  for (const [slug, date, region] of [
    ['aya-seven-million-series-a-april-2026', '2026-04-16', 'saudi'],
    ['sheraa-nestle-nextgen-founders-october-2026', '2026-10-29', 'gcc'],
    ['percent-labs-syria-seed-undisclosed-november-2026', '2026-11-02', 'mena'],
  ] as const) {
    const item = curatedNews.find(story => story.slug === slug)!
    assert.ok(item, slug)
    assert.equal(item.publishedAt, date)
    assert.equal(item.region, region)
    assert.equal(item.imageUrl, '')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.ok(item.translations?.ar.body[0]?.length)
  }
})

test('RABEH sourced stories link to its founder without implying membership', () => {
  const articles = curatedNews.filter(item => item.companies?.includes('RABEH Financial'))
  assert.equal(articles.length, 3)
  for (const item of articles) {
    assert.equal(item.region, 'saudi')
    assert.equal(item.imageUrl, '/startup-directory/rabeh-logo.webp')
    assert.equal(item.imageCredit, 'RABEH')
    assert.equal(item.keyFacts?.length, item.translations?.ar.keyFacts?.length)
    assert.equal(newsFounders(item).some(founder => founder.slug === 'mohammed-alsolami-rabeh'), true)
  }
  assert.deepEqual(articles.map(item => item.publishedAt).sort(), ['2024-03-06', '2025-09-17', '2026-09-03'])
})

test('RABEH public briefs do not contain internal membership review notes', () => {
  const award = curatedNews.find(item => item.slug === 'rabeh-wins-moneysurge-seed-award-money2020-september-2025')!
  assert.ok(award)
  assert.doesNotMatch(award.content, /membership in Wosool/i)
  assert.doesNotMatch(award.translations!.ar.body.join(' '), /عضوية وصول/)
})


test('6 November news briefs retain primary source dates, bilingual facts and safe image fallbacks', () => {
  for (const [slug, date, region] of [
    ['humain-cntxt-enterprise-ai-platform-november-2026', '2026-11-03', 'saudi'],
    ['mamun-oman-three-million-seed-november-2026', '2026-11-04', 'gcc'],
    ['journify-twelve-million-series-a-november-2026', '2026-11-03', 'gcc'],
    ['kalepa-75-million-series-b-november-2026', '2026-11-05', 'global'],
  ] as const) {
    const item = curatedNews.find(story => story.slug === slug)!
    assert.ok(item, slug)
    assert.equal(item.publishedAt, date)
    assert.equal(item.region, region)
    assert.equal(item.imageUrl, '')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.ok(item.content && item.translations?.ar.body[0])
  }
})

test('11 November Persona and AIREV stories keep source dates and link to verified founders', () => {
  for (const [slug, date, region] of [
    ['persona-630k-preseed-november-2026', '2026-11-05', 'saudi'],
    ['airev-terra-invest-strategic-november-2026', '2026-11-04', 'gcc'],
  ] as const) {
    const item = curatedNews.find(story => story.slug === slug)!
    assert.ok(item, slug)
    assert.equal(item.publishedAt, date)
    assert.equal(item.region, region)
    assert.equal(item.imageUrl, '')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(item.content && item.translations?.ar.body[0])
    assert.ok(safeNewsUrl(item.sourceUrl))
  }
  const persona = curatedNews.find(story => story.slug === 'persona-630k-preseed-november-2026')!
  assert.ok(newsFounders(persona).some(founder => founder.slug === 'adel-el-masri-persona'))
  const airev = curatedNews.find(story => story.slug === 'airev-terra-invest-strategic-november-2026')!
  assert.deepEqual(newsFounders(airev).map(founder => founder.slug).sort(),
    ['muhammad-khalid-airev', 'kayaan-unwalla-airev', 'youssef-youssef-airev'].sort())
})


test('13 November source-linked stories retain publication dates and founder associations', () => {
  for (const [slug, date] of [['mawsool-saudi-preseed-november-2026','2026-11-10'], ['multipolitan-two-million-preseed-november-2026','2026-11-10'], ['4401-holcim-investment-november-2026','2026-11-04']] as const) {
    const item = curatedNews.find(row => row.slug === slug)!
    assert.ok(item, slug)
    assert.equal(item.publishedAt, date)
    assert.equal(item.imageUrl, '')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(safeNewsUrl(item.sourceUrl))
  }
  assert.deepEqual(newsFounders(curatedNews.find(row => row.slug === 'mawsool-saudi-preseed-november-2026')!).map(x => x.slug).sort(), ['oday-ali-mawsool','osama-abdelhadi-mawsool'])
  assert.deepEqual(newsFounders(curatedNews.find(row => row.slug === 'multipolitan-two-million-preseed-november-2026')!).map(x => x.slug).sort(), ['lee-smith-multipolitan','nirbhay-handa-multipolitan'])
  assert.deepEqual(newsFounders(curatedNews.find(row => row.slug === '4401-holcim-investment-november-2026')!).map(x => x.slug).sort(), ['ehab-tasfai-4401','karan-khimji-4401','talal-hasan-4401'])
})


test('13 November Open RAN partnership reports overall support rather than invented funding', () => {
  const item = curatedNews.find(row => row.slug === 'alwaleed-rdia-open-ran-startups-november-2026')!
  assert.ok(item)
  assert.equal(item.publishedAt, '2026-11-13')
  assert.equal(item.region, 'saudi')
  assert.equal(item.category, 'Ecosystem')
  assert.equal(item.imageUrl, '')
  assert.equal(item.keyFacts?.length, 3)
  assert.equal(item.translations?.ar.keyFacts?.length, 3)
  assert.ok(safeNewsUrl(item.sourceUrl))
})


test('source-dated iMENA, accelerator and Daleela briefs connect to verified founders', () => {
  for (const [slug, date] of [['imena-sar802m-capital-increase-november-2026','2026-11-16'], ['sanabil-global-batch12-seven-startups-november-2026','2026-11-18'], ['daleela-clinician-led-care-430k-registrations-november-2026','2026-11-16']]) {
    const item = curatedNews.find(n => n.slug === slug)!
    assert.ok(item); assert.equal(item.publishedAt, date); assert.equal(item.imageUrl, '')
    assert.equal(item.keyFacts?.length, 3); assert.equal(item.translations?.ar.keyFacts?.length, 3); assert.ok(safeNewsUrl(item.sourceUrl))
  }
  assert.deepEqual(newsFounders(curatedNews.find(n => n.slug === 'daleela-clinician-led-care-430k-registrations-november-2026')!).map(p => p.slug).sort(), ['yousef-elsammaa-daleela','nour-emam-daleela','ahmad-abou-hashem-daleela'].sort())
  assert.deepEqual(newsFounders(curatedNews.find(n => n.slug === 'imena-sar802m-capital-increase-november-2026')!).map(p => p.slug).sort(), ['nasir-alsharif-imena','khaldoon-tabaza-imena'].sort())
})


test('Shaffra and Connect Money have actual dated source links and founder associations', () => {
  const saudi = curatedNews.find(n => n.slug === 'shaffra-riyadh-headquarters-ai-workforce-november-2026')!
  const egypt = curatedNews.find(n => n.slug === 'connect-money-3-5m-pre-series-a-saudi-morocco-november-2026')!
  for (const [story, date] of [[saudi, '2026-11-16'], [egypt, '2026-11-19']] as const) {
    assert.ok(story)
    assert.equal(story.publishedAt, date)
    assert.equal(story.imageUrl, '')
    assert.equal(story.imageCredit, '')
    assert.ok(safeNewsUrl(story.sourceUrl))
    assert.equal(story.keyFacts?.length, 3)
    assert.equal(story.translations?.ar.keyFacts?.length, 3)
  }
  assert.deepEqual(newsFounders(saudi).map(p => p.slug).sort(), ['alharith-alatawi-shaffra', 'marc-wehbi-shaffra'].sort())
  assert.deepEqual(newsFounders(egypt).map(p => p.slug).sort(), ['ayman-essawy-connect-money', 'marwan-kenawy-connect-money', 'momtaz-moussa-connect-money'].sort())
})

test('new Chipverse and Ziina briefs stay source-dated and linked to existing company profiles', () => {
  const egypt = curatedNews.find(item => item.slug === 'chipverse-pre-seed-egypt-ai-compute-november-2026')!
  const uae = curatedNews.find(item => item.slug === 'ziina-split-bill-uae-november-2026')!
  assert.ok(egypt && uae)
  for (const item of [egypt, uae]) {
    assert.equal(item.publishedAt, '2026-11-18')
    assert.equal(item.imageUrl, '')
    assert.equal(item.imageCredit, '')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(safeNewsUrl(item.sourceUrl))
  }
  assert.deepEqual(newsFounders(egypt).map(p => p.slug), ['andrew-isaac-chipverse'])
  assert.ok(newsFounders(uae).some(p => p.company_name_en === 'Ziina'))
})


test('enza and Cashi announcements keep issuer dates and bilingual evidence without unlicensed imagery', () => {
  for (const [slug, date, region] of [
    ['enza-six-million-seed-plus-november-2026', '2026-11-03', 'gcc'],
    ['proparco-cashi-sudan-equity-november-2026', '2026-11-09', 'mena'],
  ] as const) {
    const item = curatedNews.find(story => story.slug === slug)!
    assert.ok(item)
    assert.equal(item.publishedAt, date)
    assert.equal(item.region, region)
    assert.equal(item.imageUrl, '')
    assert.equal(item.imageCredit, '')
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
  }
  const enza = curatedNews.find(story => story.slug === 'enza-six-million-seed-plus-november-2026')!
  assert.deepEqual(newsFounders(enza).map(profile => profile.slug).sort(), ['hany-fekry-enza', 'hamish-houston-enza'].sort())
})


test('Tamara asset-backed financing preserves source date and company match', () => {
  const item = curatedNews.find(story => story.slug === 'tamara-mufg-standard-chartered-abf-november-2026')!
  assert.ok(item)
  assert.equal(item.publishedAt, '2026-11-23')
  assert.equal(item.region, 'saudi')
  assert.equal(item.keyFacts?.length, 3)
  assert.equal(item.translations?.ar.keyFacts?.length, 3)
  assert.equal(newsFounders(item).length, 3)
})


test('25 November briefs retain actual publication dates and source-linked founder matches', () => {
  for (const [slug, date, region] of [
    ['oori-oumla-private-market-infrastructure-november-2026', '2026-11-23', 'saudi'],
    ['invoiceq-five-million-series-a-november-2026', '2026-11-23', 'mena'],
    ['cynoia-hannibal-workspace-ai-november-2026', '2026-11-12', 'mena'],
  ] as const) {
    const item = curatedNews.find(story => story.slug === slug)!
    assert.ok(item)
    assert.equal(item.publishedAt, date)
    assert.equal(item.region, region)
    assert.equal(item.imageUrl, '')
    assert.equal(item.imageCredit, '')
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
  }
  assert.equal(newsFounders(curatedNews.find(n => n.slug === 'invoiceq-five-million-series-a-november-2026')!).length, 4)
  assert.equal(newsFounders(curatedNews.find(n => n.slug === 'cynoia-hannibal-workspace-ai-november-2026')!).length, 2)
})


test('26 November funding briefs distinguish equity, debt and future plans and match founders', () => {
  for (const [slug, region, count] of [['009-saudi-ai-preseed-november-2026', 'saudi', 2], ['sooner-uae-equity-debt-seed-november-2026', 'gcc', 3]] as const) {
    const item = curatedNews.find(n => n.slug === slug)!
    assert.ok(item)
    assert.equal(item.publishedAt, '2026-11-25')
    assert.equal(item.region, region)
    assert.equal(item.imageUrl, '')
    assert.equal(item.imageCredit, '')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.equal(newsFounders(item).length, count)
  }
})


test('27 November ecosystem briefs keep original publication dates and bilingual facts', () => {
  for (const slug of ['qatar-tech-startup-community-awards-november-2026', 'dubai-doers-summit-concludes-november-2026']) {
    const item = curatedNews.find(n => n.slug === slug)!
    assert.ok(item)
    assert.equal(item.publishedAt, '2026-11-26')
    assert.equal(item.region, 'gcc')
    assert.equal(item.imageUrl, '')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(safeNewsUrl(item.sourceUrl))
  }
})


test('28 November briefs retain source dates, bilingual facts and exact XEBO founder links', () => {
  for (const slug of ['mawj-saudi-series-a-november-2026', 'xebo-ai-egf-series-a-november-2026']) {
    const item = curatedNews.find(n => n.slug === slug)!
    assert.ok(item)
    assert.equal(item.publishedAt, '2026-11-26')
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
    assert.ok(safeNewsUrl(item.sourceUrl))
  }
  assert.deepEqual(newsFounders(curatedNews.find(n => n.slug === 'xebo-ai-egf-series-a-november-2026')!).map(n => n.slug).sort(), ['anand-nigam-xebo-ai', 'yash-sultania-xebo-ai'])
})



test('29 November briefs retain actual dates and source-backed acquisition and fund facts', () => {
  for (const [slug, date] of [['igloo-democrance-acquisition-november-2026', '2026-11-26'], ['iliad-partners-final-close-november-2026', '2026-11-25']] as const) {
    const item = curatedNews.find(n => n.slug === slug)!
    assert.ok(item)
    assert.equal(item.publishedAt, date)
    assert.equal(item.imageUrl, '')
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
  }
})



test('30 November briefs retain source publication dates and Arabic facts', () => {
  for (const [slug, date] of [['njd-games-investment-november-2026', '2026-11-23'], ['trella-pre-series-c-november-2026', '2026-11-29']] as const) {
    const item = curatedNews.find(n => n.slug === slug)!
    assert.ok(item)
    assert.equal(item.publishedAt, date)
    assert.ok(safeNewsUrl(item.sourceUrl))
    assert.equal(item.keyFacts?.length, 3)
    assert.equal(item.translations?.ar.keyFacts?.length, 3)
  }
})

test('Arabic.AI FedAI story preserves the official date and bilingual facts', () => {
  const item = curatedNews.find(n => n.slug === 'arabic-ai-fedai-november-2026')!
  assert.equal(item.publishedAt, '2026-11-27')
  assert.equal(item.keyFacts?.length, 3)
  assert.equal(item.translations?.ar.keyFacts?.length, 3)
  assert.ok(newsFounders(item).some(p => p.slug === 'nour-al-hassan'))
})


test('GlassPoint and Ziina funding preserve source dates and related founder links', () => {
  for (const [slug, day, company] of [['ziina-series-b-november-2026', '2026-11-30', 'Ziina'], ['glasspoint-gulf-investment-november-2026', '2026-11-17', 'GlassPoint']]) {
    const row = curatedNews.find(item => item.slug === slug)!
    assert.ok(row, slug)
    assert.equal(row.publishedAt, day)
    assert.equal(row.keyFacts?.length, 3)
    assert.equal(row.translations?.ar.keyFacts?.length, 3)
    assert.ok(newsFounders(row).some(p => p.company_name_en === company))
    assert.equal(row.imageUrl, '')
  }
})


test('December 4 briefs preserve source publication dates and bilingual facts', () => {
  for (const [slug, date, company] of [['nitx-seed-november-2026', '2026-12-02', 'Nitx'], ['talenteo-seed-extension-december-2026', '2026-12-01', 'Talenteo']] as const) {
    const row = curatedNews.find(n => n.slug === slug)!
    assert.equal(row.publishedAt, date)
    assert.ok(safeNewsUrl(row.sourceUrl))
    assert.equal(row.keyFacts?.length, 3)
    assert.equal(row.translations?.ar.keyFacts?.length, 3)
    assert.ok(newsFounders(row).some(p => p.company_name_en === company))
  }
  assert.ok(!curatedNews.find(n => n.slug === 'ziina-series-b-november-2026')!.content.includes('not treated as launched'))
})


test('December 5 news retains source dates and bilingual facts without fabricated imagery', () => {
  for (const [slug, date] of [['spark-horizon-sama-license-november-2026', '2026-11-30'], ['shorooq-x2-ventures-qatar-mou-december-2026', '2026-12-01'], ['reme-d-africa-business-heroes-prize-december-2026', '2026-12-03']] as const) {
    const row = curatedNews.find(n => n.slug === slug)!
    assert.equal(row.publishedAt, date)
    assert.ok(safeNewsUrl(row.sourceUrl))
    assert.equal(row.keyFacts?.length, 3)
    assert.equal(row.translations?.ar.keyFacts?.length, 3)
    assert.equal(row.imageUrl, '')
  }
  assert.ok(newsFounders(curatedNews.find(n => n.slug === 'reme-d-africa-business-heroes-prize-december-2026')!).some(p => p.slug === 'salma-tammam-reme-d'))
})

test("founder and company stories qualify independently of funding or startup status", () => {
  for (const tag of ["Founders", "Companies"]) assert.deepEqual(newsPillars({ tags: [tag] }), [tag])
})
