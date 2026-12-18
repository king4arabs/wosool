import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import test from "node:test"
import { ApiError } from "./api"
import { firstInvalidField, serverFieldErrors } from "./form-errors"

const fields = ["name", "email", "company", "subject", "message"] as const
const invalid = (errors: Record<string, unknown>) => new ApiError(422, "The given data was invalid.", { message: "The given data was invalid.", errors })

test("server validation messages go next to the fields the form shows", () => {
  assert.deepEqual(serverFieldErrors(invalid({ email: ["Enter a valid email address."], message: ["Write your message.", "second"] }), fields), {
    fields: { email: "Enter a valid email address.", message: "Write your message." },
  })
})

test("a message for a field without an error slot becomes one form message instead of being dropped", () => {
  assert.deepEqual(serverFieldErrors(invalid({ category: ["Choose a topic."] }), fields), { fields: {}, form: "Choose a topic." })
  // The sponsor form builds the subject itself, so a subject error can only be shown at form level.
  assert.deepEqual(serverFieldErrors(invalid({ subject: ["Too long."], email: ["Bad email."] }), ["company", "name", "email", "tier", "message"] as const), {
    fields: { email: "Bad email." },
    form: "Too long.",
  })
})

test("a field message is never repeated as the form message", () => {
  const result = serverFieldErrors(invalid({ name: ["Enter your name."] }), fields)
  assert.deepEqual(result, { fields: { name: "Enter your name." } })
})

test("only Laravel validation bodies count as field errors", () => {
  assert.equal(serverFieldErrors(new ApiError(500, "Server Error", { message: "Server Error" }), fields), undefined)
  assert.equal(serverFieldErrors(new ApiError(422, "x", { errors: null }), fields), undefined)
  assert.equal(serverFieldErrors(new TypeError("Failed to fetch"), fields), undefined)
  assert.deepEqual(serverFieldErrors(invalid({ name: [""], email: "Plain string." }), fields), { fields: { email: "Plain string." } })
})

test("focus goes to the first invalid field in on-screen order, not object key order", () => {
  assert.equal(firstInvalidField({ message: "x", email: "y" }, fields), "email")
  assert.equal(firstInvalidField({ message: "x", name: undefined }, fields), "message")
  assert.equal(firstInvalidField({}, fields), undefined)
})

test("both public contact forms move focus to the first invalid field after client and server errors", () => {
  const read = (path: string) => readFileSync(join(process.cwd(), "src", path), "utf8")
  for (const [path, prefix] of [["app/contact/page.tsx", "contact"], ["components/sections/SponsorInquiryForm.tsx", "sponsor"]]) {
    const source = read(path)
    const calls = source.match(new RegExp(`focusFirstInvalid\\([^)]*"${prefix}"\\)`, "g")) ?? []
    assert.equal(calls.length, 2, `${path}: focus after client validation and after server validation`)
    assert.equal((source.match(/flushSync\(\(\) =>/g) ?? []).length, 2, `${path}: messages are rendered before focus moves`)
    assert.match(source, /serverFieldErrors\(error,/, `${path}: server messages are mapped by the shared helper`)
    assert.doesNotMatch(source, /Object\.values\(server\)\.flat\(\)/, `${path}: field messages are not repeated as a form message`)
  }
  assert.match(read("components/sections/SponsorInquiryForm.tsx"), /<span dir="ltr"[^>]*>\{values\.email\}<\/span>/, "the address keeps its order in the Arabic confirmation")
})
