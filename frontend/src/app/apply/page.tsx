"use client"
import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { useLocale } from '@/lib/locale'
import { PublicLayout } from '@/components/layout/PublicLayout'
export default function ApplyPage() {
  const { user, isLoading, error, refresh } = useAuth()
  const { locale } = useLocale()
  const ar = locale === 'ar'
  const router = useRouter()
  useEffect(() => { if (!isLoading && !error) router.replace(user ? '/onboarding' : '/register') }, [user, isLoading, error, router])
  // If the session check fails, the visitor can retry it or go straight to registration
  // instead of being left on a status line with no way forward.
  return <PublicLayout><section className="gateway-section"><div className="mx-auto max-w-xl">
    <h1 className="gateway-heading">{ar ? 'طلب العضوية' : 'Apply to Wosool'}</h1>
    {error
      ? <div className="mt-6 space-y-4"><p role="alert" className="gateway-error">{error}</p><div className="flex flex-wrap gap-3"><button type="button" className="gateway-button" onClick={() => refresh()}>{ar ? 'إعادة المحاولة' : 'Try again'}</button><Link className="gateway-button-secondary" href="/register">{ar ? 'المتابعة إلى التسجيل' : 'Continue to registration'}</Link></div></div>
      : <p role="status" className="gateway-lead">{ar ? 'جارٍ فتح التسجيل…' : 'Opening registration…'}</p>}
  </div></section></PublicLayout>
}
