import type { Founder } from '../types'
import { countryName, countryRegion, founderCountry, isDirectoryRecordVisible } from './directory-geography'
import { normalizeSearch } from './faq-search'

export type FounderRegion = 'saudi' | 'gcc' | 'mena' | 'other'
export type FounderRegionFilter = FounderRegion | 'all'
type FilterableFounder = Pick<Founder, 'name' | 'companyName' | 'searchNames' | 'position' | 'bio' | 'location' | 'sector' | 'countryCode'> & {
  primaryCompany?: Pick<NonNullable<Founder['primaryCompany']>, 'name' | 'sector' | 'countryCode' | 'location'>
}

const regionLabels: Record<FounderRegion, { ar: string; en: string }> = {
  saudi: { ar: 'السعودية', en: 'Saudi Arabia' },
  gcc: { ar: 'الخليج', en: 'GCC' },
  mena: { ar: 'الشرق الأوسط وشمال أفريقيا', en: 'MENA' },
  other: { ar: 'العالم', en: 'World' },
}

export function founderRegion(founder: Pick<FilterableFounder, 'countryCode' | 'primaryCompany'>): FounderRegion {
  return countryRegion(founderCountry(founder))
}

function founderSector(founder: FilterableFounder) {
  return founder.primaryCompany?.sector || founder.sector
}

/** Region chips with counts. The active region stays listed even when other filters leave it empty. */
export function regionOptions(founders: FilterableFounder[], active: FounderRegionFilter, locale: 'ar' | 'en', includeEmpty = false) {
  return (Object.keys(regionLabels) as FounderRegion[])
    .map(key => ({ key, label: regionLabels[key][locale], count: founders.filter(founder => founderRegion(founder) === key).length }))
    .filter(item => includeEmpty || item.count > 0 || item.key === active)
}

/** Sectors offered in the dropdown: only those that exist within the selected region. */
export function sectorOptions(founders: FilterableFounder[], region: FounderRegionFilter, locale: 'ar' | 'en') {
  return [...new Set(founders
    .filter(founder => region === 'all' || founderRegion(founder) === region)
    .map(founderSector)
    .filter((value): value is string => Boolean(value)))]
    .sort((a, b) => a.localeCompare(b, locale))
}

export function matchesFounderSearch(founder: FilterableFounder, query: string, locale?: 'ar' | 'en') {
  const terms = normalizeSearch(query, locale).split(' ').filter(Boolean)
  const company = founder.primaryCompany
  const text = normalizeSearch([founder.name, founder.companyName, ...(founder.searchNames ?? []), company?.name, founder.position, founder.bio, founder.location, founder.sector, company?.sector].filter(Boolean).join(' '), locale)
  return terms.every(term => text.includes(term))
}

export function filterFounders<T extends FilterableFounder>(founders: T[], filters: { search: string; sector: string; region: FounderRegionFilter }, locale: 'ar' | 'en') {
  return founders.filter(founder => {
    if (!isDirectoryRecordVisible(founder)) return false
    if (filters.sector && founderSector(founder) !== filters.sector) return false
    if (filters.region !== 'all' && founderRegion(founder) !== filters.region) return false
    return matchesFounderSearch(founder, filters.search, locale)
  })
}

/**
 * Arabic noun form for "profile" after a written number: 1 ملف واحد, 2 ملفان (ملفين after a preposition),
 * 3–10 ملفات, 11–99 ملفًا; hundreds follow the last two digits (100 ملف, 103 ملفات, 144 ملفًا).
 */
export function arabicProfileCount(count: number, { genitive = false } = {}) {
  if (count === 1) return 'ملف واحد'
  if (count === 2) return genitive ? 'ملفين' : 'ملفان'
  const lastTwo = count % 100
  if (lastTwo >= 3 && lastTwo <= 10) return `${count} ملفات`
  if (lastTwo >= 11) return `${count} ملفًا`
  return `${count} ملف`
}

export const emptyFounderDetails: FounderDetails = { company: '', role: '', location: '' }
export type FounderDetails = { company: string; role: string; location: string; verified?: string; minimum?: string }

export function founderFields(founder: FilterableFounder & Pick<Founder, 'directoryCompanies'>) {
  const code = founderCountry(founder)
  const companies = founder.directoryCompanies ?? []
  return {
    company: [founder.companyName, founder.primaryCompany?.name, ...companies.flatMap(item => [item.name, ...item.aliases])],
    role: [founder.position, ...companies.map(item => item.role)],
    location: [founder.location, founder.primaryCompany?.location, code, ...(code ? [countryName(code, 'en'), countryName(code, 'ar')] : [])],
  }
}

export function filterFounderDetails<T extends FilterableFounder & Pick<Founder, 'directoryCompanies' | 'activationStatus' | 'communityEngagementScore'> & { isVerified?: boolean }>(rows: T[], details: FounderDetails) {
  const active = (['company', 'role', 'location'] as const).filter(key => details[key].trim())
  if (!active.length && !details.minimum && !details.verified) return rows
  const matches = (values: (string | undefined)[], query: string) => {
    const terms = normalizeSearch(query).split(' ')
    return values.some(value => value && terms.every(term => normalizeSearch(value).includes(term)))
  }
  return rows.filter(row => {
    if (details.verified && !row.isVerified) return false
    const score = row.communityEngagementScore
    if (details.minimum && (row.activationStatus !== 'active' || typeof score !== 'number' ||
      !Number.isInteger(score) || score > 100 || score < Number(details.minimum))) return false
    const fields = founderFields(row)
    if (!active.every(key => matches(fields[key], details[key]))) return false
    // A role at a different company must not satisfy a combined company and role search.
    if (details.company.trim() && details.role.trim() && row.directoryCompanies?.length) {
      return row.directoryCompanies.some(item => matches([item.name, ...item.aliases], details.company) &&
        matches([item.role, item.primary ? row.position : undefined], details.role))
    }
    return true
  })
}
