"use client"

import { FounderSearchBar } from "@/components/sections/FounderSearchBar"
import { FounderDetailFilters } from "@/components/sections/FounderDetailFilters"
import { emptyFounderDetails, filterFounderDetails } from "@/lib/founder-filters"
import { memo, useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, LayoutGrid, Pause, Play, Shuffle } from "lucide-react"
import { PartnerCarousel } from "@/components/eoa/PartnerCarousel"
import { homePartnerLogos } from "@/lib/partner-logos"
import { useLocale } from "@/lib/locale"
import { founderRailLabels, renderRailCard } from "@/lib/founder-window"
import { FounderCard, type FounderCardProfile } from "./FounderCard"
import { filterFounders, regionOptions, sectorOptions, type FounderRegionFilter } from "@/lib/founder-filters"
import { createFounderMixStore, founderVisitOrder } from "@/lib/founder-discovery"
import { useLinkedFounderSlug } from "@/lib/use-linked-founder-slug"
import type { Partner } from "@/types"
import styles from "./community.module.css"
import { isDirectoryRecordVisible } from '@/lib/directory-geography'

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)')
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
function motionSnapshot() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches }

const RailCard = memo(FounderCard)

function FounderRow({ founders, suspended, onShuffle, title }: { founders: FounderCardProfile[]; suspended: boolean; onShuffle?: () => void; title?: string }) {
  const { locale, direction } = useLocale()
  const ar = locale === 'ar'
  const labels = founderRailLabels(ar, title)
  const id = useId()
  const rail = useRef<HTMLDivElement>(null)
  const reducedMotion = useSyncExternalStore(subscribeMotion, motionSnapshot, () => true)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [overflow, setOverflow] = useState(false)
  const [inView, setInView] = useState(false)
  const collectionKey = useMemo(() => JSON.stringify(founders.map(founder => founder.id)), [founders])
  const [start, setStart] = useState(0)
  const windowed = founders.length > 72

  useEffect(() => {
    const element = rail.current
    if (!element) return
    // Use a positive LTR offset and reversed visual order in both languages.
    // Reducing this offset moves the visible cards physically to the right.
    element.scrollLeft = element.scrollWidth - element.clientWidth
    // Keep one lightweight snap target per founder. Only mount nearby cards.
    let step = 0
    const updateWindow = () => {
      if (!windowed || !step) return
      const offset = element.scrollWidth - element.clientWidth - element.scrollLeft
      setStart(Math.max(0, Math.min(founders.length - 1, Math.floor(offset / step))))
    }
    const measure = () => {
      const track = element.firstElementChild
      const width = track?.firstElementChild?.getBoundingClientRect().width
      if (track && width) step = width + (parseFloat(getComputedStyle(track).columnGap) || 0)
      setOverflow(element.scrollWidth > element.clientWidth + 2)
      updateWindow()
    }
    element.addEventListener('scroll', updateWindow, { passive: true })
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(element)
    const visibility = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .1 })
    visibility.observe(element)
    return () => { resize.disconnect(); visibility.disconnect(); element.removeEventListener('scroll', updateWindow) }
  }, [collectionKey, founders.length, windowed])

  const move = useCallback((towards: 'left' | 'right') => {
    const element = rail.current
    if (!element) return
    const maximum = Math.max(0, element.scrollWidth - element.clientWidth)
    const track = element.firstElementChild
    const gap = track ? Number.parseFloat(getComputedStyle(track).columnGap) || 20 : 20
    const step = (track?.firstElementChild?.getBoundingClientRect().width || 320) + gap
    // Snap alignment can settle 3px short of the end because of viewport padding.
    const wrap = towards === 'right' ? element.scrollLeft <= 4 : element.scrollLeft >= maximum - 4
    const target = wrap ? towards === 'right' ? maximum : 0 : element.scrollLeft + (towards === 'right' ? -step : step)
    element.scrollTo({ left: Math.max(0, Math.min(maximum, target)), behavior: reducedMotion || wrap ? 'instant' : 'smooth' })
  }, [reducedMotion])

  useEffect(() => {
    if (!overflow || !inView || paused || hovered || focused || suspended || reducedMotion) return
    const timer = window.setInterval(() => { if (!document.hidden) move('right') }, 3000)
    return () => window.clearInterval(timer)
  }, [overflow, inView, paused, hovered, focused, suspended, reducedMotion, move])

  function manualMove(towards: 'left' | 'right') { setPaused(true); move(towards) }
  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    setPaused(true)
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') move(event.key === 'ArrowRight' ? 'right' : 'left')
    else if (rail.current) rail.current.scrollTo({ left: event.key === 'Home' ? rail.current.scrollWidth : 0, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return <div className={styles.founderRow}>
    <div className={styles.founderRowHead}>
      <span>{ar ? 'تعرّف على المؤسسين' : 'Meet the founders'}</span>
      <div role="group" className={styles.controls} dir="ltr" aria-label={labels.controls}>
        {onShuffle && <button type="button" onClick={onShuffle} aria-label={ar ? 'اعرض مجموعة أخرى من المؤسسين' : 'Show another founder mix'} title={ar ? 'اعرض مجموعة أخرى' : 'Show another mix'}><Shuffle size={18} aria-hidden="true" /></button>}
        <button type="button" aria-controls={id} aria-label={ar ? 'تحريك بطاقات المؤسسين إلى اليسار' : 'Move founder cards left'} disabled={!overflow} onClick={() => manualMove('left')}><ArrowLeft size={19} aria-hidden="true" /></button>
        {!reducedMotion && <button type="button" aria-controls={id} aria-label={paused ? ar ? 'تشغيل حركة بطاقات المؤسسين' : 'Resume founder movement' : ar ? 'إيقاف حركة بطاقات المؤسسين' : 'Pause founder movement'} disabled={!overflow || suspended} onClick={() => setPaused(value => !value)}>{paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}</button>}
        <button type="button" aria-controls={id} aria-label={ar ? 'تحريك بطاقات المؤسسين إلى اليمين' : 'Move founder cards right'} disabled={!overflow} onClick={() => manualMove('right')}><ArrowRight size={19} aria-hidden="true" /></button>
      </div>
    </div>
    <div id={id} ref={rail} className={styles.founderRail} dir="ltr" role="region" aria-roledescription={ar ? 'عارض بطاقات' : 'carousel'} tabIndex={overflow ? 0 : undefined} onKeyDown={keyboard} aria-label={labels.row} onPointerEnter={event => { if (event.pointerType !== 'touch') setHovered(true) }} onPointerLeave={() => setHovered(false)} onPointerDown={event => { if (event.pointerType === 'touch') setPaused(true) }} onWheel={() => setPaused(true)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
      <ul className={styles.founderTrack}>{founders.map((founder, index) => {
        const mounted = renderRailCard(index, founders.length, start)
        return <li key={founder.id} dir={direction} aria-hidden={!mounted || undefined} aria-posinset={index + 1} aria-setsize={founders.length}>
          {mounted && <RailCard founder={founder} />}
        </li>
      })}</ul>
    </div>
  </div>
}

export function FounderShowcase({ founders: suppliedFounders, title, showFilters = true, region: controlledRegion, onRegionChange, randomize = false, visitSeed, allRegions = false, loading = false, focusLinkedFounder = true }: {
  founders: FounderCardProfile[]
  /** Section title, used to name this rail when a page shows more than one. */
  title?: string
  allRegions?: boolean
  loading?: boolean
  focusLinkedFounder?: boolean
  showFilters?: boolean
  /** Offer a manual reshuffle in addition to the per-visit order. */
  randomize?: boolean
  /** Page-owned seed keeps carousel and grid stable through filter remounts. */
  visitSeed?: number
  /** Lets a parent keep the region selection when it remounts this showcase for its own filters. */
  region?: FounderRegionFilter
  onRegionChange?: (region: FounderRegionFilter) => void
}) {
  const { locale } = useLocale()
  const ar = locale === 'ar'
  const founders = useMemo(() => suppliedFounders.filter(isDirectoryRecordVisible), [suppliedFounders])
  const gridId = useId()
  const grid = useRef<HTMLElement>(null)
  const gridToggle = useRef<HTMLButtonElement>(null)
  const [search, setSearch] = useState('')
  const [details, setDetails] = useState(emptyFounderDetails)
  const [stage, setStage] = useState('')
  const [sector, setSector] = useState('')
  const [ownRegion, setOwnRegion] = useState<FounderRegionFilter>('all')
  const region = controlledRegion ?? ownRegion
  const [gridOverride, setGridOverride] = useState<boolean | null>(null)
  const [limit, setPageSize] = useState(0)
  const [requestedPage, setRequestedPage] = useState<number | null>(null)
  const linkedSlug = useLinkedFounderSlug()
  const focusedSlug = focusLinkedFounder ? linkedSlug : ''
  const [filterLocale, setFilterLocale] = useState(locale)
  // Sector values are translated strings; reset them without remounting the visit's mix store.
  if (filterLocale !== locale) {
    setFilterLocale(locale)
    setStage('')
    setDetails(emptyFounderDetails)
    setSector('')
    setRequestedPage(1)
  }
  const sectors = sectorOptions(founders, region, locale)
  const regions = regionOptions(founders, region, locale, allRegions)
  const stages = [...new Set(founders.map(item => item.stage || item.primaryCompany?.stage).filter(Boolean))].sort()
  const filtered = useMemo(() => {
    const matches = filterFounderDetails(filterFounders(founders, { search, sector, region }, locale), details)
    return stage ? matches.filter(item => (item.stage || item.primaryCompany?.stage) === stage) : matches
  }, [founders, locale, search, sector, region, details, stage])
  const [mixStore] = useState(createFounderMixStore)
  const mixSeed = useSyncExternalStore(mixStore.subscribe, mixStore.getSnapshot, mixStore.getServerSnapshot)
  const ordered = useMemo(() => founderVisitOrder(filtered, visitSeed ?? mixSeed), [filtered, mixSeed, visitSeed])
  const hasFilters = Boolean(search || sector || region !== 'all') || Boolean(stage) || Object.values(details).some(Boolean)
  function changeRegion(value: FounderRegionFilter) {
    setOwnRegion(value)
    onRegionChange?.(value)
    // A sector that does not exist in the new region would leave an empty list with no visible reason.
    if (sector && !sectorOptions(founders, value, locale).includes(sector)) setSector('')
    setRequestedPage(1)
  }
  function clearFilters() {
    setStage('')
    setDetails(emptyFounderDetails)
    setSearch('')
    setSector('')
    changeRegion('all')
  }
  const focusedIndex = focusedSlug ? ordered.findIndex(founder => founder.slug === focusedSlug) : -1
  // Derive the open state and default page rather than synchronously setting state
  // in effects. Manual grid/pagination controls still work after a deep link.
  const gridOpen = gridOverride ?? (focusedIndex >= 0)
  const pageSize = limit || Math.max(1, ordered.length)
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const current = Math.min(requestedPage ?? (focusedIndex >= 0 ? Math.floor(focusedIndex / pageSize) + 1 : 1), pages)
  const visible = ordered.slice((current - 1) * pageSize, current * pageSize)
  const pageNumbers = [...new Set([1, current - 1, current, current + 1, pages])].filter(value => value >= 1 && value <= pages).sort((a, b) => a - b)
  useEffect(() => {
    if (!gridOpen || focusedIndex < 0) return
    const frame = window.requestAnimationFrame(() => {
      const element = grid.current?.querySelector<HTMLLIElement>('[data-founder-focus="true"]')
      if (!element) return
      element.focus({ preventScroll: true })
      element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [gridOpen, focusedIndex, current])

  function revealGrid() {
    requestAnimationFrame(() => {
      grid.current?.focus({ preventScroll: true })
      grid.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
    })
  }
  function toggleGrid() {
    setGridOverride(!gridOpen)
    if (!gridOpen) revealGrid()
    else gridToggle.current?.focus({ preventScroll: true })
  }
  function changePage(value: number) { setRequestedPage(value); revealGrid() }

  return <div className={styles.showcase} data-visit-ready={visitSeed === undefined ? undefined : Boolean(visitSeed)}>
    {showFilters && <FounderSearchBar ar={ar} search={search} onSearch={value => { setSearch(value); setRequestedPage(1) }}
      label={ar ? 'ابحث عن مؤسس أو شركة' : 'Find a founder or company'} active={hasFilters} reset={clearFilters}>
      <div className={styles.founderFilters}>
      <label className={styles.sectorFilter}><span>{ar ? 'القطاع' : 'Sector'}</span><select value={sector} onChange={event => { setSector(event.target.value); setRequestedPage(1) }}><option value="">{ar ? 'جميع القطاعات' : 'All sectors'}</option>{sectors.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
      {stages.length > 0 && <label className={styles.sectorFilter}><span>{ar ? 'المرحلة' : 'Stage'}</span>
        <select value={stage} onChange={event => { setStage(event.target.value); setRequestedPage(1) }}>
          <option value="">{ar ? 'جميع المراحل' : 'All stages'}</option>
          {stages.map(value => <option key={value} value={value}>{value}</option>)}
        </select>
      </label>}
      <FounderDetailFilters founders={founders} value={details} onChange={next => { setDetails(next); setRequestedPage(1) }} ar={ar} />
      </div>
    </FounderSearchBar>}
    {regions.length > 1 && <>
    <div className={styles.regionFilters} role="group" aria-label={ar ? "تصفية المؤسسين حسب المنطقة" : "Filter founders by region"}>
      <button type="button" aria-pressed={region === 'all'} onClick={() => changeRegion('all')}>{ar ? 'الكل' : 'All'}</button>
      {regions.map(item => <button type="button" key={item.key} aria-pressed={region === item.key} onClick={() => changeRegion(item.key)}>{item.label}</button>)}
    </div>
    </>}
    <div className={!loading && !filtered.length ? styles.founderResults : 'sr-only'}><p role="status" aria-live="polite">{!loading && !filtered.length ? ar ? 'لا توجد ملفات مطابقة. جرّب اسمًا أو قطاعًا أو منطقة أخرى.' : 'No matching profiles. Try another name, sector or region.' : ''}</p></div>
    {!!filtered.length && <>
      <FounderRow key={`${locale}-${search}-${sector}-${region}`} founders={ordered} title={title} suspended={gridOpen} onShuffle={randomize ? mixStore.shuffle : undefined} />
      <div className={styles.gridInvitation}><button ref={gridToggle} type="button" className={styles.gridToggle} aria-expanded={gridOpen} aria-controls={gridId} onClick={toggleGrid}><LayoutGrid size={18} aria-hidden="true" />{gridOpen ? ar ? 'إخفاء شبكة المؤسسين' : 'Hide founder grid' : loading ? ar ? 'عرض الملفات المتاحة' : 'View available founders' : ar ? 'عرض جميع المؤسسين' : 'View all founders'} ({ordered.length}){gridOpen ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}</button></div>
    </>}
    <section ref={grid} id={gridId} className={styles.founderGridSection} hidden={!gridOpen || !filtered.length} tabIndex={-1} aria-labelledby={`${gridId}-title`}>
      <div className={styles.gridHead}><div><h3 id={`${gridId}-title`}>{ar ? 'جميع ملفات المؤسسين' : 'All founder profiles'}</h3><p>{ordered.length} {ar ? 'ملفًا' : 'profiles'}</p></div><button type="button" className={styles.clearFilters} onClick={toggleGrid}>{ar ? 'إغلاق الشبكة' : 'Close grid'}<ChevronUp size={16} aria-hidden="true" /></button></div>
      {gridOpen && <ul className={styles.founderGrid}>{visible.map(founder => <li key={founder.id} data-founder-focus={founder.slug === focusedSlug ? 'true' : undefined} tabIndex={founder.slug === focusedSlug ? -1 : undefined} className={founder.slug === focusedSlug ? 'rounded-xl ring-2 ring-indigo-500 ring-offset-2' : undefined}><FounderCard founder={founder} layout="grid" /></li>)}</ul>}
      <div className={styles.founderPagination}>
        <label>{ar ? 'ملفات في الصفحة' : 'Profiles per page'}<select value={limit} onChange={event => { setPageSize(Number(event.target.value)); setRequestedPage(1); revealGrid() }}><option value={0}>{ar ? "الكل" : "All"}</option>{[6, 12, 24].map(value => <option value={value} key={value}>{value}</option>)}</select></label>
        <nav aria-label={ar ? 'صفحات شبكة المؤسسين' : 'Founder grid pages'}>
          <button type="button" disabled={current === 1} onClick={() => changePage(current - 1)}>{ar ? 'السابق' : 'Previous'}</button>
          {pageNumbers.map((value, index) => <span className={styles.pageNumber} key={value}>{index > 0 && value - pageNumbers[index - 1] > 1 && <span aria-hidden="true">…</span>}<button type="button" aria-label={ar ? `الصفحة ${value}` : `Page ${value}`} aria-current={current === value ? 'page' : undefined} onClick={() => changePage(value)}>{value}</button></span>)}
          <button type="button" disabled={current === pages} onClick={() => changePage(current + 1)}>{ar ? 'التالي' : 'Next'}</button>
        </nav>
      </div>
    </section>
  </div>
}

export function CommunityPartners({ partners, loaded, loading, failed, retry }: { partners: Partner[]; loaded: boolean; loading: boolean; failed: boolean; retry: () => void }) {
  const { locale } = useLocale()
  const ar = locale === "ar"
  const approved = useMemo(() => partners.filter(partner => partner.status === "Confirmed" && partner.logoUrl).map(partner => ({
    id: partner.id, name_en: partner.name, name_ar: partner.name, website: partner.website, logo_path: partner.logoUrl,
  })), [partners])
  return <PartnerCarousel partners={homePartnerLogos(loaded ? approved : null)} ar={ar} includeEo={false} headingId="community-partners-title"
    action={<Link href="/contact?category=partnerships">{ar ? 'انضم كشريك' : 'Become a partner'}</Link>}
    emptyState={<div className={styles.partnerEmpty} role="status"><p>{loading ? ar ? 'جارٍ تحميل الشركاء…' : 'Loading partners…' : failed ? ar ? 'تعذر تحميل الشركاء الآن.' : 'Partners are temporarily unavailable.' : ar ? 'ساهم في دعم مجتمع المؤسسين. تواصل معنا لاستكشاف فرص الشراكة.' : 'Help support the founder community. Get in touch to explore a partnership.'}</p>{failed && <button type="button" onClick={retry} disabled={loading}>{ar ? 'إعادة المحاولة' : 'Try again'}</button>}</div>}
  />
}
