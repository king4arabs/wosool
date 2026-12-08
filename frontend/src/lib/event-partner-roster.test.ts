import assert from 'node:assert/strict'
import { test } from 'node:test'
import { eventPartnersForDisplay, glanceEventPartners } from './event-partner-roster'

test('organizer roster has all eight distinct local logos in the requested order', () => {
  assert.deepEqual(glanceEventPartners.map(p => p.name), [
    'LAMARKA', 'Misk Foundation', 'CODE by MCIT', 'The Garage',
    'Monsha’at', 'PICNIC', 'AXN Events', 'Mohammed Bin Salman Nonprofit City',
  ])
  assert.equal(new Set(glanceEventPartners.map(p => p.logo_url)).size, 8)
  assert.ok(glanceEventPartners.every(p => p.logo_url.startsWith('https://wosool.org/')))
})

test('initial, unavailable and legacy empty API responses render the event fallback', () => {
  for (const roster of [undefined, null, {}, { sponsor_partner_blocks: [] },
    { partner_roster_configured: false, sponsor_partner_blocks: [] }]) {
    assert.deepEqual(eventPartnersForDisplay(roster, glanceEventPartners), glanceEventPartners)
  }
})

test('administrator published list, including intentional removals, is authoritative', () => {
  assert.deepEqual(eventPartnersForDisplay({
    partner_roster_configured: true, sponsor_partner_blocks: [],
  }, glanceEventPartners), [])
  const published = glanceEventPartners.slice(0, 2)
  assert.deepEqual(eventPartnersForDisplay({ partner_roster_configured: true,
    sponsor_partner_blocks: published }, glanceEventPartners), published)
  assert.deepEqual(eventPartnersForDisplay({ sponsor_partner_blocks: published }, glanceEventPartners), published)
})

test('fallback never applies to unrelated events', () => {
  assert.deepEqual(eventPartnersForDisplay(undefined), [])
  assert.deepEqual(eventPartnersForDisplay({ sponsor_partner_blocks: [] }), [])
})
