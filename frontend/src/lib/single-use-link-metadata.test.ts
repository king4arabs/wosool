import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import test from "node:test"

// Pages opened from a personal emailed link (password reset, founder activation, newsletter
// confirm/unsubscribe) carry an id or token in the address. They must ask search engines not
// to index them, through `metadata.robots` in the route's page.tsx or layout.tsx.
const app = join(process.cwd(), "src", "app")
const readsLinkToken = /location\.hash|hash\.slice\(1\)|get\(["']token["']\)|<(PasswordRecovery|FounderActivation)\b/
const noindex = /robots:\s*\{[^}]*\bindex:\s*false/

function pages(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return entry.name === "admin" || entry.name === "dashboard" ? [] : pages(path)
    return entry.name === "page.tsx" ? [path] : []
  })
}

function routeMetadataSource(page: string) {
  const layout = join(dirname(page), "layout.tsx")
  return readFileSync(page, "utf8") + (existsSync(layout) ? readFileSync(layout, "utf8") : "")
}

const linkPages = pages(app).filter(page => readsLinkToken.test(readFileSync(page, "utf8")))

test("finds the pages opened from emailed single-use links", () => {
  const routes = linkPages.map(page => relative(app, dirname(page))).sort()
  for (const route of ["activate-founder", "eoa/reset-password", "newsletter", "reset-password"]) {
    assert.ok(routes.includes(route), `${route} should be detected as a single-use link page (found: ${routes.join(", ")})`)
  }
})

test("single-use link pages are not indexed", () => {
  const missing = linkPages.filter(page => !noindex.test(routeMetadataSource(page))).map(page => relative(app, dirname(page)))
  assert.deepEqual(missing, [], `Add robots: { index: false } metadata to: ${missing.join(", ")}`)
})

test("the newsletter link page has its own title and sends no referrer", () => {
  const source = routeMetadataSource(join(app, "newsletter", "page.tsx"))
  assert.match(source, /title:\s*"[^"]*النشرة[^"]*\|[^"]*Newsletter[^"]*"/)
  assert.match(source, /referrer:\s*"no-referrer"/)
})

test("the noindex check rejects metadata that allows indexing", () => {
  assert.ok(noindex.test('robots: { index: false, follow: false }'))
  assert.ok(!noindex.test('robots: { index: true, follow: false }'))
  assert.ok(!noindex.test('export const metadata = { title: "x" }'))
  assert.ok(readsLinkToken.test("const token = new URLSearchParams(url.hash.slice(1)).get('token')"))
})
