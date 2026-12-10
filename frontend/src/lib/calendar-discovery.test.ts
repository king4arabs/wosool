import assert from "node:assert/strict"
import test from "node:test"
import { calendarAgendaEntries, nextCalendarEntry } from "./calendar-discovery"
import type { CalendarEntry } from "./founder-calendar"

const entry = (id: string, date: string, endDate?: string): CalendarEntry => ({ id, date, endDate, kind: "ecosystem", status: "published", title: { ar: id, en: id }, description: { ar: "", en: "" } })
const entries = [entry("future", "2026-11-02"), entry("past", "2026-10-05"), entry("ongoing", "2026-10-28", "2026-11-01"), entry("today", "2026-10-29")]

test("current agenda keeps ongoing and today's events while hiding elapsed dates", () => {
  assert.deepEqual(calendarAgendaEntries(entries, "2026-10", "2026-10-29").map((item) => item.id), ["ongoing", "today"])
  assert.deepEqual(calendarAgendaEntries(entries, "2026-10", "2026-10-29", true).map((item) => item.id), ["past", "ongoing", "today"])
})
test("historical and future months remain browsable, including crossing events", () => {
  assert.equal(calendarAgendaEntries(entries, "2026-10", "2026-11-10").length, 3)
  assert.deepEqual(calendarAgendaEntries(entries, "2026-11", "2026-10-29").map((item) => item.id), ["ongoing", "future"])
  assert.equal(calendarAgendaEntries(entries, "2026-12", "2026-10-29").length, 0)
})
test("next matching date respects the supplied filter and does not mutate its input", () => {
  const filtered = entries.filter((item) => item.id === "future")
  assert.equal(nextCalendarEntry(filtered, "2026-10-29")?.id, "future")
  assert.equal(nextCalendarEntry(entries, "2026-10-29")?.id, "ongoing")
  assert.equal(nextCalendarEntry(entries, "2026-11-03"), undefined)
  assert.equal(entries[0].id, "future")
})

test("Saudi events lead each agenda day, then GCC, MENA and the world", () => {
  const regional = (id: string, region: "riyadh" | "saudi" | "gcc" | "mena" | "global", date: string, endDate?: string): CalendarEntry => ({ ...entry(id, date, endDate), ecosystem: { region, access: "registration", focus: "tech", organizer: id } })
  const session: CalendarEntry = { ...entry("session", "2026-12-09"), kind: "learning", status: "planned" }
  const mixed = [
    regional("world", "global", "2026-12-08"), regional("gulf-ongoing", "gcc", "2026-12-07", "2026-12-11"), regional("mena", "mena", "2026-12-08"),
    regional("jeddah", "saudi", "2026-12-08"), regional("riyadh", "riyadh", "2026-12-08", "2026-12-09"), regional("gulf-next", "gcc", "2026-12-09"), session, regional("riyadh-later", "riyadh", "2026-12-10"),
  ]
  assert.deepEqual(calendarAgendaEntries(mixed, "2026-12", "2026-12-08").map((item) => item.id), ["riyadh", "jeddah", "gulf-ongoing", "mena", "world", "session", "gulf-next", "riyadh-later"])
  assert.equal(nextCalendarEntry(mixed, "2026-12-08")?.id, "riyadh")
  assert.equal(nextCalendarEntry(mixed.filter((item) => item.ecosystem?.region === "gcc"), "2026-12-08")?.id, "gulf-ongoing")
  assert.deepEqual(calendarAgendaEntries(mixed, "2026-12", "2026-12-08", true).slice(0, 2).map((item) => item.id), ["gulf-ongoing", "riyadh"], "the whole-month view stays chronological by start date")
  assert.equal(mixed[0].id, "world")
})
