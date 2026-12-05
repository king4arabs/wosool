"use client"

import Link from "next/link"
import type { Event } from "@/types"
import { Clock, MapPin, Video, ArrowLeft, ArrowRight } from "lucide-react"
import { EventArtwork } from "@/components/events/EventArtwork"
import { useLocale } from "@/lib/locale"
import { canRegisterForEvent, isPastEvent } from "@/lib/event-time"
import { dateLocale } from "@/lib/date-locale"
import { eventText } from "@/lib/event-text"

interface EventCardProps {
  event: Event
  now: number
}

function formatEventDate(dateStr: string, intlLocale: string) {
  const date = new Date(dateStr)
  return {
    day:   date.toLocaleDateString(intlLocale, { day: "2-digit", timeZone: "Asia/Riyadh", calendar: "gregory" }),
    month: date.toLocaleDateString(intlLocale, { month: "short", timeZone: "Asia/Riyadh", calendar: "gregory" }).toUpperCase(),
    time:  date.toLocaleTimeString(intlLocale, { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Riyadh", timeZoneName: "short" }),
    year: date.toLocaleDateString(intlLocale, { year: "numeric", timeZone: "Asia/Riyadh", calendar: "gregory" }),
    full:  date.toLocaleDateString(intlLocale, { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Riyadh", calendar: "gregory" }),
  }
}

export function EventCard({ event, now }: EventCardProps) {
  const { locale, direction } = useLocale()
  const intlLocale = dateLocale(locale === "ar", "en-US")
  const d = formatEventDate(event.date, intlLocale)
  const text = eventText(event, locale)
  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const copy = {
    ar: { virtual: "عن بُعد", inPerson: "حضوري", membersOnly: "أعضاء فقط",
          past: "فعالية سابقة", rsvp: "سجّل حضورك", details: "عرض التفاصيل" },
    en: { virtual: "Virtual", inPerson: "In-person", membersOnly: "Members only",
          past: "Past event", rsvp: "RSVP", details: "View details" },
    fr: { virtual: "En ligne", inPerson: "Présentiel", membersOnly: "Membres seulement",
          past: "Événement passé", rsvp: "RSVP", details: "Voir les détails" },
  }[locale]

  const isPast = isPastEvent(event, now)
  const isOpen = canRegisterForEvent(event, now) && !!event.registrationUrl && /^https?:\/\//.test(event.registrationUrl)

  const href = `/events/${encodeURIComponent(event.slug)}`
  const FormatIcon = event.isVirtual ? Video : MapPin

  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative isolate">
        <EventArtwork event={event} />
        <time dateTime={event.date} className="absolute start-4 top-4 z-10 flex min-w-14 flex-col overflow-hidden rounded-lg bg-white text-center text-(--brand-navy) shadow-md">
          <span className="sr-only">{d.full}</span>
          <span aria-hidden="true" className="bg-(--brand-blue) px-2 py-1 text-xs font-bold uppercase leading-4 text-white">{d.month}</span>
          <span aria-hidden="true" className="px-2 py-1.5 text-2xl font-extrabold leading-none tabular-nums">{d.day}</span>
        </time>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${event.isVirtual ? "bg-(--warning-bg) text-(--brand-dark-yellow)" : "bg-(--success-bg) text-(--brand-dark-green)"}`}>
            <FormatIcon size={14} aria-hidden="true" />{event.isVirtual ? copy.virtual : copy.inPerson}
          </span>
          {isPast && <span className="text-slate-600">{copy.past}</span>}
          {!event.isPublic && <span className="rounded-full bg-(--brand-blue-soft) px-3 py-1 text-(--brand-dark-blue)">{copy.membersOnly}</span>}
        </div>
        <h3 className="break-words text-xl font-extrabold leading-snug text-(--brand-navy)">
          <Link href={href} className="rounded-sm hover:text-(--link) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"><bdi>{text.title}</bdi></Link>
        </h3>
        {text.description && <p className="line-clamp-3 text-sm leading-7 text-slate-600"><bdi>{text.description}</bdi></p>}
        <div className="mt-auto space-y-1.5 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-700">
          <p className="flex items-start gap-2"><Clock size={16} className="mt-1 shrink-0 text-(--link)" aria-hidden="true" /><span>{d.year} · {d.time}</span></p>
          {text.location && <p className="flex items-start gap-2"><FormatIcon size={16} className="mt-1 shrink-0 text-(--link)" aria-hidden="true" /><bdi className="min-w-0 break-words">{text.location}</bdi></p>}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-5 pb-5">
        <Link href={href} className="flex min-h-12 flex-1 items-center justify-between gap-3 rounded-xl bg-(--brand-blue-soft) px-4 py-3 text-sm font-bold text-(--brand-dark-blue) hover:bg-(--brand-blue) hover:text-white">
          {copy.details}<span className="sr-only">: {text.title}</span><ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
        {isOpen && <a href={event.registrationUrl!} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-(--action-bg) px-4 py-3 text-sm font-bold text-white hover:bg-(--action-hover)">{copy.rsvp}<span className="sr-only">: {text.title}</span></a>}
      </div>
    </article>
  )
}
