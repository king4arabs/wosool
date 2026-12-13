import assert from 'node:assert/strict'
import test from 'node:test'
import { createFounderDirectoryVisitStore, createFounderMixStore, editorialFounders, founderDiscoveryOrder, founderVisitOrder, founderVisitStart, createFounderVisitStartStore, founderUidAfter, founderVisitStartFor, rememberFounderVisitEnd } from './founder-discovery'
import { getFounderSpotlights } from './founder-spotlight'
import { founderRegion } from './founder-filters'
import { loadFounderPages } from './founder-pages'
import type { ApiFounder } from './content-api'

test('each founder mix keeps every identity once, varies the preview and preserves source order', () => {
  const founders = getFounderSpotlights('en')
  const before = structuredClone(founders)
  const one = founderDiscoveryOrder(founders, 101)
  const two = founderDiscoveryOrder(founders, 202)
  assert.deepEqual(founders, before)
  assert.deepEqual([...one.map(item => item.slug)].sort(), founders.map(item => item.slug).sort())
  assert.equal(new Set(one.map(item => item.slug)).size, founders.length)
  assert.notDeepEqual(one.slice(0, 36).map(item => item.slug), two.slice(0, 36).map(item => item.slug))
  assert.deepEqual(one, founderDiscoveryOrder(founders, 101))
  assert.equal(one[0].countryCode, 'SA')
  assert.ok(one.slice(0, 8).some(item => item.countryCode === 'AE'))
  assert.ok(one.slice(0, 8).some(item => founderRegion(item) === 'other'))
})

test('directory visit order shuffles all cards and stays stable through locale, filters and additional pages', () => {
  const profiles = getFounderSpotlights('en')
  const original = structuredClone(profiles)
  const one = founderVisitOrder(profiles, 101)
  const two = founderVisitOrder(profiles, 202)
  assert.deepEqual(profiles, original)
  assert.notDeepEqual(one.slice(0, 24), two.slice(0, 24))
  assert.deepEqual(one.map(item => item.slug).sort(), profiles.map(item => item.slug).sort())
  assert.deepEqual(one.map(item => item.slug), founderVisitOrder(getFounderSpotlights('ar'), 101).map(item => item.slug))
  const subset = profiles.slice(0, 24)
  assert.deepEqual(founderVisitOrder(subset, 101), one.filter(item => subset.some(profile => profile.slug === item.slug)))
  assert.deepEqual(founderVisitOrder(profiles, 0), profiles)
  assert.deepEqual(founderVisitOrder([], 101), [])
})

test('locale and filters preserve visit order; empty and one-region collections terminate', () => {
  const en = founderDiscoveryOrder(getFounderSpotlights('en'), 333)
  const ar = founderDiscoveryOrder(getFounderSpotlights('ar'), 333)
  assert.deepEqual(en.map(item => item.slug), ar.map(item => item.slug))
  const saudi = getFounderSpotlights('en').filter(item => item.countryCode === 'SA')
  assert.deepEqual(founderDiscoveryOrder(saudi, 333).map(item => item.slug), en.filter(item => item.countryCode === 'SA').map(item => item.slug))
  assert.deepEqual(founderDiscoveryOrder([], 333), [])
  assert.deepEqual(founderDiscoveryOrder(saudi.slice(0, 1), 333), saudi.slice(0, 1))
})

test('shuffle store has deterministic hydration, initializes once and changes on explicit shuffle', () => {
  const store = createFounderMixStore(() => 7)
  assert.equal(store.getSnapshot(), 0)
  assert.equal(store.getServerSnapshot(), 0)
  let updates = 0
  const unsubscribe = store.subscribe(() => updates++)
  assert.equal(store.getSnapshot(), 7)
  const unsubscribeAgain = store.subscribe(() => {})
  assert.equal(updates, 1)
  store.shuffle()
  assert.equal(store.getSnapshot(), 8) // Repeated random values still change the mix.
  assert.equal(store.getServerSnapshot(), 0)
  unsubscribe()
  unsubscribeAgain()
})

test('editorial spotlight excludes matching live slugs without mixing member fields into snapshots', () => {
  const profiles = getFounderSpotlights('en')
  const selected = profiles[0]
  const result = editorialFounders(profiles, [{ slug: selected.slug }])
  assert.equal(result.length, profiles.length - 1)
  assert.ok(result.every(item => item.slug !== selected.slug && item.externalProfileOnly && item.activationStatus === 'unclaimed'))
})

test('homepage fetches all founder pages, deduplicates slugs and rejects incomplete or excessive pagination', async () => {
  const row = (slug: string) => ({ id: 1, slug } as ApiFounder)
  const requested: number[] = []
  const result = await loadFounderPages(async page => {
    requested.push(page)
    return { data: page === 1 ? [row('first')] : [row('first'), row('later')], meta: { last_page: 2 } }
  })
  assert.deepEqual(requested, [1, 2])
  assert.deepEqual(result.data.map(item => item.slug), ['first', 'later'])
  await assert.rejects(loadFounderPages(async () => ({ data: [], meta: { last_page: 21 } })), /Invalid founder pagination/)
  await assert.rejects(loadFounderPages(async page => {
    if (page === 2) throw new Error('Denied')
    return { data: [row('first')], meta: { last_page: 2 } }
  }), /Denied/)
})

test('a visit seed becomes a valid, distinct directory start point and no seed sends none', () => {
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
  assert.equal(founderVisitStart(0), '')
  assert.match(founderVisitStart(1), uuid)
  assert.match(founderVisitStart(0xffffffff), uuid)
  assert.equal(founderVisitStart(0x0a1b2c3d).slice(0, 8), '0a1b2c3d')
  assert.notEqual(founderVisitStart(101), founderVisitStart(202))
})

