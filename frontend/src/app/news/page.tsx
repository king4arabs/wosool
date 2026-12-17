"use client"

import { Suspense, useCallback, useDeferredValue, useMemo, useState, useSyncExternalStore } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { BookOpen, Newspaper, Search } from "lucide-react"
import { PublicLayout } from "@/components/layout/PublicLayout"
import { CollectionStatus } from "@/components/sections/CollectionStatus"
import { NewsCard } from "@/components/sections/NewsCard"
import { NewsGrid } from "@/components/sections/NewsGrid"
import { WeeklyNewsBriefing } from "@/components/sections/WeeklyNewsBriefing"
import styles from "./Newsroom.module.css"
import { usePublicCollection } from "@/lib/use-public-collection"
import { mapNewsItem, type ApiNewsItem } from "@/lib/content-api"
import { matchingInsights } from "@/lib/news-insights"
import { mergeNews, curatedNews } from "@/lib/news-feed"
import { createNewsVisitStore, newsVisitPageOrder } from "@/lib/news-discovery"
import { localizeNewsSource } from "@/lib/news-source"
import { getLocalizedNewsContent } from "@/lib/news-content"
import { useLocale } from "@/lib/locale"

const PAGE_SIZE = 12

type SearchParamsLike = Pick<URLSearchParams, "get" | "toString">

