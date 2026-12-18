import assert from 'node:assert/strict'
import { test } from 'node:test'
import { agendaClockValues, glanceAgenda, glanceEndsAt } from './glance-agenda'
import { existsSync, readFileSync } from 'node:fs'
import { glanceHostPartner, glanceModerator, glancePanel, glanceShortTalks, glanceSpeakers, glanceSpeakerXLabel } from './glance-speakers'

test('every agenda slot has Arabic text and an Arabic time without Latin letters or digits', () => {
  for (const item of glanceAgenda) {
    assert.ok(item.ar.trim() && item.timeAr.trim(), item.time)
    assert.doesNotMatch(item.timeAr, /[A-Za-z0-9]/, item.time)
    assert.match(item.timeAr, /(عصراً|مساءً)$/, item.time)
    assert.equal(Boolean(item.detailEn), Boolean(item.detailAr), item.time)
  }
})

test('Arabic and English agenda times give the same clock values', () => {
  assert.deepEqual(agendaClockValues('٩:٠٠–١١:٠٠ مساءً'), ['9:00', '11:00'])
  for (const item of glanceAgenda) {
    const english = agendaClockValues(item.time)
    assert.ok(english.length > 0, item.time)
    assert.deepEqual(agendaClockValues(item.timeAr), english, item.time)
  }
})

test('agenda runs in order within the 2:30–6:30 PM event hours and keys are unique', () => {
  const starts = glanceAgenda.map(item => {
    const [h, m] = agendaClockValues(item.time)[0].split(':').map(Number)
    return (h + 12) * 60 + m
  })
  assert.deepEqual([...starts].sort((a, b) => a - b), starts)
  assert.equal(starts[0], 14 * 60 + 30)
  assert.ok(starts.every(start => start < 18 * 60 + 30))
  assert.equal(new Set(glanceAgenda.map(item => item.time)).size, glanceAgenda.length)
})

test('the founder panel slot lists speakers with bilingual names, roles and local portraits', () => {
  assert.equal(glanceAgenda.filter(item => item.speakers).length, 1)
  assert.ok(glanceSpeakers.length > 0)
  for (const speaker of glanceSpeakers) {
    assert.ok(speaker.nameEn.trim() && speaker.nameAr.trim() && speaker.roleEn.trim() && speaker.roleAr.trim(), speaker.slug)
    assert.match(speaker.image, /^\/events\/wow-2026\/speakers\/[a-z-]+\.webp$/, speaker.slug)
    assert.match(speaker.xHandle, /^[A-Za-z0-9_]{1,15}$/, speaker.slug)
  }
  assert.equal(glanceSpeakerXLabel(glanceSpeakers[0], false), '@NabilAlnoor, Mr. Nabil Alnoor Borhanu on X')
  assert.equal(glanceSpeakerXLabel(glanceSpeakers[0], true), '@NabilAlnoor، الأستاذ نبيل النور برهانو على X')
})

test('moderator entry is bilingual and complete', () => {
  assert.ok(glanceModerator.nameEn.trim() && glanceModerator.roleEn.trim())
  assert.match(glanceModerator.nameAr + glanceModerator.roleAr, /[\u0600-\u06FF]/)
  assert.match(glanceModerator.xHandle, /^[A-Za-z0-9_]{1,15}$/)
  assert.match(glanceModerator.image, /^\/events\/wow-2026\/speakers\/[a-z-]+\.webp$/)
  assert.ok(existsSync(new URL(`../../public${glanceModerator.image}`, import.meta.url)))
})

test('the discussion panel has a bilingual title and subtitle', () => {
  assert.ok(glancePanel.titleEn.trim() && glancePanel.subtitleEn.trim())
  assert.match(glancePanel.titleAr, /[\u0600-\u06FF]/)
  assert.match(glancePanel.subtitleAr, /[\u0600-\u06FF]/)
})

test('short talks are bilingual, split into two rows and use existing board portraits', () => {
  assert.equal(glanceShortTalks.length, 6)
  assert.equal(new Set(glanceShortTalks.map(talk => talk.slug)).size, 6)
  for (const talk of glanceShortTalks) {
    assert.ok(talk.topicEn.trim() && talk.nameEn.trim() && talk.roleEn.trim() && talk.initials.trim(), talk.slug)
    assert.match(talk.topicAr, /[\u0600-\u06FF]/, talk.slug)
    assert.match(talk.nameAr, /[\u0600-\u06FF]/, talk.slug)
    if (talk.image) assert.ok(existsSync(new URL(`../../public${talk.image}`, import.meta.url)), talk.slug)
  }
})

test('the host partner has bilingual labels and a local logo with its real proportions', () => {
  assert.ok(glanceHostPartner.nameEn.trim() && glanceHostPartner.roleEn.trim() && glanceHostPartner.logoAltEn.trim())
  assert.match(glanceHostPartner.nameAr + glanceHostPartner.roleAr + glanceHostPartner.logoAltAr, /[\u0600-\u06FF]/)
  assert.ok(existsSync(new URL(`../../public${glanceHostPartner.logo}`, import.meta.url)))
  assert.ok(glanceHostPartner.logoWidth > glanceHostPartner.logoHeight)
})

test('speaker X links keep the visible handle at the start of their accessible name (WCAG 2.5.3)', () => {
  const page = readFileSync(new URL('../app/events/eo-riyadh-wow-2026/page.tsx', import.meta.url), 'utf8')
  const links = page.match(/<a [^>]*href=\{"https:\/\/x\.com\/"\+\w+\.xHandle\}[^>]*>@\{\w+\.xHandle\}<\/a>/g) ?? []
  assert.ok(links.length >= 2, 'speaker and moderator X links')
  for (const link of links) {
    const person = link.match(/href=\{"https:\/\/x\.com\/"\+(\w+)\.xHandle\}/)![1]
    assert.ok(link.includes(`aria-label={glanceSpeakerXLabel(${person}, ar)}`), link)
  }
})

test('the page, the calendar file and the registration API share one closing time', () => {
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
  const end = new Date(glanceEndsAt)
  assert.ok(Number.isFinite(end.getTime()))
  const calendarEnd = end.toISOString().replace(/[-:]|\.\d{3}/g, '')
  assert.match(read('../../public/events/wow-2026/event.ics'), new RegExp(`^DTEND:${calendarEnd}\\r?$`, 'm'))
  assert.ok(read('../../../backend/app/Http/Controllers/Api/WowRegistrationController.php').includes(`parse('${glanceEndsAt}')`))
})

test('event pages stop offering registration at the closing time without reading the clock during render', () => {
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
  // A render-time clock check differs from HTML prerendered before the event and fails hydration.
  for (const path of ['../app/events/page.tsx', '../app/events/eo-riyadh-wow-2026/page.tsx', '../components/events/WowRegistration.tsx']) {
    const source = read(path)
    assert.match(source, /useHasPassed\(Date\.parse\(glanceEndsAt\)\)/, path)
    assert.doesNotMatch(source, /Date\.now\(\)|2026-12-19T18:30/, path)
  }
})