test('a returning browser starts directly after the last founder it was shown', () => {
  const saved = new Map<string, string>()
  const storage = { getItem: (key: string) => saved.get(key) ?? null, setItem: (key: string, value: string) => { saved.set(key, value) } }
  const random = () => 'AAAAAAAA-0000-4000-8000-000000000000'
  // First visit: nothing stored, so the start is random.
  assert.equal(founderVisitStartFor('home', storage, random), 'aaaaaaaa-0000-4000-8000-000000000000')
  rememberFounderVisitEnd('home', '0A1B2C3D-0000-4000-8000-00000000000F', storage)
  assert.equal(founderVisitStartFor('home', storage, random), '0a1b2c3d-0000-4000-8000-000000000010')
  // The homepage and the directory keep separate places.
  assert.equal(founderVisitStartFor('directory', storage, random), 'aaaaaaaa-0000-4000-8000-000000000000')
  // Missing or malformed values never replace a good place, and a damaged one falls back to random.
  rememberFounderVisitEnd('home', undefined, storage)
  rememberFounderVisitEnd('home', 'not-a-uuid', storage)
  assert.equal(founderVisitStartFor('home', storage, random), '0a1b2c3d-0000-4000-8000-000000000010')
  saved.set('wosool-founders-next-home', '<script>')
  assert.equal(founderVisitStartFor('home', storage, random), 'aaaaaaaa-0000-4000-8000-000000000000')
})

test('the next identifier carries, wraps and stays a valid UUID', () => {
  assert.equal(founderUidAfter('00000000-0000-4000-8000-0000000000ff'), '00000000-0000-4000-8000-000000000100')
  assert.equal(founderUidAfter('0000ffff-ffff-ffff-ffff-ffffffffffff'), '00010000-0000-0000-0000-000000000000')
  assert.equal(founderUidAfter('ffffffff-ffff-ffff-ffff-ffffffffffff'), '00000000-0000-0000-0000-000000000000')
})

test('blocked storage falls back to a random start without throwing', () => {
  const blocked = { getItem: () => { throw new Error('denied') }, setItem: () => { throw new Error('denied') } }
  assert.equal(founderVisitStartFor('home', blocked, () => 'bbbbbbbb-0000-4000-8000-000000000000'), 'bbbbbbbb-0000-4000-8000-000000000000')
  assert.doesNotThrow(() => rememberFounderVisitEnd('home', 'bbbbbbbb-0000-4000-8000-000000000000', blocked))
  assert.match(founderVisitStartFor('home', undefined, () => 'cccccccc-0000-4000-8000-000000000000'), /^cccccccc/)
})

test('a page view keeps one start point, chosen only after hydration', () => {
  let picks = 0
  const store = createFounderVisitStartStore('directory', () => `0000000${++picks}-0000-4000-8000-000000000000`)
  assert.equal(store.getServerSnapshot(), '')
  assert.equal(store.getSnapshot(), '')
  store.subscribe()
  store.subscribe()
  assert.equal(store.getSnapshot(), '00000001-0000-4000-8000-000000000000')
  assert.equal(picks, 1)
})

test('directory visits resume region-first pages without moving backwards on resets', () => {
  const saved = new Map<string, string>()
  const storage = { getItem: (key: string) => saved.get(key) ?? null, setItem: (key: string, value: string) => { saved.set(key, value) } }
  const start = 'aaaaaaaa-0000-4000-8000-000000000000'
  const rows = [...Array(30)].map((_, i) => `sa-${i}`).concat([...Array(40)].map((_, i) => `gcc-${i}`))
  const visit = () => {
    const store = createFounderDirectoryVisitStore(storage, () => start)
    store.subscribe()
    return store
  }
  const first = visit()
  assert.deepEqual(first.getSnapshot(), { start, page: 1 })
  first.advance(1, 3)
  first.advance(2, 3)
  first.advance(1, 3) // Clearing filters or remounting the locale reloads the first page.
  const second = visit()
  assert.deepEqual(second.getSnapshot(), { start, page: 3 })
  assert.deepEqual(rows.slice((second.getSnapshot()!.page - 1) * 24, second.getSnapshot()!.page * 24), rows.slice(48))
  second.advance(3, 3)
  assert.deepEqual(visit().getSnapshot(), { start, page: 1 })
})

test('directory visit storage handles stale positions and unavailable or malformed storage', () => {
  const saved = new Map<string, string>()
  const storage = { getItem: (key: string) => saved.get(key) ?? null, setItem: (key: string, value: string) => { saved.set(key, value) } }
  const start = 'aaaaaaaa-0000-4000-8000-000000000000'
  saved.set('wosool-founders-directory-progress', JSON.stringify({ start, page: 5 }))
  const stale = createFounderDirectoryVisitStore(storage, () => start)
  stale.subscribe()
  stale.advance(1, 2)
  stale.advance(2, 2)
  stale.advance(1, 2)
  const resumed = createFounderDirectoryVisitStore(storage, () => start)
  resumed.subscribe()
  assert.deepEqual(resumed.getSnapshot(), { start, page: 1 })
  const blocked = { getItem: () => { throw new Error('denied') }, setItem: () => { throw new Error('denied') } }
  const fallback = createFounderDirectoryVisitStore(blocked, () => start)
  assert.doesNotThrow(() => { fallback.subscribe(); fallback.advance(1, 2) })
  saved.set('wosool-founders-directory-progress', '{"start":"invalid","page":-1}')
  const malformed = createFounderDirectoryVisitStore(storage, () => start)
  malformed.subscribe()
  assert.deepEqual(malformed.getSnapshot(), { start, page: 1 })
})
