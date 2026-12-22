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
  const start = profileCard.indexOf('className={styles.personBlock}')
  assert.ok(start > 0, 'founder block not found')
  const founderBlock = profileCard.slice(start, profileCard.indexOf('function socialLinks', start))
  assert.match(founderBlock, /className=\{styles\.person\}/)
  assert.doesNotMatch(founderBlock, /<section\b/)
  assert.doesNotMatch(founderBlock, /role=["']region["']/)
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

test('the two founder rails on /founders are named by their own section titles', () => {
  // With featured founders, /founders shows two carousel regions. Both were named
  // "Founder card row", so axe reported landmark-unique once the API returned (22 December 2026).
  const page = readFileSync(new URL('../app/founders/page.tsx', import.meta.url), 'utf8')
  const showcase = readFileSync(new URL('../components/sections/CommunityShowcase.tsx', import.meta.url), 'utf8')
  assert.match(page, /<FounderShowcase founders=\{featured\} title=\{copy\.featuredTitle\}/)
  assert.match(page, /<FounderShowcase key=\{linkedSlug\} founders=\{filtered\} title=\{copy\.directoryTitle\}/)
  assert.match(showcase, /role="region"[^>]*aria-label=\{labels\.row\}/)
  assert.match(showcase, /<FounderRow [^>]*title=\{title\}/)
  assert.doesNotMatch(showcase, /aria-label=\{ar \? 'صف بطاقات المؤسسين/)
})
