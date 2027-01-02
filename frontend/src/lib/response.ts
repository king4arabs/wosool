import { currentLocale } from "./session-request"

export function requestErrorMessage(status: number): string {
  const ar = currentLocale() === "ar"
  if (status === 401) return ar ? "انتهت الجلسة. يرجى تسجيل الدخول مجددًا." : "Your session has ended. Please sign in again."
  if (status === 403) return ar ? "ليس لديك صلاحية لهذا الإجراء." : "You do not have permission for this action."
  if (status === 419) return ar ? "انتهت صلاحية الجلسة الآمنة. حدّث الصفحة وحاول مجددًا." : "Your secure session expired. Refresh the page and try again."
  if (status === 429) return ar ? "طلبات كثيرة خلال وقت قصير. يرجى الانتظار ثم المحاولة." : "Too many requests. Please wait and try again."
  return ar ? "تعذر إتمام الطلب. يرجى المحاولة مجددًا." : "Unable to complete the request. Please try again."
}

/**
 * Laravel's built-in exception messages are English whatever the request locale
 * (throttle, CSRF, auth and policy failures). The API's own messages are already
 * translated, so only these exact defaults are swapped for local copy.
 */
const FRAMEWORK_DEFAULTS = new Set(["Too Many Attempts.", "CSRF token mismatch.", "Unauthenticated.", "This action is unauthorized."])

/** The message to show for a failed API response, in the page's language where the API's own text is a framework default. */
export function apiErrorMessage(status: number, payload: { message?: unknown; errors?: unknown } | null | undefined): string {
  const fieldError = payload?.errors && typeof payload.errors === "object"
    ? Object.values(payload.errors as Record<string, unknown>).flat().find((value): value is string => typeof value === "string")
    : undefined
  if (fieldError) return fieldError
  const message = typeof payload?.message === "string" ? payload.message.trim() : ""
  if (status < 500 && message && !FRAMEWORK_DEFAULTS.has(message)) return message
  return requestErrorMessage(status)
}

/**
 * Copy for a request that never got a response (offline, DNS, blocked, reset).
 * The browser's own text is English. A write may still have been saved before
 * the connection dropped, so the visitor checks before retrying instead of
 * creating a duplicate.
 */
export function networkErrorMessage(): string {
  return currentLocale() === "ar"
    ? "تعذر الاتصال بالخدمة. تحقق من اتصالك بالإنترنت. إن كنت تحفظ شيئًا، فحدّث الصفحة وتأكد منه قبل إعادة المحاولة."
    : "Could not reach the service. Check your internet connection. If you were saving something, reload the page and check it before trying again."
}

/** Copy for a request that passed `sessionFetch`'s deadline; the write may have completed on the server. */
export function timeoutErrorMessage(): string {
  return currentLocale() === "ar"
    ? "لم تستجب الخدمة في الوقت المحدد. إن كنت تحفظ شيئًا، فحدّث الصفحة وتأكد منه قبل إعادة المحاولة."
    : "The service did not respond in time. If you were saving something, reload the page and check it before trying again."
}

/** `AbortSignal.timeout()` rejects with a DOMException named "TimeoutError", not a TypeError. */
export function isTimeoutError(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { name?: unknown }).name === "TimeoutError"
}

export async function readResponse<T>(response: Response): Promise<T> {
  if (response.status === 204 || response.status === 205) return undefined as T
  try { return await response.json() as T } catch {
    throw new Error(requestErrorMessage(response.status))
  }
}
