import type { Locale } from "./locale"

/** Arabic text an administrator added to an event; each field falls back to the stored English text. */
export type EventTranslations = { ar?: { title?: string | null; description?: string | null; location?: string | null } | null } | null

type EventTextSource = { title: string; description?: string | null; location?: string | null; translations?: EventTranslations | [] }

/** Arabic translation from the API, keeping only non-empty text (the API sends `[]` when there is none). */
export function eventTranslations(value: unknown): EventTranslations | undefined {
  const arabic = value && typeof value === "object" && !Array.isArray(value) ? (value as { ar?: unknown }).ar : undefined
  if (!arabic || typeof arabic !== "object" || Array.isArray(arabic)) return undefined
  const text: Record<string, string> = {}
  for (const field of ["title", "description", "location"] as const) {
    const item = (arabic as Record<string, unknown>)[field]
    if (typeof item === "string" && item.trim()) text[field] = item.trim()
  }
  return Object.keys(text).length ? { ar: text } : undefined
}

/** Title, description and location to show in the visitor's language. */
export function eventText(event: EventTextSource, locale: Locale): { title: string; description: string; location: string } {
  const arabic = locale === "ar" ? eventTranslations(event.translations)?.ar : undefined
  return {
    title: arabic?.title || event.title,
    description: arabic?.description || event.description || "",
    location: arabic?.location || event.location || "",
  }
}
