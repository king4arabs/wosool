import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { reviewedCompanyLogo } from './brand-logos'
import historicalProfiles from '../data/founder-spotlight.json'
import additionalProfiles from '../data/founder-spotlight-expansion-2026-10-16.json'
import discoveryProfiles from '../data/founder-spotlight-expansion-2026-10-22.json'
import countryProfiles from '../data/founder-spotlight-expansion-2026-10-29.json'

import novemberProfiles from '../data/founder-spotlight-expansion-2026-11-10.json'
import november12Profiles from '../data/founder-spotlight-expansion-2026-11-12.json'
import november13Profiles from '../data/founder-spotlight-expansion-2026-11-13.json'
import november14Profiles from '../data/founder-spotlight-expansion-2026-11-14.json'
import november15Profiles from '../data/founder-spotlight-expansion-2026-11-15.json'
import november17Profiles from '../data/founder-spotlight-expansion-2026-11-17.json'
import november18Profiles from '../data/founder-spotlight-expansion-2026-11-18.json'
import november19Profiles from '../data/founder-spotlight-expansion-2026-11-19.json'
import november20Profiles from '../data/founder-spotlight-expansion-2026-11-20.json'
import november21Profiles from '../data/founder-spotlight-expansion-2026-11-21.json'
import november22Profiles from '../data/founder-spotlight-expansion-2026-11-22.json'
import november23Profiles from '../data/founder-spotlight-expansion-2026-11-23.json'
import november24Profiles from '../data/founder-spotlight-expansion-2026-11-24.json'
import november25Profiles from '../data/founder-spotlight-expansion-2026-11-25.json'
import november26Profiles from '../data/founder-spotlight-expansion-2026-11-26.json'
import november27Profiles from '../data/founder-spotlight-expansion-2026-11-27.json'
import november28Profiles from '../data/founder-spotlight-expansion-2026-11-28.json'
import november29Profiles from '../data/founder-spotlight-expansion-2026-11-29.json'
import november30Profiles from '../data/founder-spotlight-expansion-2026-11-30.json'
import december02Profiles from '../data/founder-spotlight-expansion-2026-12-02.json'
import december03Profiles from '../data/founder-spotlight-expansion-2026-12-03.json'
import december04Profiles from '../data/founder-spotlight-expansion-2026-12-04.json'
import december05Profiles from '../data/founder-spotlight-expansion-2026-12-05.json'
import december10Profiles from '../data/founder-spotlight-expansion-2026-12-10.json'
import december11Profiles from '../data/founder-spotlight-expansion-2026-12-11.json'
import december11bProfiles from '../data/founder-spotlight-expansion-2026-12-11b.json'
import december11cProfiles from '../data/founder-spotlight-expansion-2026-12-11c.json'

const rank: Record<string, number> = { saudi: 0, gcc: 1, mena: 2, global: 3 }
const sourceProfiles = [...historicalProfiles, ...additionalProfiles, ...discoveryProfiles, ...countryProfiles, ...novemberProfiles, ...november12Profiles, ...november13Profiles, ...november14Profiles, ...november15Profiles, ...november17Profiles, ...november18Profiles, ...november19Profiles, ...november20Profiles, ...november21Profiles, ...november22Profiles, ...november23Profiles, ...november24Profiles, ...november25Profiles, ...november26Profiles, ...november27Profiles, ...november28Profiles, ...november29Profiles, ...november30Profiles, ...december02Profiles, ...december03Profiles, ...december04Profiles, ...december05Profiles, ...december10Profiles, ...december11Profiles, ...december11bProfiles, ...december11cProfiles]
  .sort((left, right) => (rank[left.region] ?? 4) - (rank[right.region] ?? 4))
// Historical batches retain their membership when an existing profile receives new verification dates.
// Cohort boundaries are source-linked, not array positions: editorial entries can be prepended.
const originalCountryCohort = countryProfiles.filter(profile => profile.reviewed_at === '2026-10-29'
  || ['mamun-saleh-al-tamami', 'mamun-mohammed-al-tamami'].includes(profile.slug))
const october30Additions = countryProfiles.filter(profile => profile.reviewed_at === '2026-10-30')
import { getFounderSpotlights } from './founder-spotlight'

test('public spotlights stay separate from member profiles and provide supported links', () => {
  for (const locale of ['ar', 'en'] as const) {
    const profiles = getFounderSpotlights(locale)
    assert.equal(profiles.length, sourceProfiles.length)
    assert.ok(profiles.length >= 134)
    assert.equal(new Set(profiles.map(profile => profile.id)).size, profiles.length)
    for (const profile of profiles) {
      assert.equal(profile.externalProfileOnly, true)
      assert.equal(profile.isVerified, false)
      assert.equal(profile.isFeatured, false)
      assert.equal(profile.joinedAt, '')
      assert.ok(profile.name && profile.bio && profile.companyName && profile.position)
      assert.equal(new URL(profile.sourceUrl).protocol, 'https:')
      assert.equal(new URL(profile.primaryCompany!.website!).protocol, 'https:')
      assert.ok(!('email' in profile))
    }
  }
})

