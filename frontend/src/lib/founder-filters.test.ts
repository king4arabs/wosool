import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { arabicProfileCount, filterFounderDetails, filterFounders, founderRegion, regionOptions, sectorOptions } from './founder-filters'
import { getFounderSpotlights } from './founder-spotlight'

const founder = (name: string, countryCode: string | undefined, sector: string) => ({ name, companyName: `${name} Co`, position: 'Founder', bio: '', location: '', sector, countryCode })
const sample = [
  founder('Sara', 'SA', 'Fintech'),
  founder('Omar', 'ae', 'Logistics'),
  founder('Lina', 'JO', 'Fintech'),
  founder('Ana', 'BR', 'Health'),
  founder('Noor', undefined, 'Education'),
]

test('country codes map to regions, case-insensitively, with unknown countries as other', () => {
  assert.deepEqual(sample.map(founderRegion), ['saudi', 'gcc', 'mena', 'other', 'other'])
})

test('filters combine search, sector and region', () => {
  assert.deepEqual(filterFounders(sample, { search: '', sector: 'Fintech', region: 'all' }, 'en').map(item => item.name), ['Sara', 'Lina'])
  assert.deepEqual(filterFounders(sample, { search: '', sector: 'Fintech', region: 'mena' }, 'en').map(item => item.name), ['Lina'])
  assert.deepEqual(filterFounders(sample, { search: ' omar CO ', sector: '', region: 'gcc' }, 'en').map(item => item.name), ['Omar'])
  assert.deepEqual(filterFounders(sample, { search: 'omar', sector: '', region: 'saudi' }, 'en'), [])
})

test('public names in either language find the same founder regardless of display locale', () => {
  for (const locale of ['ar', 'en'] as const) {
    const profiles = getFounderSpotlights(locale)
    for (const search of ['Ahmed Hamdan', 'ahmed  HAMDAN', 'حمدان أحمد', 'احـمد حمدان', 'Unifonic', 'يونيفونيك', 'Ahmed يونيفونيك']) {
      const result = filterFounders(profiles, { search, sector: '', region: 'all' }, locale)
      assert.ok(result.some(item => item.slug === 'unifonic'), `${locale}: ${search}`)
    }
    assert.deepEqual(filterFounders(profiles, { search: 'Unifonic', sector: '', region: 'gcc' }, locale), [])
    assert.deepEqual(filterFounders(profiles, { search: 'no-matching-founder-xyz', sector: '', region: 'all' }, locale), [])
  }
})

test('Arabic vocalization and literal wildcard characters are handled as ordinary name searches', () => {
  const profiles = [{ ...founder('أَحْمَد العَلِيّ', 'SA', 'Software'), companyName: 'شَرِكَة النَّماء' }]
  assert.equal(filterFounders(profiles, { search: 'احمد شركه النماء', sector: '', region: 'all' }, 'en').length, 1)
  assert.deepEqual(filterFounders(profiles, { search: '%', sector: '', region: 'all' }, 'ar'), [])
})

test('sector options only list sectors present in the selected region', () => {
  assert.deepEqual(sectorOptions(sample, 'all', 'en'), ['Education', 'Fintech', 'Health', 'Logistics'])
  assert.deepEqual(sectorOptions(sample, 'gcc', 'en'), ['Logistics'])
  assert.deepEqual(sectorOptions(sample, 'other', 'en'), ['Education', 'Health'])
})

test('region chips count founders and keep the active region visible when it has no matches', () => {
  assert.deepEqual(regionOptions(sample, 'all', 'en').map(item => [item.key, item.count]), [['saudi', 1], ['gcc', 1], ['mena', 1], ['other', 2]])
  const saudiOnly = sample.slice(0, 1)
  assert.deepEqual(regionOptions(saudiOnly, 'all', 'ar').map(item => item.label), ['السعودية'])
  assert.deepEqual(regionOptions(saudiOnly, 'mena', 'en').map(item => [item.key, item.count]), [['saudi', 1], ['mena', 0]])
})

