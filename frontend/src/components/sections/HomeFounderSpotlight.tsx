"use client"

import { useState, useSyncExternalStore } from "react"
import { usePublicCollection } from "@/lib/use-public-collection"
import { mapFounder, type ApiFounder } from "@/lib/content-api"
import { isDirectoryRecordVisible } from "@/lib/directory-geography"
import { createFounderMixStore, founderVisitStart } from "@/lib/founder-discovery"
import { exactLinkedFounderCards } from "@/lib/founder-card-links"
import { useLocale } from "@/lib/locale"
import { useLinkedFounderSlug } from "@/lib/use-linked-founder-slug"
import { FounderShowcase } from "./CommunityShowcase"

export function HomeFounderSpotlight() {
  const { locale } = useLocale()
  const ar = locale === "ar"
  const linkedSlug = useLinkedFounderSlug()
  const [store] = useState(createFounderMixStore)
  const seed = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot)
  const params = new URLSearchParams([[linkedSlug ? "slug" : "start", linkedSlug || founderVisitStart(seed)]])
  const collection = usePublicCollection<ApiFounder>(`/founders?${params}`, linkedSlug ? 1 : 24, {}, Boolean(seed), 1, !linkedSlug)
  const published = collection.items.filter(row => row.is_public === true && row.status === "active" && isDirectoryRecordVisible(row))
  const rows = linkedSlug ? exactLinkedFounderCards(published, linkedSlug) : published
  return <div id="founder-spotlight">
    {collection.loading && !rows.length && <p role="status">{ar ? "جارٍ تحميل المؤسسين…" : "Loading founders…"}</p>}
    {collection.error && <div role="status">{ar ? "تعذر تحميل المؤسسين." : "Founders are temporarily unavailable."} <button type="button" className="min-h-11 px-2 underline" onClick={collection.retry}>{ar ? "إعادة المحاولة" : "Try again"}</button></div>}
    {!collection.loading && !collection.error && !rows.length && <p role="status">{linkedSlug
      ? ar ? "هذا الملف غير متاح للعامة." : "This profile is not publicly available."
      : ar ? "لا توجد ملفات عامة حالياً." : "No public profiles yet."}</p>}
    <div hidden={!rows.length}><FounderShowcase founders={rows.map(mapFounder)} loading={collection.loading || collection.hasMore || Boolean(collection.error)} randomize /></div>
  </div>
}