test('frontend source snapshots and database import share the same reviewed records', () => {
  const databaseBase = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory.json', import.meta.url), 'utf8'))
  const databaseExpansion = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-10-16.json', import.meta.url), 'utf8'))
  assert.equal(additionalProfiles.length, 100)
  assert.deepEqual(databaseBase, historicalProfiles)
  assert.deepEqual(databaseExpansion, additionalProfiles)
  const databaseDiscovery = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-10-22.json', import.meta.url), 'utf8'))
  assert.deepEqual(databaseDiscovery, discoveryProfiles)
  assert.equal(discoveryProfiles.length, 62)
  const databaseCountry = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-10-29.json', import.meta.url), 'utf8'))
  assert.deepEqual(databaseCountry, countryProfiles)
  assert.equal(countryProfiles.length, 153)
  const novemberDatabase = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-10.json', import.meta.url), 'utf8'))
  assert.deepEqual(novemberDatabase, novemberProfiles)
  assert.equal(novemberProfiles.length, 19)
  const november12Database = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-12.json', import.meta.url), 'utf8'))
  assert.deepEqual(november12Database, november12Profiles)
  assert.equal(november12Profiles.length, 7)
  const november13Database = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-13.json', import.meta.url), 'utf8'))
  assert.deepEqual(november13Database, november13Profiles)
  assert.equal(november13Profiles.length, 6)
  const november14Database = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-14.json', import.meta.url), 'utf8'))
  assert.deepEqual(november14Database, november14Profiles)
  assert.equal(november14Profiles.length, 5)
  const november15Database = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-15.json', import.meta.url), 'utf8'))
  assert.deepEqual(november15Database, november15Profiles)
  assert.equal(november15Profiles.length, 12)
  const november17Database = JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-17.json', import.meta.url), 'utf8'))
  assert.deepEqual(november17Database, november17Profiles)
  assert.equal(november17Profiles.length, 3)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-18.json', import.meta.url), 'utf8')), november18Profiles)
  assert.equal(november18Profiles.length, 2)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-19.json', import.meta.url), 'utf8')), november19Profiles)
  assert.equal(november19Profiles.length, 3)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-20.json', import.meta.url), 'utf8')), november20Profiles)
  assert.equal(november20Profiles.length, 5)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-21.json', import.meta.url), 'utf8')), november21Profiles)
  assert.equal(november21Profiles.length, 1)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-22.json', import.meta.url), 'utf8')), november22Profiles)
  assert.equal(november22Profiles.length, 2)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-23.json', import.meta.url), 'utf8')), november23Profiles)
  assert.deepEqual(november23Profiles.map(p => p.slug), ['hany-fekry-enza', 'hamish-houston-enza'])
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-24.json', import.meta.url), 'utf8')), november24Profiles)
  assert.equal(november24Profiles.length, 3)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-25.json', import.meta.url), 'utf8')), november25Profiles)
  assert.equal(november25Profiles.length, 6)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-26.json', import.meta.url), 'utf8')), november26Profiles)
  assert.equal(november26Profiles.length, 5)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-27.json', import.meta.url), 'utf8')), november27Profiles)
  assert.equal(november27Profiles.length, 3)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-28.json', import.meta.url), 'utf8')), november28Profiles)
  assert.equal(november28Profiles.length, 2)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-29.json', import.meta.url), 'utf8')), november29Profiles)
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-30.json', import.meta.url), 'utf8')), november30Profiles)
  assert.equal(november29Profiles.length, 1)
  assert.equal(november30Profiles.length, 2)
  for (const profile of november27Profiles) assert.ok(profile.founder_socials.every(link => profile.source_urls.includes(link.url)))
  assert.equal(originalCountryCohort.length, 102)
  assert.equal(october30Additions.length, 8)
  assert.equal(new Set(originalCountryCohort.map(profile => profile.country_code)).size, 51)
  for (const code of new Set(originalCountryCohort.map(profile => profile.country_code))) assert.equal(originalCountryCohort.filter(profile => profile.country_code === code).length, 2, code)
  assert.equal(new Set(sourceProfiles.map(profile => profile.company_key)).size, 298)
  assert.equal(sourceProfiles.length, 562)
  assert.equal(new Set(sourceProfiles.map(profile => profile.founder_name_en.toLowerCase())).size, sourceProfiles.length)
  assert.equal(new Set(sourceProfiles.map(profile => profile.slug)).size, sourceProfiles.length)
  assert.ok(sourceProfiles.every(profile => profile.source_urls.length > 0 && profile.reviewed_at))
})

test('directory is ordered Saudi first, then GCC, MENA and global', () => {
  const order = ['saudi', 'gcc', 'mena', 'global']
  const ranks = sourceProfiles.map(profile => order.indexOf(profile.region))
  assert.ok(ranks.every(rank => rank >= 0))
  assert.deepEqual(ranks, [...ranks].sort((a, b) => a - b))
  assert.ok(sourceProfiles.filter(profile => profile.region === 'saudi').length >= 70)
  assert.equal(additionalProfiles.filter(profile => profile.region === 'saudi').length, 40)
  assert.equal(additionalProfiles.filter(profile => profile.region === 'gcc').length, 35)
  assert.equal(additionalProfiles.filter(profile => profile.region === 'mena').length, 25)
})

