import { ApiError } from "./api"

type FieldErrors<K extends string> = Partial<Record<K, string>>

/**
 * Laravel 422 responses carry `{ errors: { field: [message, …] } }`. Messages for fields the
 * form shows go next to those fields. The first message for any other key (for example a
 * server-built subject, or a choice with no error slot) becomes one form-level message, so
 * nothing is dropped and the same text is never shown twice.
 * Returns undefined when the error is not a validation response.
 */
export function serverFieldErrors<K extends string>(error: unknown, fields: readonly K[]): { fields: FieldErrors<K>; form?: string } | undefined {
  if (!(error instanceof ApiError) || !error.data || typeof error.data !== "object" || !("errors" in error.data)) return undefined
  const server = (error.data as { errors?: unknown }).errors
  if (!server || typeof server !== "object") return undefined
  const messages = server as Record<string, unknown>
  const first = (key: string) => {
    const value = messages[key]
    const message = Array.isArray(value) ? value[0] : value
    return typeof message === "string" && message.trim() ? message : undefined
  }
  const mapped: FieldErrors<K> = {}
  for (const key of fields) {
    const message = first(key)
    if (message) mapped[key] = message
  }
  const shown = new Set<string>(fields)
  const other = Object.keys(messages).filter(key => !shown.has(key)).map(first).find(Boolean)
  return other ? { fields: mapped, form: other } : { fields: mapped }
}

/** The first field, in on-screen order, that has an error. */
export function firstInvalidField<K extends string>(errors: Partial<Record<K, string | undefined>>, order: readonly K[]): K | undefined {
  return order.find(key => Boolean(errors[key]))
}

/**
 * Move keyboard and screen-reader focus to the first invalid field (WCAG 3.3.1), so a failed
 * submit is never silent. Field ids are `${prefix}-${field}`. Commit the messages with
 * `flushSync` first: a field focused before its message is rendered is announced without it.
 */
export function focusFirstInvalid<K extends string>(errors: Partial<Record<K, string | undefined>>, order: readonly K[], prefix: string): void {
  const key = firstInvalidField(errors, order)
  if (key && typeof document !== "undefined") document.getElementById(`${prefix}-${key}`)?.focus()
}
