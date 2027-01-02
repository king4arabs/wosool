import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"

const footer = readFileSync(new URL("../components/layout/Footer.tsx", import.meta.url), "utf8")

// Prerendered pages keep the build year in their HTML. On 1 January 2027 a page built in 2026
// said "© 2026" while the browser rendered "© 2027", and React threw error #418 during hydration
// (check-public-forms.mjs: "ar 390px: event page"). The year must not be read during hydration.
test("the footer copyright year is not rendered during hydration", () => {
  assert.doesNotMatch(footer, /\{new Date\(\)\.getFullYear\(\)\}/, "no year read straight into the JSX")
  assert.match(footer, /useSyncExternalStore\(noSubscription, browserYear, serverYear\)/)
  assert.match(footer, /const serverYear = \(\) => null/)
  assert.match(footer, /© \{year \? `\$\{year\} ` : ""\}Wosool\./)
})