test('every traction claim is bilingual and cites an https source listed on the profile', () => {
  const withTraction = sourceProfiles.filter(profile => profile.traction_en)
  assert.ok(withTraction.length >= 15)
  for (const profile of withTraction) {
    assert.ok(profile.traction_ar, profile.slug)
    assert.equal(new URL(profile.traction_source_url!).protocol, 'https:')
    assert.ok(profile.source_urls.includes(profile.traction_source_url!), profile.slug)
  }
  const spotlight = getFounderSpotlights('en').find(profile => profile.slug === 'hosam-arab')!
  assert.match(spotlight.primaryCompany!.traction!.text, /25M\+ users/)
  assert.equal(spotlight.primaryCompany!.foundedYear, 2019)
})

test('Rewaa founders retain current roles, first-party activity evidence and source provenance', () => {
  const rewaa = historicalProfiles
    .filter(profile => profile.company_key === 'rewaa')
    .sort((left, right) => left.slug.localeCompare(right.slug))

  assert.deepEqual(rewaa.map(profile => [profile.slug, profile.role_en]), [
    ['abdullah-aljadhai', 'Co-founder & COO'],
    ['mohammed-alqasir', 'Co-founder & CEO'],
  ])

  for (const profile of rewaa) {
    assert.equal(profile.reviewed_at, '2026-11-23')
    assert.equal(profile.website, 'https://rewaa.com/')
    assert.equal(profile.traction_source_url, 'https://rewaa.com/about-us/')
    assert.ok(profile.source_urls.includes('https://www.sadu.vc/portfolio-blog/rewaa'))
    assert.ok(profile.source_urls.includes('https://graphenevc.com/portfolio/rewaa'))
    assert.match(profile.traction_en, /Rewaa reports more than 23,000 merchants/)
    assert.ok(!('member' in profile) && !('user_id' in profile) && !('is_verified' in profile))
  }

  const mohammed = rewaa.find(profile => profile.slug === 'mohammed-alqasir')!
  assert.ok(mohammed.founder_socials.every(link => mohammed.source_urls.includes(link.url)))
})

test('Jahez founder retains current governance role and financial-statement evidence', () => {
  const jahez = historicalProfiles.find(profile => profile.slug === 'jahez')!

  assert.equal(jahez.role_en, 'Co-founder, CEO & Board Member')
  assert.equal(jahez.source_url, 'https://jahezgroup.com/jahez-ar/2025/corporate-governance/')
  assert.equal(jahez.traction_source_url, 'https://jahezgroup.com/jahez-ar/2025/financial-statements/')
  assert.match(jahez.traction_en, /FY2025 consolidated financial statements report SAR 2,323\.6M revenue/)
  assert.equal(jahez.reviewed_at, '2026-11-23')
  assert.ok(jahez.source_urls.includes(jahez.source_url))
  assert.ok(jahez.source_urls.includes(jahez.traction_source_url))
  assert.ok(jahez.traction_ar)
  assert.ok(!('member' in jahez) && !('user_id' in jahez) && !('is_verified' in jahez))
})

test('Syarah founders retain current bilingual roles and activity evidence without a revenue claim', () => {
  const syarah = historicalProfiles
    .filter(profile => profile.company_key === 'syarah')
    .sort((left, right) => left.slug.localeCompare(right.slug))

  assert.deepEqual(syarah.map(profile => [profile.slug, profile.role_en, profile.role_ar]), [
    ['fayez-alanazi', 'Co-founder', 'شريك مؤسس'],
    ['salah-sharef', 'Co-founder & CEO', 'شريك مؤسس ورئيس تنفيذي'],
  ])

  for (const profile of syarah) {
    assert.equal(profile.reviewed_at, '2026-11-24')
    assert.equal(profile.website, 'https://syarah.com/')
    assert.ok(profile.source_urls.includes('https://raed.vc/portfolio/syarah/'))
    assert.ok(profile.source_urls.includes('https://raed.vc/ar/portfolio/%D8%B3%D9%8A%D8%A7%D8%B1%D8%A9/'))
    assert.ok(profile.traction_source_url)
    assert.ok(profile.traction_en)
    assert.ok(profile.source_urls.includes(profile.traction_source_url))
    assert.match(profile.traction_en, /12,000\+ cars annually/)
    assert.doesNotMatch(profile.traction_en, /revenue/i)
    assert.ok(!('member' in profile) && !('user_id' in profile) && !('is_verified' in profile))
  }

  const salah = syarah.find(profile => profile.slug === 'salah-sharef')!
  assert.equal(salah.founder_name_ar, 'صلاح الشارف')
  assert.equal(salah.source_url, 'https://syarah.com/carsguide/en/syarah-series-c-investment/')
})

