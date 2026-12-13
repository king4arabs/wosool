import type { CalendarKind } from "../data/founder-calendar"
import { cityArtwork, eventDestinationArtwork } from "../data/event-destinations"
import type { CalendarEntry } from "./founder-calendar"
import type { Event } from "../types"
import { publicWebsite } from "./community-display"

const tones = {
  learning: "blue", published: "blue",
  visit: "green", holiday: "green",
  peer: "pink", ecosystem: "pink",
  milestone: "orange",
  online: "yellow", international: "yellow", break: "yellow",
} as const satisfies Record<CalendarKind, string>

export function eventTone(kind: CalendarKind) {
  return tones[kind]
}

export type ArtworkSubject = { entry: CalendarEntry; event?: never } | { event: Event; entry?: never }
type Artwork = { src: string; mode: "photo" | "logo" | "brand" }

function coverSource(value?: string) {
  const src = value?.trim()
  if (src?.startsWith("/") && !src.startsWith("//") && !src.includes("\\")) return src
  return publicWebsite(src)
}

function cityPhoto(location?: string) {
  if (!location) return undefined
  // Match complete city names inside bilingual venue addresses.
  const words = " " + location.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " "
  return Object.entries(cityArtwork).find(([name]) => words.includes(" " + name + " "))?.[1]
}

export function eventArtworkSources({ entry, event: standalone }: ArtworkSubject) {
  const event = standalone ?? entry?.event
  const kind = entry?.kind ?? (event?.isVirtual ? "online" : "published")
  const id = event?.slug ?? entry?.id.replace(/^ecosystem-/, "") ?? ""
  const sources: Artwork[] = []
  const cover = coverSource(event?.imageUrl)
  if (id === "eo-riyadh-wow-2026") sources.push({ src: "/events/wow-2026/hero-visitor-center.webp", mode: "photo" })
  if (cover) sources.push({ src: cover, mode: "photo" })
  const curated = Object.prototype.hasOwnProperty.call(eventDestinationArtwork, id) ? eventDestinationArtwork[id] : undefined
  if (curated) sources.push(curated)
  const city = !event?.isVirtual && (cityPhoto(event?.city) ?? cityPhoto(event?.location) ?? cityPhoto(entry?.location?.en) ?? cityPhoto(entry?.location?.ar))
  if (city) sources.push({ src: city, mode: "photo" })
  if (entry && ["learning", "visit", "peer", "online", "milestone"].includes(entry.kind)) {
    sources.push({ src: "/events/artwork/eo-riyadh.webp", mode: "brand" })
  } else if (event && !/partner|sponsor|ecosystem/i.test(event.type)) {
    sources.push({ src: "/wosool-logo-white.svg", mode: "brand" })
  }
  return { kind, sources }
}
