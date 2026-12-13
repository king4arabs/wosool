'use client'

import { eoaIntakeAction } from '@/lib/eoa-policy'
import Link from 'next/link'
import type { EoaProgram } from '@/lib/eoa'
import { useLocale } from '@/lib/locale'

export function EoaJourney({ program }: { program: EoaProgram | null }) {
  const { locale } = useLocale()
  const ar = locale === 'ar'

  const intake = eoaIntakeAction(program?.applications_open, ar)
  const steps = ar
    ? [
        ['اكتشف البرنامج', 'اعرف ما ستدرسه، ومن ستلتقيه، وما يتطلبه الالتزام بالدفعة.'],
        ['تحقق من الأهلية', 'المؤسس والشركة والإيراد والرسوم.'],
        ['قدّم طلبك', 'أنشئ حساباً وأكمل طلبك.'],
        ['المراجعة', 'تابع المقابلة وقرار اللجنة من حسابك.'],
        ['القبول', 'تؤكد القيادة قبولك ومسارك.'],
        ['الانضمام والتسجيل', 'أكمل المتطلبات والرسوم والتسجيل.'],
        ['التعلم والمساءلة', 'أيام تعلم ربع سنوية ومجموعات المسرّعة الشهرية على مدى عامين.'],
        ['التخرج والخريجون', 'تخرّج معتمد وخطة متابعة عند استيفاء المتطلبات.'],
        ['التقديم لعضوية EO', 'عند الأهلية، قدّم طلباً مستقلاً يراجعه الفرع.'],
      ]
    : [
        ['Discover', 'See what you’ll study and who you’ll meet.'],
        ['Check eligibility', 'Founder, company, revenue and fees.'],
        ['Apply', 'Create an account and complete your application.'],
        ['Review', 'Track interviews and decisions in your account.'],
        ['Acceptance', 'Leadership confirms your admission and track.'],
        ['Onboarding', 'Complete requirements, fees and enrollment.'],
        ['Learn & apply', 'Quarterly Learning Days and monthly accountability groups over two years.'],
        ['Graduation & alumni', 'Approved graduation and a follow-up plan once requirements are met.'],
        ['EO membership application', 'When eligible, apply separately through the chapter.'],
      ]

  return (
    <>
      <section className="eoa-section" id="admission">
        <div className="eoa-container eoa-two-grid">
          <div>
            <span className="eoa-eyebrow">
              {ar ? 'هل البرنامج مناسب لك؟' : 'IS THIS YOUR NEXT STEP?'}
            </span>
            <h2>
              {ar
                ? 'لديك شركة قائمة وتريد العمل على مرحلتها القادمة؟'
                : 'Running a business and planning its next stage?'}
            </h2>
            <div className="eoa-ig-scale" role="img" aria-label={ar ? 'نطاق الإيراد السنوي المستهدف: من 250 ألفاً إلى 999 ألف دولار. هدف الإيراد السنوي: مليون دولار وأكثر.' : 'Target annual revenue: US$250K to US$999K. Annual revenue goal: US$1M and beyond.'}>
              <div><i /><strong dir="ltr">$250K–$999K</strong><span>{ar ? 'نطاق الإيراد السنوي المستهدف' : 'Target annual revenue'}</span></div>
              <div><i /><strong dir="ltr">$1M+</strong><span>{ar ? 'هدف الإيراد السنوي' : 'Annual revenue goal'}</span></div>
            </div>
            <p>
              {ar
                ? 'لمؤسسي ومالكي الشركات القائمة بإيرادات سنوية بين 250 ألفاً و999,999 دولار أمريكي، الساعين إلى مليون دولار وأكثر.'
                : 'For owners and founders of operating businesses with annual revenue from US$250,000 to US$999,999, aiming for US$1 million and beyond.'}
            </p>
            <p>
              {ar
                ? 'منهج لعامين بمشاركة سنوية، وتستمر المتابعة بعد التخرج المعتمد.'
                : 'Two-year curriculum with annual participation. Follow-up continues after approved graduation.'}
            </p>
            <Link className="eoa-text-link" href="/eoa/eligibility">
              {ar ? 'تحقق من الأهلية والرسوم' : 'Check eligibility & fees'} ↗
            </Link>
          </div>
          <div className="eoa-card">
            <h3>{ar ? 'مسارات التقديم' : 'Application tracks'}</h3>
            {program?.tracks?.length ? (
              program.tracks.map((track) => (
                <div className="eoa-space" key={track.id}>
                  <h4>{ar ? track.name_ar : track.name_en}</h4>
                  <p>{ar ? track.description_ar : track.description_en}</p>
                  {program.applications_open && <Link
                    className="eoa-text-link"
                    href={`/eoa/apply?track=${track.id}`}
                  >
                    {ar ? 'التقديم لهذا المسار' : 'Apply for this track'} ↗
                  </Link>}
                </div>
              ))
            ) : (
              <>
                <h4>EO Riyadh Accelerator</h4>
                <p>
                  {ar
                    ? 'تظهر المسارات المتاحة في استمارة التقديم بعد نشرها من فريق البرنامج.'
                    : 'Available tracks appear in the application form when published by the program team.'}
                </p>
              </>
            )}
            <p className="eoa-muted eoa-space">
              {ar
                ? 'تؤكد القيادة مسار القبول والدفعة المناسبة بعد مراجعة طلبك.'
                : 'Leadership confirms your admission track and cohort after reviewing your application.'}
            </p>
          </div>
        </div>
      </section>

      <section className="eoa-section eoa-light" id="application-journey">
        <div className="eoa-container">
          <div className="eoa-section-head">
            <div>
              <span className="eoa-eyebrow">
                {ar
                  ? 'من السؤال الأول إلى قرار القبول'
                  : 'FROM FIRST QUESTION TO ADMISSION'}
              </span>
              <h2>
                {ar
                  ? 'ماذا يحدث بعد تقديم الطلب؟'
                  : 'What happens after you apply?'}
              </h2>
            </div>
            <Link className="eoa-text-link" href="/dashboard/eoa">
              {ar ? 'افتح لوحة EOA' : 'Open your EOA dashboard'} ↗
            </Link>
          </div>
          <ol className="eoa-ig-steps" role="list">
            {steps.map(([title, body], index) => (
              <li key={title}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="eoa-actions">
            <Link className="eoa-btn" href={intake.href}>
              {intake.label}
            </Link>
            <Link className="eoa-btn eoa-btn-outline" href="/eoa/account">
              {ar ? 'الدخول إلى حسابي' : 'Access my account'}
            </Link>
          </div>
        </div>
      </section>


    </>
  )
}