test('country founder cards have factual provenance and the latest update adds two profiles per country', () => {
  const countryCounts = new Map<string, number>()
  for (const row of sourceProfiles) countryCounts.set(row.country_code, (countryCounts.get(row.country_code) ?? 0) + 1)
  assert.equal(countryCounts.size, 51)
  assert.ok([...countryCounts.values()].every(count => count >= 2))
  const latest = discoveryProfiles.slice(-24)
  const expected = ['SA', 'AE', 'BH', 'KW', 'OM', 'QA', 'EG', 'JO', 'LB', 'US', 'AU', 'BR']
  for (const code of expected) assert.equal(latest.filter(row => row.country_code === code).length, 2, code)
  for (const row of latest) {
    assert.equal(row.reviewed_at, '2026-10-29')
    assert.ok(row.founder_name_en && row.founder_name_ar && row.company_name_en && row.company_name_ar)
    assert.ok(row.founder_brief_en && row.founder_brief_ar && row.role_en && row.role_ar)
    assert.ok(row.source_urls.includes(row.source_url))
    assert.equal(new URL(row.website).protocol, 'https:')
    assert.equal(row.portrait_url, null) // No unlicensed likenesses.
    assert.equal(row.logo_url, reviewedCompanyLogo(row.website) ?? null)
    assert.equal(row.traction_en, null) // Do not invent company performance.
    assert.equal(row.traction_ar, null)
    assert.equal(row.traction_source_url, null)
    assert.ok(!('isVerified' in row) && !('member' in row) && !('email' in row))
  }
})

test('reconciled worldwide source batch adds two founders in 30 new countries without duplicates or membership claims', () => {
  const additional = originalCountryCohort.slice(42)
  const expected = ['PK','IN','BD','JP','MY','PH','ID','SG','NG','KE','ZA',
    'GB','FR','DE','NL','SE','ES','DK','NO','FI','IE','AT','BE','GR','CH','CO','CL','MX','CA','AR']
  assert.equal(additional.length, 60)
  assert.deepEqual([...new Set(additional.map(item => item.country_code))].sort(), [...expected].sort())
  for (const code of expected) assert.equal(additional.filter(row => row.country_code === code).length, 2, code)
  const profileNames = sourceProfiles.map(row => row.founder_name_en.toLocaleLowerCase('en'))
  assert.equal(new Set(profileNames).size, profileNames.length)
  for (const item of additional) {
    assert.equal(item.reviewed_at, '2026-10-29')
    for (const field of ['founder_name_en','founder_name_ar','role_en','role_ar','founder_brief_en',
      'founder_brief_ar','company_name_en','company_name_ar','company_brief_en','company_brief_ar'] as const) {
      assert.ok(item[field], item.slug + ' ' + field)
    }
    assert.ok(item.source_urls.includes(item.source_url))
    assert.equal(new URL(item.website).protocol, 'https:')
    assert.equal(new URL(item.source_url).protocol, 'https:')
    assert.equal(item.portrait_url, null)
    assert.equal(item.logo_url, reviewedCompanyLogo(item.website) ?? null)
    assert.equal(item.traction_en, null)
    assert.equal(item.traction_ar, null)
    assert.equal(item.traction_source_url, null)
    assert.ok(!('member' in item) && !('email' in item) && !('user_id' in item))
  }
})

test('30 October sourced founder discoveries have primary evidence and retain unclaimed public-only status', () => {
  assert.deepEqual(october30Additions.map(item => item.slug).sort(), [
    'abdulaziz-almuhaydib-velents', 'ahmed-alsharif-think-ai', 'amiram-shachar-upwind',
    'ammar-enaya-think-ai', 'mithil-ajmera-sav', 'mohamed-gaber-velents',
    'mohamed-oueida-stitch', 'purvi-munot-sav',
  ])
  for (const row of october30Additions) {
    const expectedRegions: Record<string, string> = { SA: 'saudi', AE: 'gcc', US: 'global' }
    assert.equal(row.region, expectedRegions[row.country_code])
    assert.ok(row.source_urls.includes(row.source_url))
    assert.equal(row.portrait_url, null) // Never invent a likeness.
    assert.equal(row.logo_url, reviewedCompanyLogo(row.website) ?? null) // Reviewed original company artwork only.
    assert.ok(!('isVerified' in row) && !('member' in row) && !('email' in row))
  }
})

// Source-only profiles do not constitute membership or account creation.
test('31 October sourced founders retain primary evidence without membership claims', () => {
  const latest = countryProfiles.filter(profile => profile.reviewed_at === '2026-10-31')
  assert.deepEqual(latest.map(profile => profile.slug).sort(), [
    'aarif-al-otaibi-rime', 'alex-mcleod-serval', 'jake-stauch-serval', 'mohammed-almarshidi-rime',
  ])
  for (const profile of latest) {
    assert.ok(profile.source_urls.includes(profile.source_url))
    assert.equal(profile.portrait_url, null)
    assert.equal(profile.logo_url, reviewedCompanyLogo(profile.website) ?? null)
    assert.ok(!('member' in profile) && !('email' in profile) && !('user_id' in profile) && !('isVerified' in profile))
  }
})

