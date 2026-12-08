import type { CalendarEntry } from "./founder-calendar"
import { calendarPriority, shiftCalendarMonth } from "./founder-calendar"

/**
 * Chronological from `from`, with events already under way counted as starting on `from`.
 * Among entries that share that day, Saudi events come first, then GCC, MENA and the world.
 */
function saudiFirst(from: string) {
  const day = (entry: CalendarEntry) => (entry.date < from ? from : entry.date)
  return (a: CalendarEntry, b: CalendarEntry) => day(a).localeCompare(day(b))
    || calendarPriority(a) - calendarPriority(b)
    || a.date.localeCompare(b.date) || a.id.localeCompare(b.id)
}

/** Keep ongoing multi-day events and show the current month's remaining dates first. */
export function calendarAgendaEntries(entries: CalendarEntry[], month: string, today: string, includePast = false): CalendarEntry[] {
  const start = !includePast && month === today.slice(0, 7) ? today : `${month}-01`
  const nextMonth = `${shiftCalendarMonth(month, 1)}-01`
  return entries.filter((entry) => entry.date < nextMonth && (entry.endDate || entry.date) >= start).sort(saudiFirst(start))
}

/** Call with the already-filtered collection so a recovery action respects the selection. */
export function nextCalendarEntry(entries: CalendarEntry[], fromDate: string): CalendarEntry | undefined {
  return entries.filter((entry) => (entry.endDate || entry.date) >= fromDate).sort(saudiFirst(fromDate))[0]
}
