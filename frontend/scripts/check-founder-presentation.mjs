/** Isolated responsive presentation and country-filter checks; no production writes. */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { chromium } from 'playwright'

const origin = 'http://127.0.0.1:18083'
const app = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '18083'], { stdio: ['ignore', 'pipe', 'pipe'] })
let log = ''
app.stdout.on('data', value => { log = (log + value).slice(-5000) })
app.stderr.on('data', value => { log = (log + value).slice(-5000) })
async function eventually(check) {
  for (let i = 0; i < 150; i++) { if (await check()) return; await new Promise(resolve => setTimeout(resolve, 100)) }
  throw new Error(`Presentation did not settle. ${log}`)
}
const record = (id, code, active = false) => ({ id, slug: `founder-${id}`, name: `Founder ${id}`, country_code: code, position: 'Founder', bio: 'Builds useful software.', sector: 'Software', is_public: true, status: 'active', is_verified: false, is_featured: false,
  avatar_url: id === 1 ? '/eoa/board/mazin-alrukayani-original.jpeg' : 'https://example.com/missing-portrait.jpg', activation_status: active ? 'active' : 'unclaimed', community_engagement_score: active ? 75 : 88,
  companies: [{ id, slug: `company-${id}`, name: `Company ${id}`, country_code: code ?? 'JP', logo_url: id === 1 ? '/startup-directory/salla-logo.png' : id === 2 ? null : 'https://example.com/missing-logo.svg', website: id === 2 ? 'https://zid.sa/en/' : id === 3 ? 'https://grubtech.com/en' : 'https://example.com', location: 'Company location', sector: 'Software', description: 'A company building useful products.', pivot: { is_primary: true } }] })
