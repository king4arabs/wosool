"use client"

import { FounderSearchBar } from "@/components/sections/FounderSearchBar"
import { FounderDetailFilters } from "@/components/sections/FounderDetailFilters"
import { emptyFounderDetails, filterFounderDetails } from "@/lib/founder-filters"
import { useEffect, useState, useSyncExternalStore } from "react"
import { PageHero, heroPrimary, heroSecondary } from "@/components/sections/PageHero"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { PublicLayout } from "@/components/layout/PublicLayout"
import { FounderShowcase } from "@/components/sections/CommunityShowcase"
import { filterFounders, type FounderRegionFilter } from "@/lib/founder-filters"
import { founderVisitStart, createFounderMixStore } from "@/lib/founder-discovery"
import { programStageLabel } from "@/lib/program-labels"
import { countryRegion, directoryCountryGroups, isDirectoryRecordVisible } from '@/lib/directory-geography'
import { type FounderCardProfile } from "@/components/sections/FounderCard"
import { foundersPageCopy } from "@/data/localized-seed"
import { type ApiFounder, mapFounder } from "@/lib/content-api"
import { useLocale } from "@/lib/locale"
import { combinePublicFounders } from "@/lib/public-founder-cards"
import { useEditorialDirectory } from "@/lib/use-editorial-directory"
import { usePublicCollection } from "@/lib/use-public-collection"
import { useLinkedFounderSlug } from "@/lib/use-linked-founder-slug"
import { exactLinkedFounderCards } from "@/lib/founder-card-links"
import styles from "../home.module.css"

export default function FoundersPage() {
  const { locale } = useLocale()
  const [visitStore] = useState(createFounderMixStore)
  const visitSeed = useSyncExternalStore(visitStore.subscribe, visitStore.getSnapshot, visitStore.getServerSnapshot)
  return <FounderDirectory key={locale} visitSeed={visitSeed} />
}

