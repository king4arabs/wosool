/** Built-page browser regression. Mock API only; no live data changes. */
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { chromium, firefox, webkit } from "playwright"

const origin = "http://127.0.0.1:18156"
const url = origin + "/events/eo-riyadh-wow-2026#partners"
const app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "18156"], { stdio: ["ignore", "pipe", "pipe"] })
let log = ""
app.stdout.on("data", data => { log = (log + data).slice(-10000) })
app.stderr.on("data", data => { log = (log + data).slice(-10000) })
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
const section = "#partners[data-partner-carousel]"
const primary = section + ' [role="list"]:not([aria-hidden="true"])'
const viewport = section + ' [role="region"]'
let browser

try {
  for (let i = 0; i < 200 && !log.includes("Ready"); i++) await delay(50)
  if (!log.includes("Ready")) throw new Error("Frontend did not start: " + log)
  for (const [engine, launcher] of [["chromium", chromium], ["firefox", firefox], ["webkit", webkit]]) {
    browser = await launcher.launch()
    for (const locale of ["ar", "en"]) for (const width of [320, 390, 768, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "no-preference" })
      await context.addInitScript(value => localStorage.setItem("wosool-locale", value), locale)
      await context.route("**/*", route => {
        const target = new URL(route.request().url())
        if (target.origin !== origin) return route.abort()
        if (target.pathname.startsWith("/api/")) return route.fulfill({ status: 404, json: { message: "Unavailable" } })
        return route.continue()
      })
      const page = await context.newPage()
      await page.goto(url, { waitUntil: "domcontentloaded" })
      await page.waitForFunction(value => document.documentElement.lang === value, locale)
      // Until React swaps in the streamed page, a hidden copy (<div hidden id="S:0">) duplicates
      // the strip. Measure only once exactly one strip remains and it is not inside that copy.
      await page.waitForFunction(selector => {
        const strips = document.querySelectorAll(selector)
        return strips.length === 1 && !strips[0].closest("[hidden]")
      }, section)
      await page.locator(primary + ' [role="listitem"]').nth(7).waitFor()
      await page.waitForFunction(selector => {
        const region = document.querySelector(selector)
        return region && region.scrollLeft > 0
      }, viewport)
      assert.equal(await page.locator(primary + ' [role="listitem"]').count(), 8)
      await page.waitForFunction(selector => {
        const group = document.querySelector(selector)
        const images = [...group.querySelectorAll('img, svg[role="img"]')]
        return images.length === 8 && images.every(image =>
          image.tagName.toLowerCase() === "svg" ? Boolean(image.querySelector("image")?.getAttribute("href"))
            : image.complete && image.naturalWidth > 0)
      }, primary)
      const sources = await page.locator(primary).evaluate(group =>
        [...group.querySelectorAll('img, svg[role="img"] image')].map(image =>
          image.tagName.toLowerCase() === "img" ? image.currentSrc : image.getAttribute("href")))
      assert.equal(new Set(sources).size, 8)
      assert.ok(sources.every(source => new URL(source, origin).origin === origin))
      for (const source of sources) {
        const asset = await context.request.get(new URL(source, origin).href)
        assert.ok(asset.ok() && asset.headers()["content-type"]?.startsWith("image/"), engine + ": logo asset " + source)
        await asset.dispose()
      }
      const layout = await page.locator(primary).evaluate(group => {
        const boxes = [...group.children].map(child => child.getBoundingClientRect())
        const region = group.closest('[role="region"]')
        return {
          singleRow: boxes.every(box => Math.abs(box.y - boxes[0].y) < 1),
          equal: boxes.every(box => Math.abs(box.width - boxes[0].width) < 1 && Math.abs(box.height - boxes[0].height) < 1),
          pageWidth: document.documentElement.scrollWidth,
          viewportWidth: region.clientWidth,
          groupWidth: group.getBoundingClientRect().width,
        }
      })
      assert.ok(layout.singleRow && layout.equal, engine + ": equal single row")
      assert.ok(layout.pageWidth <= width + 1, engine + ": page overflow")
      assert.ok(layout.groupWidth >= layout.viewportWidth - 1, engine + ": continuous group width")
      assert.equal(await page.locator(section + ' a[href^="mailto:"]').count(), 0)
      assert.equal(await page.locator(section).getByText(/Partnership enquiries|استفسارات الشراكة|View all partners|عرض جميع الشركاء/i).count(), 0)
      const before = await page.locator(viewport).evaluate(node => node.scrollLeft)
      await page.waitForFunction(({ selector, before }) => document.querySelector(selector).scrollLeft < before - 3, { selector: viewport, before })
      const pause = page.locator(section).getByRole("button", { name: locale === "ar" ? "إيقاف حركة الشعارات" : "Pause logo movement", exact: true })
      await pause.click()
      await delay(100)
      const stopped = await page.locator(viewport).evaluate(node => node.scrollLeft)
      await delay(250)
      assert.ok(Math.abs(await page.locator(viewport).evaluate(node => node.scrollLeft) - stopped) < 2, engine + ": pause")
      await page.emulateMedia({ reducedMotion: "reduce" })
      await page.waitForFunction(selector => document.querySelectorAll(selector + ' [role="list"]').length === 1, section)
      assert.equal(await page.locator(primary + ' [role="listitem"]').count(), 8)
      assert.equal(await page.locator(section + ' [role="region"]').count(), 1)
      await context.close()
      console.log(engine + " " + locale + " " + width + "px partner strip passed")
    }
    await browser.close()
    browser = undefined
  }
} finally {
  await browser?.close()
  app.kill()
}
