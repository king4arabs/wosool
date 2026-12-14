/** Browser regression coverage for each visit's mix, search, pagination and image framing. */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { chromium } from 'playwright'

const origin = 'http://127.0.0.1:18108'
const app = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '18108'], { stdio: ['ignore', 'pipe', 'pipe'] })
let log = ''; app.stdout.on('data', value => log += value); app.stderr.on('data', value => log += value)
async function eventually(check) {
  for (let i = 0; i < 150; i++) {
    if (await check()) return
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  throw new Error(`Newsroom did not settle. ${log.slice(-2000)}`)
}
const sampleLabels = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 7: 'seven', 8: 'eight', 17: 'seventeen' }
const samples = Object.keys(sampleLabels).map(Number)
const sampleTag = total => `sample-${sampleLabels[total]}-stories`

// Measure the real boxes in DOM order so gaps, reordering and duplicate cards cannot pass as balanced rows.
async function assertRows(cards, expected, label) {
  const rects = await cards.evaluateAll(nodes => nodes.map(node => {
    const box = node.getBoundingClientRect()
    const grid = node.parentElement.getBoundingClientRect()
    return { top: box.top, left: box.left, right: box.right, width: box.width, height: box.height, direction: getComputedStyle(node.parentElement).direction, gridLeft: grid.left, gridRight: grid.right }
  }))
  const rows = []
  for (const rect of rects) {
    const last = rows.at(-1)
    if (!last || Math.abs(last[0].top - rect.top) > 1) {
      assert.ok(!last || rect.top > last[0].top, `${label}: visual order follows the DOM`)
      rows.push([rect])
    } else last.push(rect)
  }
  assert.deepEqual(rows.map(row => row.length), expected, label)
  for (const row of rows) {
    const { width, height, direction, gridLeft, gridRight } = row[0]
    assert.ok(row.every(box => Math.abs(box.width - width) <= 1), `${label}: equal card widths within each row`)
    assert.ok(row.every(box => Math.abs(box.height - height) <= 1), `${label}: cards align vertically within each row`)
    assert.ok(row.every((box, i) => !i || (direction === 'rtl' ? box.right < row[i - 1].right : box.left > row[i - 1].left)), `${label}: reading order matches DOM order`)
    assert.ok(Math.abs(Math.min(...row.map(box => box.left)) - gridLeft) <= 1, `${label}: row fills the left edge`)
    assert.ok(Math.abs(Math.max(...row.map(box => box.right)) - gridRight) <= 1, `${label}: row fills the right edge`)
  }
}

const partialRows = {
  768: { 1: [1], 2: [2], 3: [1, 1, 1], 4: [2, 2], 5: [1, 2, 2], 7: [1, 2, 2, 2], 8: [2, 2, 2, 2], 11: [1, 2, 2, 2, 2, 2], 17: [1, 2, 2, 2, 2, 2, 2, 2, 2] },
  1440: { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [1, 2, 2], 7: [1, 3, 3], 8: [2, 3, 3], 11: [2, 3, 3, 3], 17: [2, 3, 3, 3, 3, 3] },
}

function expectedRows(total, width) {
  if (width === 360) return Array(total).fill(1)
  if (partialRows[width][total]) return partialRows[width][total]
  const columns = width === 768 ? 2 : 3
  assert.equal(total % columns, 0, 'provide expectations for this partial total')
  return Array(total / columns).fill(columns)
}

