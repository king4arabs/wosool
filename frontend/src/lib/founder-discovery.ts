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
