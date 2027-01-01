import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { newsletterLink } from "./newsletter-link"

test("reads confirm and unsubscribe links from the newsletter emails", () => {
  assert.deepEqual(newsletterLink("?confirm=42", "#token=abc"), { kind: "confirm", id: 42, token: "abc" })
  assert.deepEqual(newsletterLink("?unsubscribe=7", "#token=xyz"), { kind: "unsubscribe", id: 7, token: "xyz" })
})

test("a page opened without a usable link has no link", () => {
  for (const [search, hash] of [
    ["", ""], // typed by hand, or reloaded after the link was used (the page clears its URL)
    ["?confirm=42", ""], // token cut off
    ["?confirm=42", "#token="],
    ["?confirm=", "#token=abc"],
    ["?confirm=abc", "#token=abc"],
    ["?confirm=0", "#token=abc"],
    ["?confirm=-3", "#token=abc"],
    ["?other=1", "#token=abc"],
  ]) assert.equal(newsletterLink(search, hash), null, `${search}${hash}`)
})

const page = readFileSync(new URL("../app/newsletter/page.tsx", import.meta.url), "utf8")
const signup = readFileSync(new URL("../components/layout/NewsletterSignup.tsx", import.meta.url), "utf8")

// Before: /newsletter without a link showed only "Confirm subscription", which could only fail,
// and the footer signup is hidden on this page, so a visitor had no way to subscribe there.
test("without a link the newsletter page offers the signup form instead of the confirm button", () => {
  assert.match(page, /newsletterLink\(window\.location\.search, window\.location\.hash\)/)
  assert.match(page, /link === null && !done/)
  assert.match(page, /<NewsletterSignup tone="light" \/>/)
  assert.match(page, /لم نجد رابط التأكيد أو الإلغاء/)
  assert.match(page, /opened without a confirmation or unsubscribe link/)
})

test("the signup form has a light variant for white cards", () => {
  assert.match(signup, /tone = 'dark'/)
  assert.match(signup, /tone === 'light'/)
})
