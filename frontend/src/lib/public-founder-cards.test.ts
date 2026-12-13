import { test } from 'node:test'
import assert from 'node:assert/strict'
import { editorialDirectory } from './editorial-directory'
import { combinePublicFounders } from './public-founder-cards'
import { getFounderSpotlights } from './founder-spotlight'
import { founderVisitOrder } from './founder-discovery'

for (const locale of ['ar', 'en'] as const) {
  test(locale + ' editorial cards complete the public catalog without assigning membership', () => {
    const rows = editorialDirectory(locale)
    assert.equal(rows.length, 532)
    assert.ok(rows.every(r => r.externalProfileOnly && !r.isVerified && !r.canCommunicate && r.sourceUrl))
    const keys = new Set(rows.map(row => row.slug))
    assert.ok(!keys.has('mohammed-alsolami-rabeh'))
    const live = getFounderSpotlights(locale).filter(row => !keys.has(row.slug))
    const combined = combinePublicFounders(live, rows)
    assert.equal(new Set(combined.map(row => row.slug)).size, 562)
    assert.notDeepEqual(founderVisitOrder(combined, 1), founderVisitOrder(combined, 2))
    const claimed = { ...rows[0], slug: 'member-card', isVerified: true }
    assert.deepEqual(combinePublicFounders([claimed], [rows[0]]), [claimed])
    assert.equal(combinePublicFounders(combined, rows).length, 562)
  })
}
