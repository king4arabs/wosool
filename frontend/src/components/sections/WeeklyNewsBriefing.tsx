"use client"

import { useState } from "react"
import Image from "next/image"
import { CalendarDays, ExternalLink } from "lucide-react"
import weeklyNewsEditions from "@/data/weekly-news-editions.json"
import { dateLocale } from "@/lib/date-locale"
import { localizeNewsSource } from "@/lib/news-source"
import { NewsGrid } from "./NewsGrid"
import styles from "./WeeklyNewsBriefing.module.css"

const sourceArtwork: Record<string, string> = {
  KAUST: "/partners/kaust.svg",
  "Ziina / PR Newswire": "/company-logos/ziina.png",
}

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
    <section id="weekly-briefing" aria-labelledby="weekly-briefing-title" className={styles.briefing}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="weekly-briefing-title">{arabic ? "موجز وصول الأسبوعي" : "Wosool weekly briefing"}</h2>
          {weeklyNewsEditions.length === 1 ? (
            <time dateTime={edition.publishedOn} className={styles.date}>
              <CalendarDays size={16} aria-hidden="true" />{formatDate(edition.publishedOn)}
            </time>
          ) : (
            <label className={styles.editionPicker}>
              {arabic ? "اختر العدد" : "Choose an edition"}
              <select value={edition.publishedOn} onChange={(event) => setSelectedDate(event.target.value)}>
                {weeklyNewsEditions.map((item) => <option key={item.publishedOn} value={item.publishedOn}>{formatDate(item.publishedOn)}</option>)}
              </select>
            </label>
          )}
        </header>
        <NewsGrid>
          {edition.stories.map((story) => (
            <article key={story.sourceUrl} className={styles.story}>
              <h3>{story.title[language]}</h3>
              <div className={styles.body}>
                <p className={styles.update}>{story.update[language]}</p>
                <div className={styles.insight}>
                  <h4>{arabic ? "ما يعنيه للمؤسسين" : "What it means for founders"}</h4>
                  <p>{story.insight[language]}</p>
                </div>
                <a href={story.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.source}>
                  {sourceArtwork[story.sourceName] && <Image src={sourceArtwork[story.sourceName]} alt="" width={35} height={26} unoptimized className={styles.sourceMark} />}
                  <span>{arabic ? "المصدر" : "Source"} · <bdi>{localizeNewsSource(story.sourceName, arabic ? "ar" : "en")}</bdi></span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </NewsGrid>
      </div>
    </section>
  )
}