/** Search stays shareable; discovery order belongs to this page visit. */
function Newsroom({ params }: { params: SearchParamsLike }) {
  const { locale, direction } = useLocale()
  const ar = locale === "ar"
  const router = useRouter()
  const pathname = usePathname()
  const query = params.get("q") ?? ""
  const serverQuery = useDeferredValue(query.trim())
  const collection = usePublicCollection<ApiNewsItem>("/news", PAGE_SIZE, { search: serverQuery || undefined })

  const [visitStore] = useState(createNewsVisitStore)
  const visitSeed = useSyncExternalStore(visitStore.subscribe, visitStore.getSnapshot, visitStore.getServerSnapshot)

  const setParams = useCallback((changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString())
    // Old bookmarks must not silently hide regions or topics after the controls are removed.
    for (const key of ["region", "topic", "sort", "show"]) next.delete(key)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    const search = next.toString()
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false })
  }, [params, pathname, router])

  const items = useMemo(() => mergeNews(collection.items.map(mapNewsItem), collection.snapshotAllowed ? curatedNews : []), [collection.items, collection.snapshotAllowed])
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase()
    const rows = items.filter(item => {
      if (!needle) return true
      const localized = getLocalizedNewsContent(item, locale)
      return [localized.title, localized.excerpt, item.title, item.excerpt, item.translations?.ar.title, item.translations?.ar.excerpt, item.sourceName, localizeNewsSource(item.sourceName, "ar"), ...(item.companies ?? []), ...(item.tags ?? [])]
        .join(" ").toLocaleLowerCase().includes(needle)
    })
    return newsVisitPageOrder(rows, visitSeed, PAGE_SIZE)
  }, [items, query, locale, visitSeed])

  const insights = matchingInsights(query, ar)
  const showLead = !query.trim()

  return <div dir={direction} lang={locale} className="min-h-screen bg-[var(--page-bg)]">
    <header className={styles.masthead}>
      <div aria-hidden="true" className={styles.skyline} />
      <div className={styles.mastheadInner}>
        <p className={styles.eyebrow}>{ar ? "غرفة أخبار وصول" : "The Wosool newsroom"}</p>
        <h1>{ar ? "أخبار ورؤى" : "News & Insights"}</h1>
        <p className="mb-5 max-w-md min-[45rem]:w-1/2 text-lg leading-8 text-white">{ar ? "قصص المؤسسين وأخبار الشركات ورؤى في ريادة الأعمال، من أول عميل إلى التوسع في أسواق جديدة." : "Founder stories, company news and insights on entrepreneurship, from the first customer to expansion into new markets."}</p>
        <nav className={styles.heroLinks} aria-label={ar ? "أقسام الأخبار" : "Newsroom sections"}>
          {!query.trim() && <a href="#weekly-briefing"><BookOpen size={17} aria-hidden="true" />{ar ? "الموجز الأسبوعي" : "Weekly briefing"}</a>}
          <a href="#latest-news"><Newspaper size={17} aria-hidden="true" />{ar ? "آخر الأخبار" : "Latest news"}</a>
        </nav>
      </div>
    </header>

    {!query.trim() && <WeeklyNewsBriefing arabic={ar} />}

    <section id="latest-news" className={styles.feed} aria-labelledby="stories-title" data-visit-ready={Boolean(visitSeed)}>
      <header className={styles.feedHeader}>
        <h2 id="stories-title">{ar ? "اكتشف آخر الأخبار" : "Explore the latest"}</h2>
        <label className={styles.searchLabel}>{ar ? "ابحث عن مؤسس أو شركة أو موضوع" : "Search founders, companies or topics"}
          <span className={styles.searchField}><Search size={19} aria-hidden="true" />
            <input type="search" value={query} onChange={event => setParams({ q: event.target.value || null })} placeholder={ar ? "تابي، التوظيف، ريادة الأعمال…" : "Tabby, hiring, entrepreneurship…"} />
          </span>
        </label>
      </header>

      {insights.length > 0 && <section aria-labelledby="insights-title" className="mb-8">
        <h3 id="insights-title" className="mb-3 text-xl font-bold text-[var(--text-strong)]">{ar ? "رؤى عملية" : "Practical insights"}</h3>
        <div className="grid items-start gap-4 md:grid-cols-3">
          {insights.map(([topic, title, body]) => <details key={title} className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-5">
            <summary className="cursor-pointer font-bold text-[var(--link)]">{topic}
              <span className="mt-2 block text-lg leading-7 text-[var(--text-strong)]">{title}</span>
            </summary>
            <p className="mt-3 leading-7 text-[var(--text)]">{body}</p>
          </details>)}
        </div>
      </section>}

      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {collection.loading ? "" : filtered.length || insights.length ? (ar ? "تتوفر نتائج مطابقة للبحث." : "Matching results are available.") : (ar ? "لا توجد أخبار مطابقة. جرّب بحثًا آخر." : "No matching stories. Try a different search.")}
      </p>
      {query && <div className="mb-6 mt-6 flex justify-end">
        <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="min-h-11 text-sm font-bold text-[var(--link)]">{ar ? "مسح البحث" : "Clear search"}</button>
      </div>}

      {collection.error && <div role="status" className="mb-6 rounded-xl border border-[var(--border-soft)] bg-[var(--surface)] p-4 text-sm text-[var(--text-muted)]"><p>{collection.snapshotAllowed ? ar ? "تعذر تحديث الأخبار الآن. يمكنك متابعة قراءة الأخبار المتاحة." : "News could not be refreshed. You can still read the available stories." : ar ? "تعذر تحميل الأخبار. يرجى إعادة المحاولة." : "News could not be loaded. Please try again."}</p><button onClick={collection.retry} className="mt-2 min-h-11 font-bold text-[var(--link)]">{ar ? "إعادة المحاولة" : "Try again"}</button></div>}

      <NewsGrid>
        {filtered.map((item, index) => <NewsCard key={item.sourceUrl || item.slug} item={item} variant={showLead && index === 0 ? "lead" : "default"} />)}
      </NewsGrid>
      {!collection.loading && !collection.error && !filtered.length && !insights.length && <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-10 text-center"><p>{ar ? "لا توجد أخبار مطابقة. جرّب بحثاً آخر." : "No matching stories. Try a different search."}</p><button onClick={() => router.replace(pathname, { scroll: false })} className="mt-4 min-h-11 font-bold text-[var(--link)]">{ar ? "مسح البحث" : "Clear search"}</button></div>}
      {!collection.error && <CollectionStatus {...collection} empty={false} />}
    </section>
  </div>
}

function NewsroomFromUrl() {
  return <Newsroom params={useSearchParams()} />
}

// Search params are unknown while prerendering, so the fallback is the unfiltered newsroom:
// the heading and search are in the initial HTML instead of an empty block.
const NO_FILTERS = new URLSearchParams()

export default function NewsPage() {
  return <PublicLayout><Suspense fallback={<Newsroom params={NO_FILTERS} />}><NewsroomFromUrl /></Suspense></PublicLayout>
}
