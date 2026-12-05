// EO Riyadh at a Glance programme (18 December 2026, Riyadh time).
// Arabic times follow the event hero: Arabic-Indic digits, "عصراً" before Maghrib, "مساءً" after.
export type AgendaTone = "regular" | "golf" | "maghrib" | "formal" | "isha" | "main" | "dinner"

export type AgendaItem = {
  time: string
  timeAr: string
  en: string
  ar: string
  tone: AgendaTone
  detailEn?: string
  detailAr?: string
}

export const glanceAgenda: AgendaItem[] = [
  { time: "3:00 PM", timeAr: "٣:٠٠ عصراً", en: "Reception and open time", ar: "استقبال ووقت مفتوح", tone: "regular" },
  { time: "3:00–5:00 PM", timeAr: "٣:٠٠–٥:٠٠ عصراً", en: "Experience RGC", ar: "تجربة قولف", tone: "golf", detailEn: "First come, first served", detailAr: "الأولوية حسب أسبقية الحضور" },
  { time: "5:00 PM", timeAr: "٥:٠٠ مساءً", en: "Maghrib prayer break", ar: "استراحة صلاة المغرب", tone: "maghrib" },
  { time: "5:30 PM", timeAr: "٥:٣٠ مساءً", en: "Formal opening, introducing EO, and panel discussion", ar: "الافتتاح الرسمي والتعريف بـ EO وجلسة حوارية", tone: "formal" },
  { time: "6:30 PM", timeAr: "٦:٣٠ مساءً", en: "Isha prayer break", ar: "استراحة صلاة العشاء", tone: "isha" },
  { time: "7:00 PM", timeAr: "٧:٠٠ مساءً", en: "Learning event with special guests", ar: "لقاء تعليمي مع ضيوف مميزين", tone: "main" },
  { time: "8:00 PM", timeAr: "٨:٠٠ مساءً", en: "Dinner and networking", ar: "العشاء والتواصل", tone: "dinner" },
  { time: "9:00–11:00 PM", timeAr: "٩:٠٠–١١:٠٠ مساءً", en: "Open networking and activities", ar: "لقاءات وأنشطة مفتوحة", tone: "regular" },
]

/** Clock values in an agenda time, with Arabic-Indic digits read as Western ones: "٩:٠٠–١١:٠٠" → ["9:00", "11:00"]. */
export function agendaClockValues(time: string): string[] {
  const western = time.replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x0660))
  return western.match(/\d{1,2}:\d{2}/g) ?? []
}
