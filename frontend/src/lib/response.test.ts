import assert from "node:assert/strict"
import test from "node:test"
import { ApiError } from "./api"
import { errorText } from "./eoa"
import { apiErrorMessage, networkErrorMessage } from "./response"

function withLang<T>(lang: "ar" | "en", run: () => T): T {
  const previous = (globalThis as { document?: unknown }).document
  ;(globalThis as { document?: unknown }).document = { documentElement: { lang } }
  try { return run() } finally { (globalThis as { document?: unknown }).document = previous }
}

test("Laravel's English framework defaults are replaced with copy in the page language", () => {
  const cases: Array<[number, string]> = [
    [429, "Too Many Attempts."],
    [419, "CSRF token mismatch."],
    [401, "Unauthenticated."],
    [403, "This action is unauthorized."],
  ]
  for (const [status, message] of cases) {
    const ar = withLang("ar", () => apiErrorMessage(status, { message }))
    const en = withLang("en", () => apiErrorMessage(status, { message }))
    assert.notEqual(ar, message)
    assert.match(ar, /[\u0600-\u06FF]/, `${status} should be Arabic`)
    assert.doesNotMatch(ar, /[A-Za-z]/, `${status} Arabic copy should not contain English`)
    assert.notEqual(en, message)
    assert.doesNotMatch(en, /[\u0600-\u06FF]/)
  }
})

test("the API's own translated messages and field errors are kept", () => {
  withLang("ar", () => {
    assert.equal(apiErrorMessage(429, { message: "انتظر دقيقة قبل طلب رمز جديد." }), "انتظر دقيقة قبل طلب رمز جديد.")
    assert.equal(apiErrorMessage(422, { message: "The given data was invalid.", errors: { email: ["البريد مستخدم."] } }), "البريد مستخدم.")
    // The founder spotlight fallback depends on the exact route-missing text.
    const missing = "The route v1/founders/discover/cards could not be found."
    assert.equal(apiErrorMessage(404, { message: missing }), missing)
    // 5xx bodies never reach the visitor.
    assert.match(apiErrorMessage(500, { message: "Server Error" }), /تعذر إتمام الطلب/)
  })
})

test("EOA forms show network failures in the page language instead of the browser's text", () => {
  withLang("ar", () => {
    assert.equal(errorText(new TypeError("Failed to fetch")), networkErrorMessage())
    assert.match(errorText(new TypeError("Load failed")), /تعذر الاتصال/)
    assert.doesNotMatch(errorText("unexpected"), /[A-Za-z]/)
  })
  withLang("en", () => {
    assert.match(errorText(new TypeError("Failed to fetch")), /Could not reach the service/)
    assert.equal(errorText(new ApiError(422, "ignored", { errors: { name: ["Enter your name."] } })), "Enter your name.")
  })
})
