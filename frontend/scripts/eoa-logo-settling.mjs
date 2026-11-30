/**
 * Decide whether every public directory logo has reached a stable visual state.
 * A reviewed image, framed SVG artwork, or the component's named text fallback
 * is acceptable; pending or broken image elements are not.
 */
export function settledDirectoryLogoState(spaces, expected) {
  const pending = []
  const broken = []
  const unresolved = []

  spaces.forEach((space, index) => {
    if (space.images.some(image => !image.complete)) pending.push(index)
    if (space.images.some(image => image.complete && image.naturalWidth <= 0)) broken.push(index)
    const loaded = space.images.some(image => image.complete && image.naturalWidth > 0)
    if (!loaded && !space.framed && !space.fallback) unresolved.push(index)
  })

  return {
    ready: spaces.length === expected && pending.length === 0 && broken.length === 0 && unresolved.length === 0,
    count: spaces.length,
    pending,
    broken,
    unresolved,
  }
}
