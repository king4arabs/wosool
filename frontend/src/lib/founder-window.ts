// Keep the end of the rail ready for reverse navigation and wrapping.
export function renderRailCard(index: number, count: number, start: number) {
  return count <= 72 || index >= count - 3 || (index >= start - 4 && index < start + 8)
}

// Each founder rail is a named carousel region. A page can show more than one rail
// (/founders has "Featured founders" above the full directory), so the section title
// goes into the names; identical region names fail axe landmark-unique.
export function founderRailLabels(ar: boolean, title?: string) {
  const row = ar ? 'صف بطاقات المؤسسين. استخدم الأسهم للتنقل.' : 'Founder card row. Use arrow keys to browse.'
  const controls = ar ? 'التحكم ببطاقات المؤسسين' : 'Founder carousel controls'
  const name = title?.trim()
  if (!name) return { row, controls }
  return ar
    ? { row: `${name}: ${row}`, controls: `${controls}: ${name}` }
    : { row: `${name}: founder card row. Use arrow keys to browse.`, controls: `${controls}: ${name}` }
}