test('1 November sourced founders retain independent evidence and no Wosool membership', () => {
  const additions = countryProfiles.filter(profile => profile.reviewed_at === '2026-11-01')
  assert.deepEqual(additions.map(profile => profile.slug).sort(), [
    'abdallah-yafi-by-venture-partners', 'ghaith-yafi-by-venture-partners', 'thamer-faisal-al-quayshish-talmal',
  ])
  for (const row of additions) {
    assert.ok(row.source_urls.includes(row.source_url))
    assert.equal(row.portrait_url, null)
    assert.equal(row.logo_url, reviewedCompanyLogo(row.website) ?? null)
    assert.equal(row.traction_en, null)
    assert.ok(!('isVerified' in row) && !('member' in row) && !('email' in row) && !('user_id' in row))
  }
})

test('3 November sourced co-founders carry evidence and no Wosool membership', () => {
  const latest = countryProfiles.filter(item => item.reviewed_at === '2026-11-03')
  assert.deepEqual(latest.map(item => item.slug).sort(), [
    'abdullah-alsaeed-mozn', 'bilal-abu-ghazaleh-1001',
    'dr-khaled-al-ghoneim-mozn', 'malik-alyousef-mozn',
  ])
  for (const item of latest) {
    assert.ok(item.source_urls.includes(item.source_url))
    assert.equal(item.region, item.country_code === 'SA' ? 'saudi' : 'gcc')
    assert.equal(item.portrait_url, null)
    assert.equal(item.logo_url, reviewedCompanyLogo(item.website) ?? null)
    assert.ok(!('member' in item) && !('email' in item) && !('user_id' in item) && !('isVerified' in item))
    if (item.traction_en) {
      assert.ok(item.traction_ar)
      assert.ok(item.source_urls.includes(item.traction_source_url!))
    }
  }
})

test('2 November sourced founders retain independently linked evidence and no membership claims', () => {
  const latest = countryProfiles.filter(profile => profile.reviewed_at === '2026-11-02')
  assert.deepEqual(latest.map(profile => profile.slug).sort(), [
    'baraa-koshak-abwab', 'erad-abdulmalik-almeheini', 'erad-youssef-said', 'mike-matta-solink',
    'mohammad-hashem-abwab',
  ])
  for (const row of latest) {
    assert.ok(row.source_urls.includes(row.source_url))
    assert.ok(row.founder_name_en && row.founder_name_ar && row.founder_brief_en && row.founder_brief_ar)
    assert.equal(row.portrait_url, null)
    assert.equal(row.traction_en, null)
    assert.equal(row.traction_ar, null)
    assert.ok(!('member' in row) && !('isVerified' in row) && !('email' in row) && !('user_id' in row))
  }
})

test('RABEH founder directory listing keeps original company imagery and never creates a membership claim', () => {
  const rabeh = countryProfiles.find(profile => profile.slug === 'mohammed-alsolami-rabeh')!
  assert.ok(rabeh)
  assert.equal(rabeh.founder_name_en, 'Mohammed Alsolami')
  assert.equal(rabeh.company_name_ar, 'رابح المالية')
  assert.equal(rabeh.website, 'https://rabeh.sa/')
  assert.equal(rabeh.region, 'saudi')
  assert.equal(rabeh.logo_url, '/startup-directory/rabeh-logo.webp')
  assert.equal(rabeh.portrait_url, '/startup-directory/mohammed-alsolami-rabeh.webp')
  assert.ok(rabeh.source_urls.includes(rabeh.source_url))
  assert.equal(rabeh.traction_en, null)
  assert.ok(!('user_id' in rabeh) && !('email' in rabeh) && !('isVerified' in rabeh) && !('member' in rabeh))
})

test('6 November founder additions are source-linked, unclaimed and do not duplicate people', () => {
  const newSlugs = ['ahmed-al-issaei-mamun', 'taoufik-el-jamali-journify', 'amine-chouki-journify',
    'omar-al-shoubaki-journify', 'paul-monasterio-kalepa', 'daniel-hillman-kalepa']
  const newRows = countryProfiles.filter(profile => newSlugs.includes(profile.slug))
  assert.equal(newRows.length, 6)
  for (const profile of newRows) {
    assert.equal(profile.reviewed_at, '2026-11-06')
    assert.ok(profile.source_urls.includes(profile.source_url))
    assert.equal(profile.portrait_url, null)
    assert.ok(!('member' in profile) && !('email' in profile) && !('user_id' in profile))
    assert.ok(!('isVerified' in profile))
  }
  const mamun = countryProfiles.find(profile => profile.slug === 'mamun-mohammed-al-tamami')!
  assert.equal(mamun.role_en, 'Co-founder & Chief Commercial Officer')
  assert.equal(mamun.reviewed_at, '2026-11-06')
})


