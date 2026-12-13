import approved from "../data/public-editorial-founders.json"
import { getFounderSpotlights } from "./founder-spotlight"

export function editorialDirectory(locale: "ar" | "en") {
  const allowed = new Set(approved)
  return getFounderSpotlights(locale).filter(row => allowed.has(row.slug))
}
