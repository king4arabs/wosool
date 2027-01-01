import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { newsletterLink } from "./newsletter-link"

const random = "aZ09".repeat(16) // Str::random(64) confirmation token
const hmac = "0f".repeat(32) // SHA-256 hex unsubscribe token

test("reads confirm and unsubscribe links from the newsletter emails", () => {
  assert.deepEqual(newsletterLink("?confirm=42", `#token=${random}`), { kind: "confirm", id: 42, token: random })
  assert.deepEqual(newsletterLink("?unsubscribe=7", `#token=${hmac}`), { kind: "unsubscribe", id: 7, token: hmac })
})

test("a page opened without a usable link has no link", () => {
  for (const [search, hash] of [
    ["", ""], // typed by hand, or reloaded after the link was used (the page clears its URL)
    ["?confirm=42", ""], // token cut off
    ["?confirm=42", "#token="],
    ["?confirm=42", `#token=${random.slice(0, 63)}`], // cut short: the API requires exactly 64 characters
    ["?confirm=42", `#token=${random}x`],
    ["?confirm=42", `#token=${random.slice(0, 63)}-`],
    ["?confirm=", `#token=${random}`],
    ["?confirm=abc", `#token=${random}`],
    ["?confirm=0", `#token=${random}`],
    ["?confirm=-3", `#token=${random}`],
    ["?other=1", `#token=${random}`],
  ]) assert.equal(newsletterLink(search, hash), null, `${search}${hash}`)
})

const page = readFileSync(new URL("../app/newsletter/page.tsx", import.meta.url), "utf8")
const signup = readFileSync(new URL("../components/layout/NewsletterSignup.tsx", import.meta.url), "utf8")

// Before: /newsletter without a link showed only "Confirm subscription", which could only fail,
// and the footer signup is hidden on this page, so a visitor had no way to subscribe there.
test("without a link the newsletter page offers the signup form instead of the confirm button", () => {
  assert.match(page, /newsletterLink\(window\.location\.search, window\.location\.hash\)/)
  assert.match(page, /link === null && !done/)
  // Adding or replacing the #token fragment does not change the search params, so the page listens for it.
  assert.match(page, /addEventListener\('hashchange', read\)/)
  assert.match(page, /<NewsletterSignup tone="light" \/>/)
  assert.match(page, /لم نجد رابط التأكيد أو الإلغاء/)
  assert.match(page, /opened without a confirmation or unsubscribe link/)
})

test("the signup form has a light variant for white cards", () => {
  assert.match(signup, /tone = 'dark'/)
  assert.match(signup, /tone === 'light'/)
})