function FounderDirectory({ visitSeed }: { visitSeed: number }) {
  const { locale, direction } = useLocale()
  const ar = locale === "ar"
  const copy = foundersPageCopy[locale]
  const [search, setSearch] = useState("")
  const [settledSearch, setSettledSearch] = useState('')
  const searchPending = search.trim() !== settledSearch
  useEffect(() => { const timer = window.setTimeout(() => setSettledSearch(search.trim()), 250); return () => window.clearTimeout(timer) }, [search])
  const [details, setDetails] = useState(emptyFounderDetails)
  const [sector, setSector] = useState("")
  const [stage, setStage] = useState("")
  const [location, setLocation] = useState("")
  const linkedSlug = useLinkedFounderSlug()
  const editorial = useEditorialDirectory(locale, !linkedSlug)
  const [region, setRegion] = useState<FounderRegionFilter>("all")
  const params = new URLSearchParams({ facets: '1' })
  if (linkedSlug) params.set('slug', linkedSlug)
  else for (const [key, value] of Object.entries({ search: settledSearch, sector, stage, country: location, region: region === 'all' ? '' : region })) if (value) params.set(key, value)
  const rotates = !linkedSlug && !settledSearch
  if (rotates && visitSeed) params.set('start', founderVisitStart(visitSeed))
  const collection = usePublicCollection<ApiFounder>(`/founders?${params}`, linkedSlug ? 1 : 24, {}, Boolean(visitSeed) && !searchPending, 1, !linkedSlug)
  const live: FounderCardProfile[] = collection.items.filter(row => row.is_public === true && row.status === "active" && isDirectoryRecordVisible(row)).map(mapFounder)
  const founders = combinePublicFounders(live, editorial.data)
  const countries = directoryCountryGroups(locale)
  const Arrow = ar ? ArrowLeft : ArrowRight
  const hasFilters = Boolean(Object.values(details).some(Boolean) || linkedSlug || search || sector || stage || location || region !== 'all')
  // The API searches both languages and every public linked company. Rechecking
  // only the translated card would incorrectly remove valid server matches.
  // Guard the deep link on the client as well: older API releases may ignore
  // the new slug parameter, but must never present an unrelated founder card.
  const filtered = searchPending ? [] : linkedSlug
    ? exactLinkedFounderCards(founders, linkedSlug)
    : filterFounderDetails(combinePublicFounders(live,
        filterFounders(editorial.data, { search, sector, region }, locale)
          .filter(row => (!location || row.countryCode === location) && (!stage || row.stage === stage))
      ), details)
  const featured = hasFilters ? [] : filtered.filter(founder => founder.isFeatured)
  const options = (key: 'sector' | 'stage') => [...new Set([
    ...(key === 'sector' ? collection.meta.sectors?.map(item => item[locale]) ?? [] : collection.meta.stages ?? []),
    ...founders.map(founder => founder[key]),
    key === 'sector' ? sector : stage,
  ].filter(Boolean))].sort((a, b) => a.localeCompare(b, locale))
  function changeRegion(value: FounderRegionFilter) { setLocation(''); setRegion(value) }
  const control = "min-h-12 w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-base sm:text-sm text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
  const label = "grid min-w-0 gap-2 text-xs font-bold text-[var(--text)]"


  return <PublicLayout><div className={styles.home} dir={direction} lang={locale}>
    <PageHero
      title={copy.title}
      description={copy.description}
      actions={<><a href="#founder-directory" className={heroPrimary}>{ar ? 'تصفّح المؤسسين' : 'Browse founders'}<Arrow size={17} aria-hidden="true" /></a><Link href="/apply" className={heroSecondary}>{ar ? 'قدّم طلب العضوية' : 'Apply for membership'}</Link></>}
    />
    {editorial.failed && <button className="min-h-12 underline" onClick={editorial.retry}>{ar ? "إعادة تحميل بطاقات المؤسسين" : "Retry loading founder cards"}</button>}
    {collection.error && <div className={`${styles.container} ${styles.availability}`} role="status"><span>{ar ? 'تعذر تحميل ملفات المؤسسين.' : 'Founder profiles are temporarily unavailable.'}</span><button type="button" disabled={collection.loading} onClick={collection.retry}>{ar ? 'إعادة المحاولة' : 'Try again'}</button></div>}

    {featured.length > 0 && <section className={`${styles.container} ${styles.section}`} aria-labelledby="featured-founders-title">
      <h2 id="featured-founders-title">{copy.featuredTitle}</h2>
      <FounderShowcase founders={featured} title={copy.featuredTitle} showFilters={false} visitSeed={visitSeed} focusLinkedFounder={false} />
    </section>}

    <section id="founder-directory" className={`${styles.container} ${styles.section}`} aria-labelledby="founder-results-title" style={{ scrollMarginTop: 100 }}>
      <div className={styles.sectionHead}><div><h2 id="founder-results-title">{copy.directoryTitle}</h2></div><Link className={styles.textLink} href="/startups">{ar ? 'دليل الشركات الناشئة' : 'Startup directory'}<Arrow size={17} aria-hidden="true" /></Link></div>
      {linkedSlug && <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-950"><p role="status">{collection.loading
        ? ar ? 'جارٍ البحث عن بطاقة المؤسس…' : 'Finding the founder card…'
        : filtered.length
        ? ar ? 'ملف المؤسس' : 'Founder profile'
        : ar ? 'هذا الملف غير متاح في الدليل العام حالياً.' : 'This profile is not currently available in the public directory.'}</p><Link href="/founders#founder-directory" onClick={event => { event.preventDefault(); window.location.assign("/founders#founder-directory") }} className="inline-flex min-h-11 items-center font-bold underline">{ar ? 'عرض جميع المؤسسين' : 'Browse all founders'}</Link></div>}
      {!linkedSlug && <FounderSearchBar ar={ar} search={search} onSearch={setSearch} label={copy.searchAria} active={hasFilters}
        reset={() => { setDetails(emptyFounderDetails); setSearch(''); setSector(''); setStage(''); setLocation(''); setRegion('all') }}>
        <div className="mt-3 grid min-w-0 gap-4 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-soft)] p-4 sm:p-5">
        <div className="grid min-w-0 gap-3 sm:grid-cols-3">
          <label className={label}><span>{ar ? 'القطاع' : 'Sector'}</span><select value={sector} onChange={event => setSector(event.target.value)} className={control}><option value="">{copy.sectors[0]}</option>{options('sector').map(value => <option value={value} key={value}>{value}</option>)}</select></label>
          <label className={label}><span>{ar ? 'الدولة' : 'Country'}</span><select value={location} onChange={event => { const value = event.target.value; setLocation(value); setRegion(value ? countryRegion(value) : 'all') }} className={control}><option value="">{ar ? 'جميع الدول' : 'All countries'}</option>{countries.map(group => <optgroup label={group.label} key={group.region}>{group.countries.map(country => <option value={country.code} key={country.code}>{country.label}</option>)}</optgroup>)}</select></label>
          {options('stage').length > 0 && <label className={label}><span>{ar ? 'المرحلة' : 'Stage'}</span><select value={stage} onChange={event => setStage(event.target.value)} className={control}><option value="">{copy.stages[0]}</option>{options('stage').map(value => <option value={value} key={value}>{programStageLabel(value, locale)}</option>)}</select></label>}
        </div>
        <FounderDetailFilters founders={founders} value={details} onChange={setDetails} ar={ar} />
        </div>
      </FounderSearchBar>}
      {(searchPending || collection.loading && founders.length === 0) && <p role="status" className="py-8 text-center">{ar ? 'جارٍ تحميل الملفات العامة…' : 'Loading public profiles…'}</p>}
      <FounderShowcase key={linkedSlug} founders={filtered} title={copy.directoryTitle} showFilters={false} region={region} onRegionChange={changeRegion} visitSeed={visitSeed} allRegions loading={searchPending || editorial.loading || Boolean(editorial.failed || collection.error) || collection.loading || collection.hasMore} />
    </section>

    <section className="border-t border-[var(--border-soft)] bg-[var(--surface-soft)] px-4 py-14" aria-labelledby="founder-join-title"><div className="mx-auto max-w-3xl text-center"><p className={styles.eyebrow}>{ar ? 'مجتمع من المؤسسين إلى المؤسسين' : 'A FOUNDER-TO-FOUNDER COMMUNITY'}</p><h2 id="founder-join-title">{copy.ctaTitle}</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--text-muted)]">{copy.ctaBody}</p><div className={`${styles.actions} justify-center`}><Link className={styles.primary} href="/apply">{copy.apply}</Link><Link className={styles.secondary} href="/contact">{copy.contact}</Link></div></div></section>
  </div></PublicLayout>
}
