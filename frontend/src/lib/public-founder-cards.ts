import type { Founder } from "../types"
import type { FounderSpotlight } from "./founder-spotlight"
import { normalizeSearch } from "./faq-search"

function identity(name: string, domain?: string) {
  if (!domain || !name) return ""
  try {
    return normalizeSearch(name) + "|" + new URL(domain).hostname.replace(/^www\./, "")
  } catch { return "" }
}

export function combinePublicFounders(live: Founder[], editorial: FounderSpotlight[]) {
  const slugs = new Set(live.map(row => row.slug))
  const owners = new Set(live.map(row => identity(row.name, row.primaryCompany?.website)).filter(Boolean))
  return [...live, ...editorial.filter(row => {
    if (slugs.has(row.slug) || owners.has(identity(row.name, row.primaryCompany?.website))) return false
    slugs.add(row.slug)
    return true
  })]
}
