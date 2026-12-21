import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

// axe-core (moderate) findings from the 21 December 2026 loop, kept out by source checks.
const profileCard = readFileSync(new URL('../components/sections/ProfileCard.tsx', import.meta.url), 'utf8')
const eoaLanding = readFileSync(new URL('../components/eoa/Landing.tsx', import.meta.url), 'utf8')

test('profile cards add no landmark of their own, so card lists do not repeat "Founder" regions', () => {
  // A <section> with an accessible name is a region landmark. Each card is already an
  // <article> named by its heading; one region per card made /founders list dozens of
  // identical "Founder" landmarks (axe landmark-unique).
  assert.doesNotMatch(profileCard, /<section\b/)
  assert.doesNotMatch(profileCard, /role=["']region["']/)
  assert.match(profileCard, /<article\b[^>]*aria-labelledby=\{id\}/)
})

test('the /eoa founder path card has an h2 above its step h3 headings', () => {
  const start = eoaLanding.indexOf('className="eoa-path-card"')
  assert.ok(start > 0, 'path card not found')
  const card = eoaLanding.slice(start, eoaLanding.indexOf('</aside>', start))
  const h2 = card.indexOf('<h2 id="eoa-path-title"')
  assert.ok(h2 > 0, 'path card needs its own h2 (axe heading-order)')
  assert.ok(h2 < card.indexOf('<h3>'), 'the h2 must come before the step headings')
  assert.match(card.slice(0, h2), /aria-labelledby="eoa-path-title"/)
  assert.match(card, /مسار نمو المؤسس/)
  assert.match(card, /Founder growth path/)
})
