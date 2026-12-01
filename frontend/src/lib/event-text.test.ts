import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { mapEvent, type ApiEvent } from "./content-api"
import { eventText, eventTranslations } from "./event-text"

const api: ApiEvent = {
  id: 7, title: "EO Riyadh WOW Event", slug: "eo-riyadh-wow-2026", description: "Golf and dinner.",
  starts_at: "2026-12-11T12:00:00+00:00", location: "Riyadh Golf Club, Riyadh", is_public: true,
  translations: { ar: { description: "قولف وعشاء.", location: "نادي الرياض للقولف، الرياض", title: "  " } },
}

test("Arabic pages show the Arabic description and venue; each missing field falls back to English", () => {
  const event = mapEvent(api)
  assert.deepEqual(eventText(event, "ar"), { title: "EO Riyadh WOW Event", description: "قولف وعشاء.", location: "نادي الرياض للقولف، الرياض" })
  assert.deepEqual(eventText(event, "en"), { title: "EO Riyadh WOW Event", description: "Golf and dinner.", location: "Riyadh Golf Club, Riyadh" })
})

test("an event without Arabic text, or with the API's empty [] value, shows the English text", () => {
  for (const translations of [undefined, null, [], {}, { ar: [] }, { ar: { title: 3 } }]) {
    const event = mapEvent({ ...api, translations })
    assert.equal(event.translations, undefined)
    assert.equal(eventText(event, "ar").description, "Golf and dinner.")
  }
  assert.deepEqual(eventTranslations({ ar: { title: " عشاء ", extra: "x" } }), { ar: { title: "عشاء" } })
})

test("event cards, the events search and the detail page use the visitor's language", () => {
  const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8")
  const card = source("../components/sections/EventCard.tsx")
  assert.match(card, /eventText\(event, locale\)/)
  assert.doesNotMatch(card, /\{event\.(title|description|location)\}/)
  assert.match(source("../app/events/page.tsx"), /event\.translations\?\.ar/)
  const detail = source("../app/events/[slug]/EventDetailView.tsx")
  assert.match(detail, /eventTranslations\(event\.translations\)/)
  assert.doesNotMatch(detail, /\{event\.title\}/)
})

test("server-rendered event details keep the Arabic text, and the member events card uses it", async () => {
  const { readPublicDetail } = await import("./public-detail")
  const response = { data: { ...api, visibility: "public", status_flow: "published" } }
  const request = (async () => new Response(JSON.stringify(response), { status: 200 })) as typeof fetch
  const { item } = await readPublicDetail("events", "eo-riyadh-wow-2026", "https://api.example", request)
  assert.deepEqual(item?.translations, { ar: { description: "قولف وعشاء.", location: "نادي الرياض للقولف، الرياض" } })
  assert.equal(item?.title, "EO Riyadh WOW Event", "metadata keeps the stored title")
  const dashboard = readFileSync(new URL("../app/dashboard/events/page.tsx", import.meta.url), "utf8")
  assert.match(dashboard, /eventText\(event, locale\)/)
  assert.doesNotMatch(dashboard, /\{event\.(title|description|location)\}/)
})
