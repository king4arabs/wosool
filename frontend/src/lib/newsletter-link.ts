export type NewsletterLink = { kind: 'confirm' | 'unsubscribe'; id: number; token: string }

/**
 * Reads the personal link from a newsletter email: `/newsletter?confirm=<id>#token=<token>`
 * or `/newsletter?unsubscribe=<id>#token=<token>`. Returns null when the page was opened
 * without a usable link (typed by hand, reloaded after the link was used, or cut short),
 * so the page can offer the signup form instead of a button that can only fail.
 */
export function newsletterLink(search: string, hash: string): NewsletterLink | null {
  const query = new URLSearchParams(search)
  const kind = query.has('unsubscribe') ? 'unsubscribe' : query.has('confirm') ? 'confirm' : null
  if (!kind) return null
  const raw = query.get(kind) ?? ''
  const id = /^\d+$/.test(raw) ? Number(raw) : 0
  const token = new URLSearchParams(hash.replace(/^#/, '')).get('token')?.trim() ?? ''
  // Both tokens are 64 letters and digits (Str::random(64) or a SHA-256 hex HMAC); the API rejects any other size.
  if (!Number.isSafeInteger(id) || id < 1 || !/^[A-Za-z0-9]{64}$/.test(token)) return null
  return { kind, id, token }
}
