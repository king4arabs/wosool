import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { wosoolLogoAlt } from './wosool-brand'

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

test('the full /startups directory has an h2 between its h1 and the company card h3s', () => {
  // On /startups the directory heading is the page h1 and each company card title is an h3,
  // so axe reported heading-order on the first card (23 December 2026). The homepage preview
  // (compact) already uses an h2 and must not gain a second one.
  const directory = readFileSync(new URL('../components/sections/StartupDirectory.tsx', import.meta.url), 'utf8')
  assert.match(directory, /const Heading = compact \? 'h2' : 'h1'/)
  const h2 = directory.indexOf("{!compact && <h2 className=\"sr-only\">")
  assert.ok(h2 > 0, 'the full directory needs an h2 before its cards (axe heading-order)')
  assert.ok(h2 < directory.indexOf('<CardBrowser'), 'the h2 must come before the card list')
  assert.match(directory.slice(h2), /^[^\n]*نتائج دليل الشركات[^\n]*Business directory results/)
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

test('partner marquee links are named once, by the visible organization name', () => {
  // axe image-redundant-alt (23 December 2026 scan): each link repeated the name as its
  // aria-label, the logo alt text and the visible caption.
  const marquee = readFileSync(new URL('../components/sections/PartnerLogoMarquee.tsx', import.meta.url), 'utf8')
  const brandLogo = readFileSync(new URL('../components/ui/BrandLogo.tsx', import.meta.url), 'utf8')
  const link = marquee.slice(marquee.indexOf('<a '), marquee.indexOf('</a>'))
  assert.ok(link.length > 0, 'marquee link not found')
  assert.doesNotMatch(link.slice(0, link.indexOf('>')), /aria-label=/)
  assert.match(link, /<BrandLogo\b[^>]*\bdecorative\b/)
  assert.match(link, /<span className=\{styles\.name\}>\{partner\.name_ar \|\| partner\.name_en\}<\/span>/)
  assert.match(brandLogo, /data-brand-logo[^>]*aria-hidden=\{decorative \|\| undefined\}/)
})

test('the /eoa/about and /eoa/contact cards use an h2 directly under the page h1', () => {
  // Both pages go from the page h1 straight to a card title; as h3 that skipped a level
  // (axe heading-order, 25 December 2026). The h2 keeps the card size via .eoa-card-title.
  const content = readFileSync(new URL('../components/eoa/Content.tsx', import.meta.url), 'utf8')
  for (const [start, end, title] of [
    ["{section === 'about' && (", "{section === 'about' && <div", 'Learn from a founder who faced the same decision'],
    ["{section === 'contact' && (", '<footer className="eoa-source">', 'Contact us'],
  ]) {
    const from = content.indexOf(start)
    assert.ok(from > 0, `${start} not found`)
    const block = content.slice(from, content.indexOf(end, from))
    assert.doesNotMatch(block, /<h3\b/, `${title}: card title must not skip from h1 to h3`)
    assert.match(block, new RegExp(`<h2 className="eoa-card-title">[^\\n]*${title}`))
  }
  const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8')
  assert.match(css, /\.eoa \.eoa-card-title \{ font-size:22px;/)
})

test('the Wosool logo names its link in the page language, once', () => {
  // On Arabic pages the header and footer home links had an Arabic aria-label around an
  // image named "Wosool — Founders to Founders", and the admin sidebar link was named only
  // by that English alt text (30 December 2026). The image now names the link.
  assert.equal(wosoolLogoAlt('ar'), 'وصول — من مؤسس إلى مؤسس')
  assert.equal(wosoolLogoAlt('en'), 'Wosool — Founders to Founders')
  for (const [file, locale] of [['../components/layout/Header.tsx', 'locale'], ['../components/layout/Footer.tsx', 'locale'], ['../app/admin/layout.tsx', 'activeLocale']]) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8')
    assert.doesNotMatch(source, /alt="Wosool/, `${file}: logo alt must follow the page language`)
    assert.match(source, new RegExp(`alt=\\{wosoolLogoAlt\\(${locale}\\)\\}`), file)
    const logo = source.lastIndexOf('<Link', source.indexOf('wosoolLogoAlt('))
    assert.doesNotMatch(source.slice(logo, source.indexOf('>', logo)), /aria-label/, `${file}: the image already names the link`)
  }
})
