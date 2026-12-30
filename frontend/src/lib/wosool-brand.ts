/**
 * Accessible name for the Wosool logo, in the page language. The logo image names its
 * link (header, footer and admin sidebar), so Arabic pages must not announce it in English.
 */
export function wosoolLogoAlt(locale: string): string {
  return locale === 'ar' ? 'وصول — من مؤسس إلى مؤسس' : 'Wosool — Founders to Founders'
}
