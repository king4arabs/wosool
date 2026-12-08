'use client'
import { useEffect, useState } from 'react'
import { useLocale } from '@/lib/locale'
import { api } from '@/lib/api'
import { errorText } from '@/lib/eoa'
import { Field, Notice } from './Shared'
export function EoaContact() {
  const { locale } = useLocale()
  const ar = locale === 'ar'
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState('')
  const [category, setCategory] = useState('general')
  const [subject, setSubject] = useState('')
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const requested = params.get('category')
    if (['general','partnerships','sponsorship','eoa-coaching','eoa-fees','eoa-privacy'].includes(requested ?? '')) setCategory(requested!)
    setSubject(new URLSearchParams(window.location.search).get('subject')?.slice(0, 220) ?? '')
  }, [])
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        setBusy(true)
        setError('')
        const f = new FormData(e.currentTarget)
        try {
          await api.post('/contact', {
            name: f.get('name'),
            email: f.get('email'),
            company: f.get('company'),
            category: f.get('category'),
            subject: `EO Accelerator — ${f.get('subject')}`,
            message: f.get('message'),
          })
          setSaved(String(f.get('email') ?? ''))
        } catch (e) {
          setError(errorText(e))
        } finally {
          setBusy(false)
        }
      }}
    >
      {saved ? (
        <Notice>
          {ar ? 'وصل استفسارك إلى فريق البرنامج. أرسلنا تأكيداً إلى ' : 'Your inquiry reached the program team. We sent a confirmation to '}
          <bdi dir="ltr">{saved}</bdi>
          {ar ? '، وسنرد خلال يومين إلى ثلاثة أيام عمل.' : '. We will reply within 2–3 business days.'}
        </Notice>
      ) : (
        <>
          <Field label={ar ? 'الاسم' : 'Name'}>
            <input name="name" required maxLength={255} autoComplete="name" />
          </Field>
          <Field label={ar ? 'البريد الإلكتروني' : 'Email'}>
            <input type="email" name="email" dir="ltr" required maxLength={255} autoComplete="email" />
          </Field>
          <Field label={ar ? 'الجهة (اختياري)' : 'Organization (optional)'}>
            <input name="company" maxLength={255} autoComplete="organization" />
          </Field>
          <Field label={ar ? 'نوع الاستفسار' : 'Inquiry type'}>
            <select name="category" value={category} onChange={e=>setCategory(e.target.value)}>
              <option value="eoa-coaching">{ar?'التدريب ومجموعات المساءلة':'Coaching & accountability'}</option><option value="eoa-fees">{ar?'الرسوم والسداد':'Fees & payment'}</option><option value="eoa-privacy">{ar?'الخصوصية والبيانات':'Privacy & data'}</option><option value="general">
                {ar ? 'البرنامج والتقديم' : 'Program & applications'}
              </option>
              <option value="partnerships">
                {ar ? 'شراكة' : 'Partnership'}
              </option>
              <option value="sponsorship">
                {ar ? 'رعاية' : 'Sponsorship'}
              </option>
            </select>
          </Field>
          <Field label={ar ? 'الموضوع' : 'Subject'}>
            <input name="subject" required maxLength={220} value={subject} onChange={event => setSubject(event.target.value)} />
          </Field>
          <Field label={ar ? 'الرسالة' : 'Message'}>
            <textarea name="message" required maxLength={3000} />
          </Field>
          <button className="eoa-btn" disabled={busy}>
            {ar ? 'إرسال الاستفسار' : 'Submit inquiry'}
          </button>
        </>
      )}
      {error && <Notice error>{error}</Notice>}
    </form>
  )
}