test('16 November Saudi Rkiza founder remains unclaimed and sourced without speculative traction', () => {
  const row = november15Profiles.find(profile => profile.slug === 'fahad-alarifee-rkiza')!
  assert.ok(row)
  assert.equal(row.company_key, 'rkiza')
  assert.equal(row.reviewed_at, '2026-11-16')
  assert.equal(row.logo_url, null)
  assert.equal(row.traction_en, null)
  assert.ok(row.source_urls.includes(row.source_url))
  assert.ok(!('member' in row) && !('email' in row) && !('isVerified' in row))
})


test('17 November sourced external profiles retain accurate identity and nonmembership', () => {
  assert.deepEqual(november17Profiles.map(p => p.slug), ['paul-farhi-vision-makers', 'ibrahim-anwar-sabika', 'mohammed-darwish-sabika'])
  for (const p of november17Profiles) {
    assert.equal(p.reviewed_at, '2026-11-17')
    assert.equal(p.logo_url, null)
    assert.equal(p.portrait_url, null)
    assert.deepEqual(p.founder_socials, [])
    assert.ok(p.source_urls.includes(p.source_url))
    assert.ok(p.source_urls.includes(p.traction_source_url))
    assert.ok(!('user_id' in p) && !('email' in p) && !('isVerified' in p) && !('member' in p))
    assert.ok(!p.role_en.includes('CEO'))
  }
})


test('new iMENA and Daleela founders are unclaimed and evidence-linked', () => {
  assert.deepEqual(november18Profiles.map(p => p.slug), ['nasir-alsharif-imena', 'khaldoon-tabaza-imena'])
  assert.deepEqual(november19Profiles.map(p => p.slug), ['yousef-elsammaa-daleela', 'nour-emam-daleela', 'ahmad-abou-hashem-daleela'])
  for (const p of [...november18Profiles, ...november19Profiles, ...november20Profiles]) {
    assert.ok(p.founder_name_ar && p.founder_brief_ar)
    assert.equal(p.logo_url, null); assert.equal(p.portrait_url, null)
    assert.ok(p.source_urls.includes(p.source_url) && p.source_urls.includes(p.traction_source_url))
    assert.ok(!('email' in p) && !('user_id' in p) && !('isVerified' in p))
  }
  for (const p of november19Profiles) assert.ok(p.founder_socials.every(link => p.source_urls.includes(link.url)))
})


test('20 November Shaffra and Connect Money founder profiles stay evidence-linked and unclaimed', () => {
  assert.deepEqual(november20Profiles.map(p => p.slug), [
    'alharith-alatawi-shaffra', 'marc-wehbi-shaffra', 'ayman-essawy-connect-money',
    'marwan-kenawy-connect-money', 'momtaz-moussa-connect-money',
  ])
  for (const p of november20Profiles) {
    assert.equal(p.reviewed_at, '2026-11-20')
    assert.equal(p.logo_url, null)
    assert.equal(p.portrait_url, null)
    assert.ok(p.founder_name_ar && p.founder_brief_ar && p.company_brief_ar)
    assert.ok(p.source_urls.includes(p.source_url))
    assert.ok(p.source_urls.includes(p.traction_source_url))
    assert.ok(!('email' in p) && !('user_id' in p) && !('is_verified' in p))
  }
})


test('enza co-founders have bilingual evidence and remain unclaimed external profiles', () => {
  for (const p of november23Profiles) {
    assert.equal(p.company_key, 'enza-payments-infrastructure')
    assert.equal(p.logo_url, null)
    assert.equal(p.portrait_url, null)
    assert.equal(p.reviewed_at, '2026-11-23')
    assert.ok(p.founder_brief_en && p.founder_brief_ar && p.role_ar && p.company_brief_ar)
    assert.ok(p.source_urls.includes(p.source_url) && p.source_urls.includes(p.traction_source_url))
    assert.deepEqual(p.founder_socials, [])
    assert.ok(!('email' in p) && !('user_id' in p) && !('is_verified' in p))
  }
})


test('24 November Saudi profiles and Tamara refresh retain source-backed facts', () => {
  for (const p of november24Profiles) {
    assert.equal(p.country_code, 'SA')
    assert.equal(p.logo_url, null)
    assert.ok(p.source_urls.includes(p.traction_source_url))
    assert.ok(p.founder_brief_en && p.founder_brief_ar && p.role_ar)
  }
  const tamara = historicalProfiles.filter(p => p.company_key === 'tamara')
  assert.equal(tamara.length, 3)
  assert.ok(tamara.every(p => p.traction_en?.includes('26 million') && p.traction_ar && p.reviewed_at === '2026-11-24'))
})


test('25 November founders retain official bilingual roles, attribution and unclaimed status', () => {
  assert.deepEqual(november25Profiles.map(p => p.slug), ['muhannad-tobal-invoiceq', 'mohammad-baseet-invoiceq', 'fadi-al-jabali-invoiceq', 'amer-ayyad-invoiceq', 'nasreddine-riahi-cynoia', 'ayoub-rabeh-cynoia'])
  for (const p of november25Profiles) {
    assert.equal(p.reviewed_at, '2026-11-25')
    assert.equal(p.portrait_url, null)
    assert.equal(p.logo_url, null)
    assert.ok(p.role_ar && p.founder_brief_ar && p.traction_ar)
    assert.ok(p.source_urls.includes(p.source_url) && p.source_urls.includes(p.traction_source_url))
    assert.ok(!('member' in p) && !('user_id' in p) && !('is_verified' in p))
  }
})


