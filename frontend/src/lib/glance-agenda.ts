// EO Riyadh at a Glance programme (19 December 2026, Riyadh time).
// Arabic times follow the event hero: Arabic-Indic digits, "عصراً" before Maghrib, "مساءً" after.
/** End of the event. The API stops accepting registrations at the same instant (WowRegistrationController::ensureOpen). */
export const glanceEndsAt = "2026-12-19T18:30:00+03:00"

export type AgendaTone = "regular" | "welcome" | "maghrib" | "formal" | "isha" | "main" | "dinner"

export type AgendaItem = {
  time: string
  timeAr: string
  en: string
  ar: string
  tone: AgendaTone
  detailEn?: string
  detailAr?: string
  /** Lists the founder panel speakers from glance-speakers.ts under this slot. */
  speakers?: boolean
}

export const glanceAgenda: AgendaItem[] = [
  { time: "2:30 PM", timeAr: "٢:٣٠ عصراً", en: "Welcome reception and Asr prayer", ar: "الاستقبال والترحيب وصلاة العصر", tone: "welcome" },
  {
    time: "3:00 PM", timeAr: "٣:٠٠ عصراً", tone: "formal", speakers: true,
    en: "Opening remarks, an introduction to EO Riyadh and EO Accelerator, and an inspiring founder panel discussion",
    ar: "الكلمة الافتتاحية والتعريف بـ EO الرياض ومسرّعة EO وجلسة حوارية ملهمة مع المؤسسين",
    detailEn: "Special guests share entrepreneurial journeys, experiences, and lessons learned.",
    detailAr: "ضيوف مميزون يشاركون رحلاتهم الريادية وتجاربهم والدروس المستفادة.",
  },
  { time: "5:00 PM", timeAr: "٥:٠٠ مساءً", en: "Maghrib prayer", ar: "صلاة المغرب", tone: "maghrib" },
  { time: "5:30–6:30 PM", timeAr: "٥:٣٠–٦:٣٠ مساءً", en: "Open networking until Isha prayer", ar: "تواصل مفتوح حتى صلاة العشاء", tone: "isha" },
]

/** Clock values in an agenda time, with Arabic-Indic digits read as Western ones: "٩:٠٠–١١:٠٠" → ["9:00", "11:00"]. */
export function agendaClockValues(time: string): string[] {
  const western = time.replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x0660))
  return western.match(/\d{1,2}:\d{2}/g) ?? []
}
