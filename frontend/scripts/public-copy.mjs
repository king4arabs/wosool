// Match visitor-facing note labels, without suppressing articles about AI or scraping.
export function publicCopyMarker(text) {
  const lines = text.normalize("NFKC").replace(/[\u064B-\u065F\u0670\u0640]/gu, "").split(/\r?\n/u)
  const standaloneLabel = /^(?:توقيف مؤقت|توقف مؤقت|إيقاف مؤقت|pause|anti[- ]?scrapp?ing)[.!:：]?$/iu
  const notePrefix = /^(?:AI[- ](?:generated )?(?:notes?|explanations?)|internal editorial notes?|editorial notes?|anti[- ]?scrapp?ing|ملاحظ(?:ة|ات) (?:الذكاء الاصطناعي|تحريرية(?: داخلية)?))\s*[:：]/iu
  for (const line of lines) {
    const label = line.trim()
    if (standaloneLabel.test(label)) return label
    const note = label.match(notePrefix)
    if (note) return note[0]
  }
  return null
}
