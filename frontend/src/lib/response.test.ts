import assert from "node:assert/strict"
import test from "node:test"
import { ApiError } from "./api"
import { errorText } from "./eoa"
import { apiErrorMessage, networkErrorMessage, timeoutErrorMessage } from "./response"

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

test("EOA forms show sessionFetch's timeout in the page language", () => {
  // AbortSignal.timeout() rejects with a DOMException named TimeoutError, not a TypeError.
  const timeout = new DOMException("signal timed out", "TimeoutError")
  withLang("ar", () => {
    assert.equal(errorText(timeout), timeoutErrorMessage())
    assert.doesNotMatch(errorText(timeout), /[A-Za-z]/)
  })
  withLang("en", () => {
    assert.match(errorText(timeout), /did not respond in time/)
    assert.doesNotMatch(errorText(timeout), /signal timed out/)
  })
})

test("connection and timeout copy asks for a check before retrying a save", () => {
  // A write can commit before the response is lost; retrying blindly can create a duplicate.
  for (const message of [withLang("en", networkErrorMessage), withLang("en", timeoutErrorMessage)]) {
    assert.match(message, /check it before trying again/)
    assert.doesNotMatch(message, /and try again\.$/)
  }
  for (const message of [withLang("ar", networkErrorMessage), withLang("ar", timeoutErrorMessage)]) {
    assert.match(message, /تأكد منه قبل إعادة المحاولة/)
  }
})