test('26 November Saudi and UAE founder profiles retain sourced bilingual facts and unclaimed status', () => {
  assert.deepEqual(november26Profiles.map(p => p.slug), ["abdulrahman-bajaber-009","mohammed-hashmi-009","mohammed-aziz-sooner","gabriel-garcia-leyva-sooner","vlad-cherevkov-sooner"])
  for (const p of november26Profiles) {
    assert.equal(p.reviewed_at, '2026-11-26')
    assert.ok(p.founder_brief_ar && p.company_brief_ar && p.role_ar)
    assert.ok(p.source_urls.includes(p.source_url))
    assert.equal(p.logo_url, null)
    assert.equal(p.portrait_url, null)
    assert.deepEqual(p.founder_socials, [])
    assert.ok(!('member' in p) && !('user_id' in p) && !('email' in p))
    if (p.traction_source_url) assert.ok(p.source_urls.includes(p.traction_source_url))
  }
})


test('29 November Democrance founder is unique, source-linked and unclaimed', () => {
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-11-29.json', import.meta.url), 'utf8')), november29Profiles)
  assert.equal(november29Profiles.length, 1)
  const row = november29Profiles[0]
  assert.equal(row.slug, 'michele-grosso-democrance')
  assert.equal(row.logo_url, null)
  assert.equal(row.portrait_url, null)
  assert.ok(row.source_urls.includes(row.source_url) && row.source_urls.includes(row.traction_source_url))
  assert.ok(row.founder_name_ar && row.founder_brief_ar && row.company_brief_ar)
  assert.ok(!('member' in row) && !('user_id' in row) && !('email' in row))
})

test('Arabic.AI refresh keeps the existing founder identity and sourced facts', () => {
  const rows = sourceProfiles.filter(p => p.slug === 'nour-al-hassan')
  assert.equal(rows.length, 1)
  assert.equal(rows[0].company_key, 'tarjama')
  assert.equal(rows[0].website, 'https://arabic.ai/')
  assert.equal(rows[0].role_en, 'Founder & CEO')
  assert.equal(rows[0].logo_url, null)
  assert.ok(rows[0].source_urls.includes('https://arabic.ai/company/'))
})

test('Mozn review keeps one founder identity and current official bilingual evidence', () => {
  const rows = sourceProfiles.filter(p => p.slug === 'mohammed-alhussein')
  assert.equal(rows.length, 1)
  assert.equal(rows[0].company_key, 'mozn')
  assert.equal(rows[0].role_en, 'Founder & CEO')
  assert.equal(rows[0].role_ar, 'المؤسس والرئيس التنفيذي')
  assert.equal(rows[0].website, 'https://www.mozn.ai/')
  assert.equal(rows[0].source_url, 'https://www.mozn.ai/about')
  assert.equal(rows[0].reviewed_at, '2026-12-01')
  assert.ok(rows[0].source_urls.includes('https://www.mozn.ai/ar/about'))
  assert.ok(rows[0].source_urls.includes('https://www.mozn.ai/humain-mozn-partnership'))
  assert.ok(rows[0].source_urls.includes('https://www.mozn.ai/blog/mozn-raises-10-million-series-a-to-scale-saas-ai-across-mena'))
  assert.equal(rows[0].founded_year, 2017)
  assert.deepEqual(rows[0].founder_socials, [])
})


test('December 2 founder refresh mirrors Saudi technology and GlassPoint profiles and preserves Ziina identities', () => {
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-12-02.json', import.meta.url), 'utf8')), december02Profiles)
  assert.equal(december02Profiles.length, 28)
  const saudi = december02Profiles.filter(profile => profile.country_code === 'SA')
  assert.equal(saudi.length, 25)
  assert.equal(new Set(saudi.map(profile => profile.company_key)).size, 15)
  const regional = december02Profiles.filter(profile => profile.company_key !== 'glasspoint')
  assert.equal(regional.length, 27)
  assert.equal(new Set(regional.map(profile => profile.company_key)).size, 17)
  for (const locale of ['ar', 'en'] as const) {
    const spotlights = getFounderSpotlights(locale)
    for (const row of regional) {
      const profile = spotlights.find(item => item.slug === row.slug)!
      assert.equal(profile.name, row[`founder_name_${locale}`])
      assert.equal(profile.activationStatus, 'unclaimed')
      assert.equal(profile.canCommunicate, false)
      assert.equal(profile.isVerified, false)
      assert.equal(profile.primaryCompany!.website, row.website)
      assert.ok(row.logo_url)
      assert.equal(row.logo_url, reviewedCompanyLogo(row.website))
      assert.equal(profile.primaryCompany!.logoUrl, row.logo_url)
    }
  }
  assert.equal(december02Profiles[0].slug, 'rod-macgregor-glasspoint')
  const ziina = additionalProfiles.filter(row => row.company_key === 'ziina')
  assert.equal(ziina.length, 3)
  assert.equal(ziina.find(row => row.slug === 'faisal-toukan')?.role_en, 'Co-founder & CEO')
  assert.ok(ziina.every(row => row.reviewed_at === '2026-12-02' && row.logo_url === '/company-logos/ziina.png'))
})


