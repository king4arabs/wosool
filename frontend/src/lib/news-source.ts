/**
 * Arabic wording for a news story's source line.
 *
 * Catalog and API records carry one English attribution such as
 * "Sooner press release via Zawya (25 November 2026)". Arabic pages keep the publisher and
 * company names as published, but the connecting words and dates are Arabic:
 * "بيان صحفي من Sooner عبر Zawya (25 نوفمبر 2026)". Text this function does not recognise is
 * returned unchanged, so a new attribution format can never lose information.
 */

const MONTHS: Record<string, string> = {
  january: "يناير", february: "فبراير", march: "مارس", april: "أبريل", may: "مايو", june: "يونيو",
  july: "يوليو", august: "أغسطس", september: "سبتمبر", october: "أكتوبر", november: "نوفمبر", december: "ديسمبر",
  jan: "يناير", feb: "فبراير", mar: "مارس", apr: "أبريل", jun: "يونيو", jul: "يوليو", aug: "أغسطس",
  sep: "سبتمبر", sept: "سبتمبر", oct: "أكتوبر", nov: "نوفمبر", dec: "ديسمبر",
}

/** [English kind, Arabic on its own, Arabic naming who issued it]. Longest phrases first. */
const KINDS: [string, string, (who: string) => string][] = [
  ["official company announcement", "إعلان رسمي من الشركة", who => `إعلان رسمي من شركة ${who}`],
  ["official investor announcement", "إعلان رسمي من المستثمر", who => `إعلان رسمي من ${who}`],
  ["official investor release", "بيان رسمي للمستثمرين", who => `بيان رسمي للمستثمرين من ${who}`],
  ["official youtube announcement", "إعلان رسمي على يوتيوب", who => `إعلان رسمي من ${who} على يوتيوب`],
  ["official announcement", "إعلان رسمي", who => `إعلان رسمي من ${who}`],
  ["company-supplied report", "تقرير قدّمته الشركة", who => `تقرير قدّمته شركة ${who}`],
  ["company announcement", "إعلان من الشركة", who => `إعلان من شركة ${who}`],
  ["company statement", "بيان من الشركة", who => `بيان من شركة ${who}`],
  ["press statement", "بيان صحفي", who => `بيان صحفي من ${who}`],
  ["press release", "بيان صحفي", who => `بيان صحفي من ${who}`],
  ["founder interview", "مقابلة مع المؤسس", who => `مقابلة مع مؤسس ${who}`],
  ["lead investor", "المستثمر الرئيسي", who => `${who}، المستثمر الرئيسي`],
  ["announcement", "إعلان", who => `إعلان من ${who}`],
  ["statement", "بيان", who => `بيان من ${who}`],
  ["opinion", "مقال رأي", who => `مقال رأي في ${who}`],
]

const DATE = /(?:^|,?\s+)(\d{1,2})\s+([A-Za-z]+)\.?(?:\s+(\d{4}))?(?=$|[\s,])/

function arabicDate(text: string): { date: string; rest: string } | null {
  const match = DATE.exec(text)
  const month = match && MONTHS[match[2].toLowerCase()]
  if (!match || !month) return null
  const date = [match[1], month, match[3]].filter(Boolean).join(" ")
  return { date, rest: (text.slice(0, match.index) + text.slice(match.index + match[0].length)).replace(/^[\s,]+|[\s,]+$/g, "") }
}

/** One attribution phrase: "[who] [kind] [via|citing source]", with an optional date anywhere. */
function segment(text: string): string {
  const dated = arabicDate(text)
  let rest = dated ? dated.rest : text.trim()
  let connector = ""
  const link = /^(.*?)\s*\b(via|citing)\s+(.+)$/i.exec(rest)
  if (link) {
    rest = link[1].trim()
    connector = `${link[2].toLowerCase() === "via" ? "عبر" : "نقلاً عن"} ${link[3].trim()}`
  }
  let main = rest
  const lower = rest.toLowerCase()
  for (const [english, alone, named] of KINDS) {
    if (lower === english || lower.endsWith(` ${english}`)) {
      const who = rest.slice(0, rest.length - english.length).trim()
      main = who ? named(who) : alone
      break
    }
  }
  const parts = [main]
  if (dated) parts.push(main ? (main === rest ? dated.date : `بتاريخ ${dated.date}`) : dated.date)
  if (connector) parts.push(connector)
  return parts.filter(Boolean).join(" ")
}

export function localizeNewsSource(source: string | undefined, locale: string): string {
  const text = (source ?? "").trim()
  if (locale !== "ar" || !text) return text
  const match = /^(.*?)\s*\(([^()]+)\)$/.exec(text)
  if (!match) return segment(text)
  const outer = match[1] ? segment(match[1]) : ""
  return outer ? `${outer} (${segment(match[2])})` : `(${segment(match[2])})`
}