const records = Array.from({ length: 36 }, (_, id) => ({
  id, slug: `fixture-news-${id}`, title: `Story ${id}`, excerpt: 'A company announcement.', content: 'Company news.',
  category: 'Funding', region: id % 2 ? 'saudi' : 'global', published_at: '2026-10-20',
  source_url: `https://publisher.example/story-${id}`, source_name: 'Fixture publisher',
  companies: ['Fixture'], tags: samples.filter(total => id < total).map(sampleTag), image_url: "/fixture-news-image.svg",
  status: 'published', is_public: true,
  translations: { ar: { title: `خبر ${id}`, excerpt: 'إعلان شركة.', body: ['أخبار الشركة.'] } },
}))
let browser
try {
  await eventually(() => log.includes('Ready'))
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined })
  for (const locale of ['ar', 'en']) for (const width of [360, 768, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 } })
    await context.addInitScript(value => localStorage.setItem('wosool-locale', value), locale)
    const page = await context.newPage(); const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.origin !== origin) return route.abort()
      if (url.pathname === '/fixture-news-image.svg') return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300"><rect width="1200" height="300" fill="#253a77"/></svg>' })
      if (url.pathname === '/api/v1/news') {
        const search = (url.searchParams.get('search') || '').toLocaleLowerCase()
        const terms = search.split(/\s+/u).filter(Boolean)
        const filtered = terms.length ? records.filter(record => {
          const haystack = [record.title, record.excerpt, record.source_name, record.translations.ar.title, record.translations.ar.excerpt, ...record.companies, ...record.tags].join(' ').toLocaleLowerCase()
          return terms.every(term => haystack.includes(term))
        }) : records
        const page = Math.max(1, Number(url.searchParams.get('page')) || 1)
        const perPage = Math.max(1, Number(url.searchParams.get('per_page')) || 12)
        const lastPage = Math.max(1, Math.ceil(filtered.length / perPage))
        return route.fulfill({ json: { data: filtered.slice((page - 1) * perPage, page * perPage), meta: { current_page: page, last_page: lastPage, total: filtered.length } } })
      }
      if (url.pathname.startsWith('/api/')) return route.fulfill({ json: { data: [], meta: { last_page: 1 } } })
      return route.continue()
    })
    // Legacy links must not apply invisible region/topic restrictions or chronological sorting.
    await page.goto(origin + '/news?region=saudi&topic=Product&sort=oldest', { waitUntil: 'networkidle' })
    const section = page.locator('section[aria-labelledby="stories-title"]')
    const ids = () => section.locator('article h3 a').evaluateAll(links => links.map(link => link.getAttribute('href')))
    await eventually(async () => (await ids()).length === 12)
    assert.equal(await section.getByRole('group', { name: locale === 'ar' ? 'المنطقة' : 'Region', exact: true }).count(), 0)
    assert.equal(await section.getByRole('group', { name: locale === 'ar' ? 'الموضوع' : 'Topic', exact: true }).count(), 0)
    assert.equal(await section.getByRole('combobox', { name: locale === 'ar' ? 'الترتيب' : 'Sort', exact: true }).count(), 0)
    const cards = section.locator('article')
    const checkCards = total => assertRows(cards, expectedRows(total, width), `${locale} / ${width}px / ${total} stories`)
    const first = await ids()
    assert.equal(new Set(first).size, 12)
    assert.equal(await cards.first().getByText(locale === 'ar' ? 'خبر مختار' : 'Featured story', { exact: true }).count(), 1)
    await checkCards(12)
    await section.getByRole('button', { name: locale === 'ar' ? 'عرض المزيد' : 'Load more', exact: true }).click()
    await eventually(async () => (await ids()).length === 24)
    assert.deepEqual((await ids()).slice(0, 12), first)
    await checkCards(24)
    await section.getByRole('button', { name: locale === 'ar' ? 'عرض المزيد' : 'Load more', exact: true }).click()
    await eventually(async () => (await ids()).length === 36)
    const all = await ids()
    assert.equal(new Set(all).size, 36)
    await checkCards(36)
    await section.getByRole('searchbox').fill(locale === 'ar' ? 'خبر 1' : 'Story 1')
    await eventually(async () => (await ids()).length === 11)
    await checkCards(11)
    const searched = await ids()
    assert.equal(new Set(searched).size, searched.length)
    assert.ok(searched.every(href => /fixture-news-1(?:[0-9])?$/.test(href)))
    assert.ok(searched.includes('/news/fixture-news-19'), 'server search must reach matches beyond the first API page')
    for (const total of samples) {
      await section.getByRole('searchbox').fill(sampleTag(total))
      await eventually(async () => {
        const links = await ids()
        return links.length === Math.min(total, 12) && links.every(link => Number(link.split('-').at(-1)) < total)
      })
      if (total > 12) {
        const before = await ids()
        await section.getByRole('button', { name: locale === 'ar' ? 'عرض المزيد' : 'Load more', exact: true }).click()
        await eventually(async () => (await ids()).length === total)
        assert.deepEqual((await ids()).slice(0, 12), before)
      }
      assert.deepEqual(new Set(await ids()), new Set(records.slice(0, total).map(record => `/news/${record.slug}`)))
      await checkCards(total)
    }
    await section.getByRole('button', { name: locale === 'ar' ? 'مسح البحث' : 'Clear search', exact: true }).click()
    await eventually(async () => (await ids()).length === 12)
    assert.deepEqual(await ids(), first)
    const frame = await section.locator('article img').first().evaluate(img => ({ fit: getComputedStyle(img).objectFit, position: getComputedStyle(img).objectPosition, width: img.clientWidth, natural: img.naturalWidth }))
    assert.equal(frame.fit, 'contain'); assert.equal(frame.position, '50% 50%'); assert.ok(frame.width > 0 && frame.natural > 0)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await page.reload({ waitUntil: 'networkidle' })
    await eventually(async () => (await ids()).length === 12)
    assert.notDeepEqual(await ids(), first)
    assert.deepEqual(errors, [])
    await context.close()
  }
  console.log('News discovery: fresh visits, stable search/pagination, balanced scorecard rows, hidden filters and responsive image framing passed.')
} finally {
  if (browser) await browser.close()
  app.kill('SIGTERM')
  if (app.exitCode === null) await once(app, 'exit')
}
