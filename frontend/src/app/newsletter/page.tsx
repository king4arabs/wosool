"use client"
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { useLocale } from '@/lib/locale'
import { api } from '@/lib/api'
import { newsletterError } from '@/lib/newsletter-error'
import { newsletterLink, type NewsletterLink } from '@/lib/newsletter-link'
import { NewsletterSignup } from '@/components/layout/NewsletterSignup'

function NewsletterAction() {
  const params = useSearchParams()
  const { locale } = useLocale(); const ar = locale === 'ar'
  const [busy, setBusy] = useState(false); const [done, setDone] = useState(false); const [message, setMessage] = useState('')
  // The token sits in the URL fragment, which only the browser sees: undefined until read, null when there is no usable link.
  const [link, setLink] = useState<NewsletterLink | null | undefined>(undefined)
  useEffect(() => {
    const read = () => setLink(newsletterLink(window.location.search, window.location.hash))
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [params])
  async function action(current: NewsletterLink) {
    if (busy) return
    setBusy(true); setMessage('')
    try {
      await api.post(`/newsletter/${current.kind}`, { id: current.id, token: current.token })
      window.history.replaceState(null, '', '/newsletter')
      setDone(true); setMessage(current.kind === 'confirm' ? (ar ? 'تم تأكيد اشتراكك. أهلاً بك في نشرة وصول.' : 'Subscription confirmed. Welcome to Wosool updates.') : (ar ? 'تم إلغاء الاشتراك في النشرة. لن تتأثر رسائل حسابك الأساسية.' : 'You have unsubscribed from the newsletter. Essential account emails are unaffected.'))
    } catch (e) { setMessage(newsletterError(e, locale)) }
    finally { setBusy(false) }
  }
  if (link === null && !done) return <>
    <p className="text-sm leading-7 text-slate-600">{ar ? 'لم نجد رابط التأكيد أو الإلغاء في هذه الصفحة. للاشتراك، أدخل بريدك أدناه. ولإلغاء الاشتراك، استخدم الرابط في أسفل أي رسالة من النشرة.' : 'This page was opened without a confirmation or unsubscribe link. To subscribe, enter your email below. To unsubscribe, use the link at the bottom of any newsletter email.'}</p>
    <NewsletterSignup tone="light" />
  </>
  return <>
    {message && <p role={done ? 'status' : 'alert'} className="rounded-xl bg-slate-100 p-4 text-sm leading-7">{message}</p>}
    {!done && link && <button disabled={busy} onClick={() => void action(link)} className="gateway-button w-full">{link.kind === 'confirm' ? (ar ? 'تأكيد الاشتراك' : 'Confirm subscription') : (ar ? 'إلغاء الاشتراك' : 'Unsubscribe')}</button>}
  </>
}

// The heading and explanation render on the server; only the button reads the link's query string.
export default function NewsletterPage() {
  const { locale } = useLocale(); const ar = locale === 'ar'
  return <PublicLayout><section className="gateway-section"><div className="mx-auto max-w-lg"><p className="gateway-eyebrow">WOSOOL</p><h1 className="gateway-heading">{ar ? 'اشتراك نشرة وصول' : 'Wosool newsletter subscription'}</h1><div className="gateway-card mt-6 space-y-5">
    <p className="text-sm leading-7 text-slate-600">{ar ? 'اختر تأكيد الاشتراك أو إلغاءه باستخدام الرابط المرسل إلى بريدك.' : 'Use the link from your email to confirm or cancel your subscription.'}</p>
    <Suspense fallback={<p role="status" className="text-sm text-slate-600">{ar ? 'جارٍ التحميل…' : 'Loading…'}</p>}><NewsletterAction /></Suspense>
  </div></div></section></PublicLayout>
}
