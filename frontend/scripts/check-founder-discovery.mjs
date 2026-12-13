/** Homepage discovery against isolated public API fixtures; no external requests. */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { chromium } from 'playwright'

const origin = 'http://127.0.0.1:18081'
const app = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '18081'], { stdio: ['ignore', 'pipe', 'pipe'] })
let log = ''
app.stdout.on('data', value => { log = (log + value).slice(-10000) })
app.stderr.on('data', value => { log = (log + value).slice(-10000) })
async function eventually(check) {
  for (let i = 0; i < 150; i++) {
    if (await check()) return
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  throw new Error(`Homepage discovery did not settle. ${log}`)
}
let browser
try {
  await eventually(() => log.includes('Ready'))
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined })
  for (const locale of ['ar', 'en']) for (const width of [390, 1366]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    await context.addInitScript(value => {
      if (!localStorage.getItem('wosool-locale')) localStorage.setItem('wosool-locale', value)
    }, locale)
    const page = await context.newPage()
    const errors = []
    const starts = []
    let outage = false
    page.on('pageerror', error => errors.push(error.message))
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.origin !== origin) return route.abort()
      if (!url.pathname.startsWith('/api/')) return route.continue()
      if (url.pathname === '/api/v1/founders' && url.searchParams.has('slug')) {
        assert.equal(url.searchParams.get('per_page'), '1')
        // An older backend that ignores the slug filter must never substitute a different founder.
        return route.fulfill({ json: { data: [{ id: 50, slug: 'shared-founder', name: 'Linked founder', country_code: 'SA', status: 'active', is_public: true, companies: [] }] } })
      }
      if (url.pathname === '/api/v1/founders/discover/cards') {
        starts.push(url.searchParams.get('start'))
        if (outage) return route.fulfill({ status: 503, json: { message: 'Fixture outage' } })
        const ar = route.request().headers()['x-locale'] === 'ar'
        const rows = Array.from({ length: 24 }, (_, i) => ({
          id: i + 1, slug: 'database-founder-' + i, name: i === 0 ? (ar ? 'مؤسس الاختبار' : 'Fixture Founder') : 'Person ' + i,
          sector: i < 3 ? (ar ? 'تقنيات السفر' : 'Travel technology') : (ar ? 'التعليم' : 'Education'),
          country_code: i < 12 ? 'SA' : i < 17 ? 'AE' : i < 20 ? 'EG' : 'US',
          is_public: true, status: 'active', can_communicate: false, companies: [],
        }))
        return route.fulfill({ json: { data: rows } })
      }
      return route.fulfill({ json: { data: [], meta: { last_page: 1, total: 0 } } })
    })
    await page.goto(origin)
    await eventually(() => page.evaluate(value => document.documentElement.lang === value, locale))
    const spotlight = page.locator('#founder-spotlight')
    const rail = spotlight.locator('[aria-roledescription]')
    await eventually(async () => await rail.locator('article').count() === 24)
    const ids = () => rail.locator('h3 a').evaluateAll(links => links.map(link => link.getAttribute('href')))
    const first = await ids()
    assert.equal(new Set(first).size, 24)
    assert.ok(first.every(href => href.startsWith('/founders/database-founder-')), 'Only the published API fixture supplies cards')
    const shuffle = spotlight.getByRole('button', { name: locale === 'ar' ? 'اعرض مجموعة أخرى من المؤسسين' : 'Show another founder mix', exact: true })
    await shuffle.click()
    await eventually(async () => JSON.stringify(await ids()) !== JSON.stringify(first))
    const shuffled = await ids()
    const search = spotlight.getByRole('searchbox')
    await search.fill(locale === 'ar' ? 'مؤسس الاختبار' : 'Fixture Founder')
    await eventually(async () => await rail.locator('article').count() === 1)
    await search.fill('')
    await eventually(async () => await rail.locator('article').count() === 24)
    assert.deepEqual(await ids(), shuffled, 'Clearing search restores this visit’s order')
    await spotlight.getByRole('button', { name: locale === 'ar' ? 'عرض جميع المؤسسين' : 'View all founders', exact: true }).click()
    const grid = spotlight.locator('section[id]')
    await eventually(async () => await grid.locator('article').count() === 6)
    assert.deepEqual(await grid.locator('h3 a').evaluateAll(links => links.map(link => link.getAttribute('href'))), shuffled.slice(0, 6), 'The expanded grid shares the carousel visit order')
    await grid.getByRole('button', { name: locale === 'ar' ? 'التالي' : 'Next', exact: true }).click()
    assert.ok(await grid.getByRole('button', { name: locale === 'ar' ? 'الصفحة 2' : 'Page 2', exact: true }).getAttribute('aria-current') === 'page')
    const sector = spotlight.getByRole('combobox').first()
    await sector.selectOption(locale === 'ar' ? 'تقنيات السفر' : 'Travel technology')
    await eventually(async () => await rail.locator('article').count() === 3)
    const nextLocale = locale === 'ar' ? 'en' : 'ar'
    if (width < 1024) await page.getByRole('button', { name: locale === 'ar' ? 'فتح قائمة التنقل' : 'Open navigation menu', exact: true }).click()
    await page.locator('header select:visible').selectOption(nextLocale)
    await eventually(() => page.evaluate(value => document.documentElement.lang === value, nextLocale))
    if (width < 1024) await page.getByRole('button', { name: nextLocale === 'ar' ? 'إغلاق قائمة التنقل' : 'Close navigation menu', exact: true }).click()
    await eventually(async () => await sector.inputValue() === '' && await rail.locator('article').count() === 24)
    assert.deepEqual(await ids(), shuffled, 'Locale changes preserve the visit mix while clearing translated sector filters')
    assert.equal(await grid.getByRole('button', { name: nextLocale === 'ar' ? 'الصفحة 1' : 'Page 1', exact: true }).getAttribute('aria-current'), 'page')
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${locale} ${width}: no page overflow`)
    assert.deepEqual(errors, [], `${locale} ${width}: no hydration/runtime errors`)
    await page.reload()
    await eventually(async () => await page.locator('#founder-spotlight [aria-roledescription] article').count() === 24)
    assert.notDeepEqual(await ids(), first, 'A new visit gets a fresh selection')
    assert.notEqual(starts.at(-1), starts[0], 'Reload requests a fresh database rotation')
    outage = true
    await page.reload()
    await spotlight.getByRole('button', { name: nextLocale === 'ar' ? 'إعادة المحاولة' : 'Try again' }).waitFor()
    assert.deepEqual(await ids(), [], 'No bundled or stale founder survives a discovery failure')
    outage = false
    await spotlight.getByRole('button').first().click()
    await eventually(async () => (await ids()).length === 24)
    const randomRequestsBeforeLinks = starts.length
    await page.goto(origin + '/?founder=shared-founder#founder-community')
    await spotlight.locator('[data-founder-focus="true"] a[href="/founders/shared-founder"]').first().waitFor()
    assert.deepEqual(await ids(), ['/founders/shared-founder'])
    await page.goto(origin + '/?founder=withdrawn-founder#founder-community')
    await spotlight.getByText(nextLocale === 'ar' ? 'هذا الملف غير متاح للعامة.' : 'This profile is not publicly available.', { exact: true }).waitFor()
    assert.deepEqual(await ids(), [])
    assert.equal(starts.length, randomRequestsBeforeLinks, 'Shared links never request a random replacement')
    await context.close()
    console.log(`Founder discovery passed: ${locale}, ${width}px, pagination, shuffle, search, grid and reload`)
  }
  {
    const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: 'reduce' })
    await context.addInitScript(() => localStorage.setItem('wosool-locale', 'en'))
    const page = await context.newPage()
    const errors = []
    const requests = []
    let responseMode = 'normal'
    page.on('pageerror', error => errors.push(error.message))
    const rows = Array.from({ length: 70 }, (_, i) => ({
      id: i + 1, founder_uid: `${(i + 1).toString(16).padStart(8, '0')}-0000-4000-8000-000000000000`,
      slug: `directory-fixture-${i}`, name: `Founder ${i}`, sector: 'Technology',
      country_code: i < 30 ? 'SA' : 'AE', status: 'active', is_public: true, companies: [],
    }))
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.origin !== origin) return route.abort()
      if (!url.pathname.startsWith('/api/')) return route.continue()
      if (url.pathname === '/api/v1/founders') {
        const pageNumber = Number(url.searchParams.get('page') || 1)
        const country = url.searchParams.get('country')
        const filtered = responseMode === 'empty' ? [] : country ? rows.filter(row => row.country_code === country) : rows
        requests.push({ page: pageNumber, start: url.searchParams.get('start'), country })
        if (responseMode === 'error') return route.fulfill({ status: 503, json: { message: 'Fixture outage' } })
        return route.fulfill({ json: { data: filtered.slice((pageNumber - 1) * 24, pageNumber * 24), meta: { current_page: pageNumber, last_page: Math.ceil(filtered.length / 24), total: filtered.length } } })
      }
      return route.fulfill({ json: { data: [], meta: { last_page: 1, total: 0 } } })
    })
    const cards = page.locator('#founder-directory [aria-roledescription] article')
    const progress = () => page.evaluate(() => JSON.parse(localStorage.getItem('wosool-founders-directory-progress') || 'null'))
    await page.goto(origin + '/founders')
    await eventually(async () => await cards.count() === 24 && (await progress())?.page === 2)
    const start = (await progress()).start
    await page.reload()
    await eventually(async () => await cards.count() === 24 && (await progress())?.page === 3)
    assert.ok(requests.some(request => request.start === start && request.page === 2 && !request.country))
    assert.ok(await cards.locator('a[href="/founders/directory-fixture-30"]').count() > 0, 'Second visit reaches GCC')
    await page.reload()
    await eventually(async () => await cards.count() === 22 && (await progress())?.page === 1)
    assert.ok(requests.some(request => request.start === start && request.page === 3 && !request.country))
    await page.reload()
    await eventually(async () => await cards.count() === 24 && (await progress())?.page === 2)
    await page.getByRole('button', { name: 'Load more founders' }).click()
    await eventually(async () => (await progress())?.page === 3)
    await page.getByRole('combobox', { name: 'Country' }).selectOption('AE')
    await eventually(() => requests.some(request => request.country === 'AE'))
    await page.getByRole('button', { name: 'Clear filters' }).click()
    await eventually(async () => await cards.count() === 24)
    assert.equal((await progress()).page, 3, 'Clearing filters preserves the furthest page')
    await page.locator('header select:visible').selectOption('ar')
    await eventually(async () => await page.evaluate(() => document.documentElement.lang === 'ar') && await cards.count() === 24)
    assert.equal((await progress()).page, 3, 'Changing locale preserves the furthest page')
    await page.reload()
    await eventually(async () => (await progress())?.page === 1 && await cards.count() === 22)
    responseMode = 'error'
    await page.reload()
    await page.getByText('Founder profiles are temporarily unavailable.').waitFor()
    assert.equal((await progress()).page, 1, 'An outage does not advance progress')
    responseMode = 'normal'
    await page.getByRole('button', { name: 'Try again' }).click()
    await eventually(async () => (await progress())?.page === 2 && await cards.count() === 24)
    responseMode = 'empty'
    await page.reload()
    await page.getByText('No matching profiles. Try another name, sector or region.').waitFor()
    assert.equal((await progress()).page, 2, 'An empty result does not advance progress')
    responseMode = 'normal'
    await page.evaluate(value => localStorage.setItem('wosool-founders-directory-progress', JSON.stringify(value)), { start, page: 10 })
    await page.reload()
    await eventually(async () => (await progress())?.page === 2 && await cards.count() === 24)
    assert.ok(requests.some(request => request.start === start && request.page === 10), 'An obsolete page is retried from the beginning')
    assert.deepEqual(errors, [])
    await context.close()
    console.log('Directory discovery passed: repeated regional visits, filter reset and locale remount')
  }
} finally {
  await browser?.close()
  if (app.exitCode === null) { app.kill('SIGTERM'); await once(app, 'exit') }
}
