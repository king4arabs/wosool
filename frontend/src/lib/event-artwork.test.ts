import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { resolve } from "node:path"
import test from "node:test"
import { cityArtwork, eventDestinationArtwork } from "../data/event-destinations"
import { ecosystemCalendarEntries } from "./founder-calendar"
import type { Event } from "../types"
import { eventArtworkSources } from "./event-artwork"

const event: Event = {
  id: "1", slug: "eo-riyadh-wow-2026", title: "EO Riyadh at a Glance", description: "",
  date: "2026-12-18T16:00:00+03:00", location: "المشتل، الرياض", type: "Partner Event",
  isVirtual: false, isPublic: true, tags: [], imageUrl: "/uploads/cover.jpg",
}

test("EO Riyadh venue photo takes precedence over the uploaded cover and city photo", () => {
  assert.deepEqual(eventArtworkSources({ event }).sources.map(art => art.src), [
    "/events/wow-2026/hero-visitor-center.webp", "/uploads/cover.jpg", cityArtwork["الرياض"],
  ])
})

test("virtual and unlocated third-party events do not acquire an inferred city or host logo", () => {
  for (const record of [
    { ...event, slug: "online", isVirtual: true },
    { ...event, slug: "constructor", location: "Undisclosed location" },
  ]) {
    assert.deepEqual(eventArtworkSources({ event: { ...record, imageUrl: "//invalid.example/cover.png" } }).sources, [])
  }
})

test("each curated event or city cover resolves to a shipped file", () => {
  const paths = [...Object.values(cityArtwork), ...Object.values(eventDestinationArtwork).map(art => art.src)]
  for (const path of new Set(paths)) {
    assert(path.startsWith("/") && existsSync(resolve("public", "." + path)), path)
  }
})

test("each catalog conference has event artwork or a photo of its listed city in either language", () => {
  for (const entry of ecosystemCalendarEntries()) {
    for (const locale of ["en", "ar"] as const) {
      const name = entry.location?.[locale] ?? ""
      const localizedEntry = { ...entry, location: { ar: name, en: name } }
      const [cover] = eventArtworkSources({ entry: localizedEntry }).sources
      assert(cover && ["logo", "photo"].includes(cover.mode), `${entry.id}: ${name}`)
    }
  }
})
