"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"
import weeklyNewsEditions from "@/data/weekly-news-editions.json"
import { dateLocale } from "@/lib/date-locale"

export function WeeklyNewsBriefing({ arabic }: { arabic: boolean }) {
  const [selectedDate, setSelectedDate] = useState("")
  const edition = weeklyNewsEditions.find((item) => item.publishedOn === selectedDate) ?? weeklyNewsEditions[0]
  if (!edition?.stories.length) return null

  const language = arabic ? "ar" : "en"
  const editionDate = new Intl.DateTimeFormat(dateLocale(arabic), {
    calendar: "gregory", timeZone: "Asia/Riyadh", day: "numeric", month: "long", year: "numeric",
  })
  const formatDate = (date: string) => editionDate.format(new Date(`${date}T00:00:00+03:00`))

  return (
    <section id="weekly-briefing" aria-labelledby="weekly-briefing-title" className="scroll-mt-28 border-b border-(--border-soft) bg-(--surface)">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h2 id="weekly-briefing-title" className="text-2xl font-extrabold leading-snug text-(--text-strong)">
            {arabic ? "موجز وصول الأسبوعي" : "Wosool weekly briefing"}
          </h2>
          {weeklyNewsEditions.length === 1 ? (
            <time dateTime={edition.publishedOn} className="text-sm font-semibold text-(--text-muted)">{formatDate(edition.publishedOn)}</time>
          ) : (
            <label className="flex flex-wrap items-center gap-2 text-sm font-semibold text-(--text)">
              {arabic ? "اختر العدد" : "Choose an edition"}
              <select value={edition.publishedOn} onChange={(event) => setSelectedDate(event.target.value)} className="min-h-11 max-w-full rounded-lg border border-(--border) bg-(--surface) px-3 text-(--text-strong)">
                {weeklyNewsEditions.map((item) => <option key={item.publishedOn} value={item.publishedOn}>{formatDate(item.publishedOn)}</option>)}
              </select>
            </label>
          )}
        </header>
        <div className="grid gap-x-6 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
          {edition.stories.map((story) => (
            <article key={story.sourceUrl} className="flex min-w-0 flex-col border-t-2 border-(--brand-blue) pt-4">
              <h3 className="text-lg font-bold leading-snug text-(--text-strong)">{story.title[language]}</h3>
              <p className="mt-2 text-sm leading-7 text-(--text)">{story.update[language]}</p>
              <div className="my-3 border-s-2 border-(--brand-green) bg-(--surface-soft) px-3 py-2.5">
                <p className="text-xs font-bold text-(--brand-dark-green)">{arabic ? "ما يعنيه للمؤسسين" : "What it means for founders"}</p>
                <p className="mt-1 text-sm leading-6 text-(--text)">{story.insight[language]}</p>
              </div>
              <a href={story.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 w-fit max-w-full items-center gap-2 rounded-sm text-sm font-semibold text-(--link) underline decoration-(--border) underline-offset-4 hover:decoration-current">
                <span>{arabic ? "المصدر" : "Source"} · <bdi>{story.sourceName}</bdi></span>
                <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