test('every published spotlight has a region and every region has a sector list in both languages', () => {
  for (const locale of ['ar', 'en'] as const) {
    const profiles = getFounderSpotlights(locale)
    const regions = regionOptions(profiles, 'all', locale)
    assert.equal(regions.reduce((sum, item) => sum + item.count, 0), profiles.length)
    for (const region of regions) assert.ok(sectorOptions(profiles, region.key, locale).length > 0, `${locale} ${region.key}`)
  }
})

test('Arabic profile counts agree with the number', () => {
  assert.equal(arabicProfileCount(1), 'ملف واحد')
  assert.equal(arabicProfileCount(2), 'ملفان')
  assert.equal(arabicProfileCount(2, { genitive: true }), 'ملفين')
  assert.equal(arabicProfileCount(3), '3 ملفات')
  assert.equal(arabicProfileCount(10), '10 ملفات')
  assert.equal(arabicProfileCount(11), '11 ملفًا')
  assert.equal(arabicProfileCount(99), '99 ملفًا')
  assert.equal(arabicProfileCount(100), '100 ملف')
  assert.equal(arabicProfileCount(103), '103 ملفات')
  assert.equal(arabicProfileCount(144), '144 ملفًا')
})

test('the founder showcase uses the shared filters and clears the region with the other filters', () => {
  const showcase = readFileSync(new URL('../components/sections/CommunityShowcase.tsx', import.meta.url), 'utf8')
  assert.match(showcase, /filterFounders\(founders, \{ search, sector, region \}, locale\)/)
  assert.match(showcase, /const hasFilters = Boolean\(search \|\| sector \|\| region !== 'all'\)/)
  assert.doesNotMatch(showcase, /ملفات مؤسسين للاستكشاف/)
  const page = readFileSync(new URL('../app/founders/page.tsx', import.meta.url), 'utf8')
  assert.match(page, /region=\{region\} onRegionChange=\{changeRegion\}/)
  assert.match(page, /setLocation\(''\); setRegion\('all'\)/)
})

test('public founder and organization filters show labels without numeric database totals', () => {
  const showcase = readFileSync(new URL('../components/sections/CommunityShowcase.tsx', import.meta.url), 'utf8')
  const partnerSection = readFileSync(new URL('../components/sections/PartnerEcosystem.tsx', import.meta.url), 'utf8')
  assert.match(showcase, /item\.label\}\<\/button\>/)
  assert.doesNotMatch(showcase, /\$\{item\.count\}|\$\{founders\.length\}|arabicProfileCount/)
  assert.doesNotMatch(showcase, /profiles? to explore|\$\{filtered\.length\} founder/)
  assert.doesNotMatch(partnerSection, /roster\.length/)
  assert.doesNotMatch(partnerSection, /selected\.length|category === key\)\.length/)
})

test('company aliases, roles and locations narrow the same founder without mixing roles across companies', () => {
  const rows = [{ ...sample[0], location: 'Riyadh', directoryCompanies: [
    { name: 'Sara Co', aliases: ['سارة'], primary: true, role: 'CEO' },
    { name: 'Second', aliases: ['الثانية'], primary: false, role: 'Chair' },
  ] }]
  assert.deepEqual(filterFounderDetails(rows, { company: 'الثانيه', role: 'chair', location: 'السعودية' }), rows)
  assert.deepEqual(filterFounderDetails(rows, { company: 'second', role: 'CEO', location: '' }), [])
  assert.deepEqual(filterFounderDetails(rows, { company: 'سارة', role: 'Founder', location: 'riyadh' }), rows)
  assert.deepEqual(filterFounderDetails(rows, { company: '', role: '', location: 'Dubai' }), [])
  assert.deepEqual(filterFounderDetails(rows, { company: '', role: '', location: '' }), rows)
})

test('verification and engagement require public evidence and never use generated scores', () => {
  const active = { ...sample[0], activationStatus: 'active' as const, isVerified: true, communityEngagementScore: 80 }
  const rows = [active, { ...active, communityEngagementScore: null }, { ...active, isVerified: false }, { ...active, activationStatus: 'unclaimed' as const }]
  const details = { company: '', location: '', role: '', verified: 'yes', minimum: '80' }
  assert.deepEqual(filterFounderDetails(rows, details), [active])
  assert.deepEqual(filterFounderDetails(rows, { ...details, minimum: '90' }), [])
})
