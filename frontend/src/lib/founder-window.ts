// Keep the end of the rail ready for reverse navigation and wrapping.
export function renderRailCard(index: number, count: number, start: number) {
  return count <= 72 || index >= count - 3 || (index >= start - 4 && index < start + 8)
}
