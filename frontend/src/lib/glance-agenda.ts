// EO Riyadh at a Glance programme (18 December 2026, Riyadh time).
// Arabic times follow the event hero: Arabic-Indic digits, "عصراً" before Maghrib, "مساءً" after.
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
  { time: "4:00–5:00 PM", timeAr: "٤:٠٠–٥:٠٠ عصراً", en: "Winter welcome reception, refreshments, and open networking", ar: "استقبال شتوي ترحيبي وضيافة وتواصل مفتوح", tone: "welcome" },
  { time: "5:00 PM", timeAr: "٥:٠٠ مساءً", en: "Maghrib prayer break", ar: "استراحة صلاة المغرب", tone: "maghrib" },
  {
    time: "5:30 PM", timeAr: "٥:٣٠ مساءً", tone: "formal", speakers: true,
    en: "Opening remarks, an introduction to EO Riyadh and EO Accelerator, and an inspiring founder panel discussion",
    ar: "الكلمة الافتتاحية والتعريف بـ EO الرياض ومسرّعة EO وجلسة حوارية ملهمة مع المؤسسين",
    detailEn: "Special guests share entrepreneurial journeys, experiences, and lessons learned.",
    detailAr: "ضيوف مميزون يشاركون رحلاتهم الريادية وتجاربهم والدروس المستفادة.",
  },
  {
    time: "8:00 PM", timeAr: "٨:٠٠ مساءً", tone: "dinner",
    en: "Dinner and networking, Isha prayer break, and open evening gathering",
    ar: "العشاء والتواصل واستراحة صلاة العشاء ولقاء مسائي مفتوح",
    detailEn: "Informal conversations, networking, and social activities.",
    detailAr: "أحاديث ودية وتواصل وأنشطة اجتماعية.",
  },
]

/** Clock values in an agenda time, with Arabic-Indic digits read as Western ones: "٩:٠٠–١١:٠٠" → ["9:00", "11:00"]. */
export function agendaClockValues(time: string): string[] {
  const western = time.replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x0660))
  return western.match(/\d{1,2}:\d{2}/g) ?? []
}
