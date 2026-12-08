import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { join, relative } from "node:path"
import test from "node:test"

// Fields that ask people for their own name, email, phone, organisation or password need an
// autoComplete token so browsers and password managers can fill them (WCAG 1.3.5, Identify
// Input Purpose). A field that only shares the name, such as a cohort name, uses
// autoComplete="off" so the browser does not offer the visitor's own name. Email and phone
// values read left to right even on Arabic pages, so those inputs also set dir="ltr";
// otherwise the "@", "." and "+" move to the wrong end while typing. Admin screens under
// admin/ are skipped: there staff type other people's details.
const src = join(process.cwd(), "src")
const skipped = /(^|\/)(admin\/|eoa\/Admin\.tsx$)|\.test\.tsx?$/

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return sourceFiles(path)
    return entry.name.endsWith(".tsx") && !skipped.test(relative(src, path)) ? [path] : []
  })
}

/** Every <input …> / <Input …> element, read up to the closing ">" outside any {…} expression. */
function inputs(source: string): string[] {
  const found: string[] = []
  for (const match of source.matchAll(/<(?:input|Input)\b/g)) {
    let depth = 0
    let end = match.index + match[0].length
    for (; end < source.length; end++) {
      const char = source[end]
      if (char === "{") depth++
      else if (char === "}") depth--
      else if (char === ">" && depth === 0) break
    }
    found.push(source.slice(match.index, end + 1))
  }
  return found
}

// A field is found by its name, its id suffix (controlled inputs such as id="sponsor-company"
// have no name), the contact page's fieldProps("…") helper, or its type, including a
// show/hide password toggle (type={visible ? "text" : "password"}).
const field = "name|full_name|email|phone|mobile|company|password|password_confirmation|current_password"
const personal = new RegExp(
  [
    `\\bname="(?:${field})"`,
    `\\bid="[\\w-]*-(?:name|email|phone|company|password)"`,
    `\\bfieldProps\\("(?:${field})"\\)`,
    `\\btype="(?:email|tel|password)"`,
    `\\btype=\\{[^}]*"password"[^}]*\\}`,
  ].join("|"),
)
const leftToRight = /\btype="(?:email|tel)"/
const needsAutoComplete = (element: string) => personal.test(element) && !/\bautoComplete=/.test(element)
const needsLeftToRight = (element: string) => personal.test(element) && leftToRight.test(element) && !/\bdir="ltr"/.test(element)

const files = sourceFiles(src)
const fields = files.flatMap(file => inputs(readFileSync(file, "utf8")).filter(element => personal.test(element)).map(element => ({ file: relative(src, file), element })))

test("the scan finds the public sign-in, registration and contact fields", () => {
  for (const file of ["app/login/page.tsx", "app/register/page.tsx", "app/contact/page.tsx", "components/eoa/Contact.tsx", "components/sections/SponsorInquiryForm.tsx"]) {
    assert.ok(fields.some(field => field.file === file), `${file} has no personal-data inputs any more; update this test`)
  }
})

test("public personal-data inputs set autoComplete", () => {
  const missing = fields.filter(({ element }) => needsAutoComplete(element)).map(({ file, element }) => `${file}: ${element.replace(/\s+/g, " ")}`)
  assert.deepEqual(missing, [])
})

test("public email and phone inputs read left to right", () => {
  const missing = fields.filter(({ element }) => needsLeftToRight(element)).map(({ file, element }) => `${file}: ${element.replace(/\s+/g, " ")}`)
  assert.deepEqual(missing, [])
})

test("the check catches each kind of regression", () => {
  const regressions = [
    `<input name="password" type={visible ? "text" : "password"} required />`,
    `<input id="sponsor-name" className={field} value={values.name} onChange={e => set("name", e.target.value)} />`,
    `<input id="sponsor-company" className={field} value={values.company} maxLength={255} />`,
    `<input {...fieldProps("email")} type="email" dir="ltr" />`,
    `<input name="phone" type="tel" dir="ltr" />`,
    `<input name="password_confirmation" type="password" />`,
  ]
  assert.deepEqual(regressions.filter(element => !needsAutoComplete(element)), [])
  assert.ok(needsLeftToRight(`<input type="email" name="email" autoComplete="email" />`))
  assert.ok(needsLeftToRight(`<input name="phone" type="tel" autoComplete="tel" />`))
  assert.ok(!needsAutoComplete(`<input name="subject" required />`))
  assert.ok(!needsAutoComplete(`<input name="name" autoComplete="off" />`))
})
