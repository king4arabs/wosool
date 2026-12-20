import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

// Contact and sponsor forms: when focus lands on the first invalid field, its message must already be
// rendered and linked, or a screen reader announces the field without the error.
// Event pages: registration, calendar links, dress code and weather are offered until the closing time and withdrawn from it.
const origin = 'http://127.0.0.1:18097'
const closing = Date.parse('2026-12-19T18:30:00+03:00')
const app = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '18097'], { stdio: ['ignore', 'pipe', 'pipe'] })
let log = ''
app.stdout.on('data', d => log += d)
app.stderr.on('data', d => log += d)
let browser

async function open(locale, width, path, { now, validation } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 } })
  await context.addInitScript(l => {
    localStorage.setItem('wosool-locale', l)
    window.focusedFields = []
    document.addEventListener('focusin', event => {
      const field = event.target
      if (!field.matches('input, textarea, select')) return
      const id = field.getAttribute('aria-describedby')
      window.focusedFields.push({ id: field.id, invalid: field.getAttribute('aria-invalid'), message: id ? document.getElementById(id)?.textContent ?? null : null })
    })
  }, locale)
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  if (now) await page.clock.install({ time: now })
  await context.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.origin !== origin) return route.abort()
    if (!url.pathname.startsWith('/api/')) return route.continue()
    if (url.pathname.endsWith('/auth/me')) return route.fulfill({ status: 401, json: { message: 'Unauthenticated' } })
    if (url.pathname.endsWith('/contact')) return route.fulfill({ status: 422, json: { message: 'Invalid', errors: validation } })
    return route.fulfill({ json: { data: [], message: 'OK' } })
  })
  await page.goto(origin + path, { waitUntil: 'networkidle' })
  // Streamed HTML briefly holds a second hidden copy of the page content.
  await page.waitForFunction(l => document.documentElement.lang === l && document.querySelectorAll('h1').length === 1, locale)
  return { page, errors, close: () => context.close() }
}

async function lastFocus(page, id) {
  await page.waitForFunction(expected => document.activeElement?.id === expected, id)
  return page.evaluate(() => window.focusedFields.at(-1))
}

try {
  for (let i = 0; i < 150 && !log.includes('Ready'); i++) await new Promise(r => setTimeout(r, 100))
  assert.ok(log.includes('Ready'), log)
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined })
  for (const locale of ['ar', 'en']) for (const width of [390, 1366]) {
    const label = `${locale} ${width}px`
    for (const form of [
      { path: '/contact', prefix: 'contact', first: 'name', fill: { name: 'Visitor', email: 'visitor@example.com', subject: 'Question', message: 'Hello' } },
      { path: '/sponsors', prefix: 'sponsor', first: 'company', fill: { company: 'Example', name: 'Visitor', email: 'visitor@example.com' } },
    ]) {
      const serverMessage = 'Server email message.'
      const { page, errors, close } = await open(locale, width, form.path, { validation: { email: [serverMessage] } })
      const element = page.locator('form').filter({ has: page.locator(`#${form.prefix}-email`) })
      await element.locator('button[type=submit]').click()
      const client = await lastFocus(page, `${form.prefix}-${form.first}`)
      assert.equal(client.invalid, 'true', `${label} ${form.path}: marked invalid when focused`)
      assert.ok(client.message?.trim(), `${label} ${form.path}: message rendered when focused`)

      for (const [key, value] of Object.entries(form.fill)) await page.locator(`#${form.prefix}-${key}`).fill(value)
      await element.locator('button[type=submit]').click()
      const server = await lastFocus(page, `${form.prefix}-email`)
      assert.deepEqual(server, { id: `${form.prefix}-email`, invalid: 'true', message: serverMessage }, `${label} ${form.path}: server message`)
      assert.deepEqual(errors, [], `${label} ${form.path}`)
      await close()
    }

    const event = await open(locale, width, '/events/eo-riyadh-wow-2026', { now: closing - 30_000 })
    const registration = event.page.locator('#registration')
    await registration.locator('form').waitFor()
    const planning = event.page.locator('#dress, #weather, a[href="#dress"], a[href="#weather"], a[href$="/event.ics"], a[href*="calendar.google.com"]')
    assert.equal(await planning.count(), 6, `${label}: planning sections, links and calendar shortcuts before closing`)
    await event.page.clock.runFor(31_000)
    await registration.getByRole('heading', { name: locale === 'ar' ? 'أُغلق التسجيل' : 'Registration closed' }).waitFor()
    assert.equal(await registration.locator('form').count(), 0, `${label}: no form after closing`)
    assert.equal(await event.page.locator('a[href="#registration"]').count(), 0, `${label}: no link to a closed form`)
    assert.equal(await planning.count(), 0, `${label}: nothing to plan or save after closing`)
    assert.equal(await event.page.locator('#agenda, #speakers, #short-talks, #partners').count(), 4, `${label}: the programme stays`)
    assert.equal(await event.page.locator('#actions a').count(), 4, `${label}: share links stay`)
    assert.equal(await registration.getByRole('link').getAttribute('href'), '/events', label)
    assert.deepEqual(event.errors, [], `${label}: event page`)
    await event.close()

    for (const [now, featured] of [[closing - 30_000, 1], [closing, 0]]) {
      const index = await open(locale, width, '/events', { now })
      await index.page.waitForFunction(count => document.querySelectorAll('#featured-event-title').length === count, featured)
      await index.page.waitForTimeout(500)
      assert.deepEqual(index.errors, [], `${label}: /events hydrates ${featured ? 'before' : 'after'} closing`)
      await index.close()
    }
  }
  console.log('Public form errors and event closing passed in Arabic and English at 390px and 1366px.')
} finally {
  await browser?.close()
  app.kill()
}