test('December 4 profiles preserve Nitx identity and verified Talenteo links', () => {
  assert.equal(december04Profiles.length, 2)
  assert.equal(sourceProfiles.filter(p => p.company_key === 'nitx').length, 2)
  assert.equal(sourceProfiles.find(p => p.slug === 'mohammed-al-saad')?.role_en, 'Co-founder & CEO')
  for (const p of december04Profiles) {
    assert.ok(p.source_urls.includes(p.source_url) && p.source_urls.includes(p.traction_source_url))
    assert.ok(p.founder_socials.every(link => p.source_urls.includes(link.url)))
  }
})


test('December 5 Reme-D profile is bilingual, unique and mirrors the importer', () => {
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-12-05.json', import.meta.url), 'utf8')), december05Profiles)
  assert.equal(december05Profiles.length, 1)
  const p = december05Profiles[0]
  assert.equal(p.slug, 'salma-tammam-reme-d')
  assert.ok(p.source_urls.includes(p.traction_source_url))
  assert.ok(p.founder_socials.every(link => p.source_urls.includes(link.url)))
  assert.equal(p.logo_url, null)
})


test('December 10 Saudi founders are sourced, bilingual and mirror the importer', () => {
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-12-10.json', import.meta.url), 'utf8')), december10Profiles)
  assert.equal(december10Profiles.length, 24)
  for (const p of december10Profiles) {
    assert.equal(p.country_code, 'SA', p.slug)
    assert.equal(p.region, 'saudi', p.slug)
    assert.ok(p.source_urls.length >= 2 && p.source_urls.includes(p.source_url), p.slug)
    assert.match(p.founder_name_ar, /[\u0600-\u06FF]/, p.slug)
    assert.match(p.founder_brief_ar, /[\u0600-\u06FF]/, p.slug)
    assert.equal(Boolean(p.traction_en), Boolean(p.traction_source_url), p.slug)
    if (p.traction_source_url) assert.ok(p.source_urls.includes(p.traction_source_url), p.slug)
  }
  // Founders added to companies already in the directory reuse that company's key and website.
  for (const key of ['sifi', 'sary', 'ninja', 'ejari']) {
    const websites = new Set(sourceProfiles.filter(p => p.company_key === key).map(p => p.website))
    assert.equal(websites.size, 1, key)
  }
})

test('December 11 UAE and Gulf founders are sourced, bilingual and mirror the importer', () => {
  assert.deepEqual(JSON.parse(readFileSync(new URL('../../../backend/resources/data/founder-directory-expansion-2026-12-11.json', import.meta.url), 'utf8')), december11Profiles)
  assert.equal(december11Profiles.length, 27)
  assert.equal(new Set(december11Profiles.map(p => p.company_key)).size, 17)
  for (const p of december11Profiles) {
    assert.ok(['AE', 'KW', 'QA', 'OM', 'SA'].includes(p.country_code), p.slug)
    assert.equal(p.region, p.country_code === 'SA' ? 'saudi' : 'gcc', p.slug)
    assert.ok(p.source_urls.length >= 1 && p.source_urls.includes(p.source_url), p.slug)
    assert.match(p.founder_name_ar, /[\u0600-\u06FF]/, p.slug)
    assert.match(p.founder_brief_ar, /[\u0600-\u06FF]/, p.slug)
    assert.equal(p.traction_en, null, p.slug)
    assert.equal(p.portrait_url, null, p.slug)
  }
  // Founders added to companies already in the directory reuse that company's key, website and logo.
  for (const key of ['ziina', 'kitopi', 'grubtech']) {
    const rows = sourceProfiles.filter(p => p.company_key === key)
    assert.equal(new Set(rows.map(p => p.website)).size, 1, key)
    assert.equal(new Set(rows.map(p => p.logo_url)).size, 1, key)
  }
  // Names the supplied list gave differently are recorded as the sources give them.
  const slugs = december11Profiles.map(p => p.slug)
  for (const slug of ['saurabh-shah-spare', 'rukhsar-neyaz-stellic', 'mohamed-hamedi-grubtech', 'daniel-robenek-bitoasis']) assert.ok(slugs.includes(slug), slug)
})

test('public traction lines state the sourced fact without reviewer caveats', () => {
  for (const p of sourceProfiles) {
    if (!p.traction_en) continue
    assert.doesNotMatch(p.traction_en, /not (audited |company |operating )?revenue|not sales|\(reviewed |independently (verified|audited)/i, p.slug)
    assert.doesNotMatch(String(p.traction_ar), /(ليس|ليست|ليسا|لا يمثل|لا تمثل)[^.؛]*إيراد|تمت المراجعة|مدقق/, p.slug)
  }
})