const records = [record(1, 'SA', true), record(2, 'AE'), record(3, null), record(4, 'IR'), record(5, 'IL')]
let browser
try {
  await eventually(() => log.includes('Ready'))
  browser = await chromium.launch({ ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) })
  for (const locale of ['ar', 'en']) for (const width of [320, 390, 768, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' })
    await context.addInitScript(value => localStorage.setItem('wosool-locale', value), locale)
    const page = await context.newPage()
    const errors = []
    const countryRequests = []
    page.on('pageerror', error => errors.push(`${page.url()}: ${error.message}`))
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.origin !== origin) return route.abort()
      if (url.pathname.startsWith('/founder-cards/')) return route.fulfill({ json: { data: [] } })
      if (!url.pathname.startsWith('/api/')) return route.continue()
      if (url.pathname === '/api/v1/founders') {
        const country = url.searchParams.get('country')
        if (country) countryRequests.push(country)
        const data = country ? records.filter(item => (item.country_code ?? item.companies[0].country_code) === country) : records
        return route.fulfill({ json: { data, meta: { last_page: 1, total: data.length, sectors: [{ en: 'Software', ar: 'Software' }], stages: [] } } })
      }
      return route.fulfill({ json: { data: [], meta: { last_page: 1, total: 0 } } })
    })
    await page.goto(`${origin}/founders`)
    await eventually(() => page.evaluate(value => document.documentElement.lang === value, locale))
    const directory = page.locator('#founder-directory')
    await eventually(async () => await directory.locator('article').count() === 3)
    assert.equal(await page.getByText('Founder 4', { exact: true }).count(), 0)
    assert.equal(await page.getByText('Founder 5', { exact: true }).count(), 0)
    assert.equal(await page.getByText(/بانتظار التفعيل|Awaiting activation/).count(), 0)
    const engagement = await directory.locator('article').evaluateAll(cards => cards.map(card => ({
      founder: card.querySelector('h3')?.textContent,
      score: Number.parseInt(card.querySelector('[data-community-engagement] strong')?.textContent || '', 10),
      title: card.querySelector('[data-community-engagement]')?.getAttribute('title'),
    })))
    assert.ok(engagement.every(item => Number.isInteger(item.score) && item.score >= 65 && item.score <= 92 && item.title === null))
    assert.equal(engagement.find(item => item.founder === 'Founder 1')?.score, 75, 'Active score takes precedence')
    await directory.getByRole('button', { name: locale === 'ar' ? 'الفلاتر' : 'Filters', exact: true }).click()
    const countries = page.getByRole('combobox', { name: locale === 'ar' ? 'الدولة' : 'Country', exact: true })
    assert.equal(await countries.locator('option').count(), 248)
    assert.equal(await countries.locator('option[value="IR"],option[value="IL"]').count(), 0)
    const regionGroup = page.getByRole('group', { name: locale === 'ar' ? 'تصفية المؤسسين حسب المنطقة' : 'Filter founders by region' })
    assert.equal(await regionGroup.locator('button').evaluateAll(buttons => buttons.some(button => /[0-9٠-٩]/.test(button.textContent || ''))), false, 'Region labels never show founder counts')
    const sizes = await regionGroup.locator('button').evaluateAll(buttons => buttons.slice(1).map(button => { const r = button.getBoundingClientRect(); return [r.width, r.height] }))
    assert.ok(sizes.every(([w, h]) => Math.abs(w - sizes[0][0]) < 1 && Math.abs(h - sizes[0][1]) < 1), `${locale}/${width}: region sizes`)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, `${locale}/${width}: overflow`)
    const geometry = await directory.locator('article').evaluateAll(cards => cards.map(card => {
      const flag = card.querySelector('[data-country]'); const logo = card.querySelector('[data-brand-logo]'); const portrait = card.querySelector('img[class*="portraitImage"]')
      const f = flag.getBoundingClientRect(); const l = logo.getBoundingClientRect(); const c = card.getBoundingClientRect()
      return { flagInside: f.left >= c.left && f.right <= c.right && f.top >= c.top, separated: f.right <= l.left || f.left >= l.right || f.bottom <= l.top || f.top >= l.bottom, portraitFit: !portrait || getComputedStyle(portrait).objectFit === 'cover', logoFit: !logo.querySelector('img') || getComputedStyle(logo.querySelector('img')).objectFit === 'contain' }
    }))
    assert.ok(geometry.every(card => card.flagInside && card.separated && card.portraitFit && card.logoFit), JSON.stringify({ locale, width, geometry }))
    if (process.env.PRESENTATION_SCREENSHOT_DIR && [390, 1440].includes(width)) await directory.screenshot({ path: `${process.env.PRESENTATION_SCREENSHOT_DIR}/founders-${locale}-${width}.png` })
    await directory.getByRole('button', { name: locale === 'ar' ? 'عرض جميع المؤسسين' : 'View all founders', exact: false }).click()
    const grid = directory.locator('section[id]')
    await eventually(async () => await grid.locator('article').count() === 3)
    for (const [founderName, src] of [['Founder 2', '/company-logos/zid.svg'], ['Founder 3', '/company-logos/grubtech.svg']]) {
      // A broken primary image is lazy-loaded too. Reveal its card before
      // waiting for the reviewed fallback source to replace it.
      const card = grid.locator('article').filter({ has: page.getByRole('heading', { name: founderName, exact: true }) })
      await card.scrollIntoViewIfNeeded()
      // Next Image may normalize src to an absolute same-origin URL on hydration.
      const logo = card.locator(`img[src$="${src}"]`)
      await eventually(async () => {
        if (await logo.count()) return true
        log = `Missing ${src}: ${await card.innerHTML()}`
        return false
      })
      await eventually(() => logo.evaluate(img => img.complete && img.naturalWidth > 0))
      assert.equal(await logo.evaluate(img => new URL(img.src).origin), origin)
    }
    const gridGeometry = await grid.locator('article').evaluateAll(cards => cards.map(card => {
      const rect = card.getBoundingClientRect(); const logo = card.querySelector('[data-brand-logo]').getBoundingClientRect()
      return { top: rect.top, height: rect.height, logoHeight: logo.height, inside: logo.left >= rect.left && logo.right <= rect.right }
    }))
    assert.ok(gridGeometry.every(card => card.inside && card.logoHeight >= 56), JSON.stringify(gridGeometry))
    if (width === 1440) assert.ok(gridGeometry.every(card => Math.abs(card.height - gridGeometry[0].height) < 1), 'Grid cards in the same row align')
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false)
    if ([390, 1440].includes(width)) await grid.screenshot({ path: `/tmp/founder-logos-${locale}-${width}.png` })
    await grid.getByRole('button', { name: locale === 'ar' ? 'إغلاق الشبكة' : 'Close grid', exact: true }).click()
    await countries.selectOption('JP')
    await eventually(async () => countryRequests.includes('JP') && await directory.locator('article').count() === 1)
    assert.equal(await directory.locator('[data-country="JP"]').count(), 1)
    await countries.selectOption('BR')
    await eventually(async () => countryRequests.includes('BR') && await directory.locator('article').count() === 0)
    assert.deepEqual(errors, [], `Directory hydration: ${locale}/${width}`)
    await page.goto(origin)
    const hero = page.getByRole('complementary', { name: locale === 'ar' ? 'مؤشرات المنظومة' : 'Ecosystem indicators' })
    await eventually(async () => await hero.locator('button').count() === 4)
    const heroSizes = await hero.locator('button').evaluateAll(buttons => buttons.map(button => { const r = button.getBoundingClientRect(); return [r.width, r.height] }))
    assert.ok(heroSizes.every(([w, h]) => Math.abs(w - heroSizes[0][0]) < 1 && Math.abs(h - heroSizes[0][1]) < 1), `${locale}/${width}: hero region sizes`)
    await hero.locator('button').last().click()
    assert.equal(await hero.locator('button').last().getAttribute('aria-pressed'), 'true')
    assert.deepEqual(errors, [])
    if ([390, 1440].includes(width)) {
      await page.goto(origin + '/news')
      const regions = page.getByRole('group', { name: locale === 'ar' ? 'المنطقة' : 'Region', exact: true })
      await page.locator('section[aria-labelledby="stories-title"][data-visit-ready="true"]').waitFor()
      assert.equal(await regions.count(), 0, 'News region controls stay hidden')
      assert.equal(await page.getByRole('group', { name: locale === 'ar' ? 'الموضوع' : 'Topic', exact: true }).count(), 0, 'News topic controls stay hidden')
      assert.equal(await page.getByRole('heading', { name: locale === 'ar' ? 'أخبار ورؤى' : 'News & Insights' }).count(), 1)
      assert.equal(await page.locator('header dl').count(), 0, 'Newsroom hero must not display statistics')
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, 'Newsroom must not overflow mobile or desktop viewport')
      assert.deepEqual(errors, [], 'Newsroom client errors')
    }
    console.log(`PASS ${locale} ${width}px: country filters, coverage, flags, images and hidden news category controls`)
    await context.close()
  }
} finally {
  await browser?.close()
  app.kill('SIGTERM')
  if (app.exitCode === null) await once(app, 'exit')
}
