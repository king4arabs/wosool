import { founderRegion } from './founder-filters'
import type { Founder } from '../types'

/** Stable random order within a visit; names/locales never affect identity ranking. */
export function founderVisitOrder<T extends Pick<Founder, 'slug'>>(founders: readonly T[], seed: number): T[] {
  if (!seed) return [...founders]
  function rank(slug: string) {
    let hash = (seed ^ 2166136261) >>> 0
    for (const char of slug) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0
    hash ^= hash >>> 16
    hash = Math.imul(hash, 0x85ebca6b) >>> 0
    hash ^= hash >>> 13
    return hash >>> 0
  }
  return [...founders].sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug))
}

/** Homepage discovery retains its regional mix without changing directory order. */
export function founderDiscoveryOrder<T extends Pick<Founder, 'slug' | 'countryCode'>>(founders: T[], seed: number): T[] {
  if (!seed) return [...founders]
  const groups = { saudi: [] as T[], gcc: [] as T[], mena: [] as T[], other: [] as T[] }
  for (const founder of founderVisitOrder(founders, seed)) groups[founderRegion(founder)].push(founder)
  const mix: T[] = []
  // Saudi-first discovery while giving GCC, MENA and global founders room in every mix.
  const cadence = ['saudi', 'saudi', 'saudi', 'saudi', 'gcc', 'gcc', 'mena', 'other'] as const
  while (mix.length < founders.length) {
    for (const region of cadence) {
      const founder = groups[region].shift()
      if (founder) mix.push(founder)
    }
  }
  return mix
}

/**
 * Start point for one visit's directory order, as the UUID the founders API accepts.
 * Founder identifiers are random, so the seed's 32 bits pick an even spread of start points.
 */
export function founderVisitStart(seed: number): string {
  return seed ? `${(seed >>> 0).toString(16).padStart(8, '0')}-0000-4000-8000-000000000000` : ''
}

/** Initialize randomness on subscription, after hydration, never during rendering. */
export function createFounderMixStore(randomSeed: () => number = () => {
  const value = new Uint32Array(1)
  crypto.getRandomValues(value)
  return value[0]
}) {
  let seed = 0
  const listeners = new Set<() => void>()
  const shuffle = () => {
    const next = randomSeed() >>> 0
    seed = next && next !== seed ? next : ((seed + 1) >>> 0) || 1
    for (const listener of listeners) listener()
  }
  return {
    getSnapshot: () => seed,
    getServerSnapshot: () => 0,
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      if (!seed) shuffle()
      return () => { listeners.delete(listener) }
    },
    shuffle,
  }
}

/** The editorial spotlight is a separate collection; avoid repeating visible API profiles. */
export function editorialFounders<T extends Pick<Founder, 'slug'>>(profiles: T[], publicFounders: Pick<Founder, 'slug'>[]): T[] {
  const visible = new Set(publicFounders.map(founder => founder.slug))
  return profiles.filter(profile => !visible.has(profile.slug))
}

type VisitStorage = Pick<Storage, 'getItem' | 'setItem'>
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
const visitKey = (list: string) => `wosool-founders-next-${list}`
function browserStorage(): VisitStorage | undefined {
  try { return window.localStorage } catch { return undefined }
}

/** The identifier directly after `uid` in the API's order; the last possible one wraps to the first. */
export function founderUidAfter(uid: string): string {
  const hex = uid.toLowerCase().replace(/-/g, '').split('')
  let index = hex.length - 1
  while (index >= 0 && hex[index] === 'f') hex[index--] = '0'
  if (index >= 0) hex[index] = (parseInt(hex[index], 16) + 1).toString(16)
  const value = hex.join('')
  return `${value.slice(0, 8)}-${value.slice(8, 12)}-${value.slice(12, 16)}-${value.slice(16, 20)}-${value.slice(20)}`
}

/**
 * Start point for this visit. A returning browser continues directly after the last founder
 * it was shown, so it meets new founders until it has been through the whole list. A first
 * visit, or a browser without storage, starts at a random point.
 */
export function founderVisitStartFor(list: string, storage: VisitStorage | undefined = browserStorage(), random: () => string = () => crypto.randomUUID()): string {
  let last: string | null = null
  try { last = storage?.getItem(visitKey(list)) ?? null } catch { last = null }
  return last && UUID.test(last) ? founderUidAfter(last) : random().toLowerCase()
}

/** Record the last founder shown on this visit. Only this identifier is kept, in this browser. */
export function rememberFounderVisitEnd(list: string, uid: string | null | undefined, storage: VisitStorage | undefined = browserStorage()): void {
  if (!uid || !UUID.test(uid.toLowerCase())) return
  try { storage?.setItem(visitKey(list), uid.toLowerCase()) } catch { /* storage full or blocked: next visit starts at random */ }
}

/** One start point per page view, chosen on subscription (after hydration), never during rendering. */
export function createFounderVisitStartStore(list: string, pick: (list: string) => string = founderVisitStartFor) {
  let start = ''
  return {
    getSnapshot: () => start,
    getServerSnapshot: () => '',
    subscribe: () => { start ||= pick(list); return () => {} },
  }
}

type DirectoryVisit = { start: string; page: number }
const directoryProgressKey = 'wosool-founders-directory-progress'

export function createFounderDirectoryVisitStore(storage: VisitStorage | undefined = browserStorage(), random: () => string = () => crypto.randomUUID()) {
  let visit: DirectoryVisit | null = null
  let furthest = 0
  let recovered = false
  return {
    getSnapshot: () => visit,
    getServerSnapshot: () => null,
    subscribe: () => {
      if (!visit) {
        try {
          const saved = JSON.parse(storage?.getItem(directoryProgressKey) ?? 'null')
          if (typeof saved?.start === 'string' && UUID.test(saved.start) && Number.isSafeInteger(saved.page) && saved.page > 0) visit = saved
        } catch { /* Start a fresh rotation when storage is unavailable or invalid. */ }
        visit ||= { start: random().toLowerCase(), page: 1 }
      }
      return () => {}
    },
    advance: (page: number, lastPage: number) => {
      if (!visit || !Number.isSafeInteger(page) || !Number.isSafeInteger(lastPage) || page < 1 || page > lastPage) return
      if (visit.page > lastPage && !recovered) { furthest = 0; recovered = true }
      if (page <= furthest) return
      furthest = page
      try { storage?.setItem(directoryProgressKey, JSON.stringify({ start: visit.start, page: page < lastPage ? page + 1 : 1 })) } catch { /* Storage is optional. */ }
    },
  }
}
