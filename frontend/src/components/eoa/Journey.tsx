'use client'

import Link from 'next/link'
import type { EoaProgram } from '@/lib/eoa'
import { useLocale } from '@/lib/locale'

export function EoaJourney({ program }: { program: EoaProgram | null }) {
  const { locale } = useLocale()
  const ar = locale === 'ar'

  const steps = ar
    ? [
        ['اكتشف البرنامج', 'اعرف ما ستدرسه، ومن ستلتقيه، وما يتطلبه الالتزام بالدفعة.'],
        ['تحقق من الأهلية', 'راجع متطلبات المؤسس والشركة والإيراد السنوي والرسوم.'],
        ['قدّم طلبك', 'أنشئ حساباً ووثّق بريدك، ثم أكمل طلبك واحفظ تقدمك.'],
        ['المراجعة', 'تابع طلبات المعلومات والمقابلة وقرار اللجنة من حسابك.'],
        ['القبول', 'تؤكد قيادة البرنامج قرار القبول والمسار المناسب.'],
        ['الانضمام والتسجيل', 'استكمل متطلبات المشاركة وتأكيد الرسوم والتسجيل الرسمي.'],
        ['التعلم والمساءلة', 'شارك في أيام التعلم الربع سنوية ومجموعات المساءلة الشهرية، وراجع تطبيق المنهج على مدى عامين.'],
        ['التخرج والخريجون', 'راجع تقدمك مع القيادة، ثم استكمل التخرج المعتمد وخطة المتابعة عند تحقق متطلباتك.'],
        ['التقديم لعضوية EO', 'عند استيفاء شروط العضوية، قدّم طلباً مستقلاً يراجعه الفرع.'],
      ]
    : [
        ['Discover', 'See what you’ll study, who you’ll meet and what joining a cohort involves.'],
        ['Check eligibility', 'Review founder, company, annual revenue and fee requirements.'],
        ['Apply', 'Create an account, verify your email, and complete or resume your application.'],
        ['Review', 'Follow information requests, interviews and committee decisions in your account.'],
        ['Acceptance', 'Program leadership confirms your admission decision and track.'],
        ['Onboarding', 'Complete participation requirements, fee confirmation and official enrollment.'],
        ['Learn & apply', 'Follow the two-year curriculum through quarterly Learning Days and monthly accountability groups, with annual participation and renewal.'],
        ['Graduation & alumni', 'Review progress with leadership; record approved graduation and a follow-up plan when the requirements are met.'],
        ['EO membership application', 'When eligible, apply separately for membership through the chapter’s review process.'],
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
                ? 'يستهدف البرنامج مؤسسي ومالكي الشركات القائمة بإيرادات سنوية بين 250 ألفاً و999,999 دولار أمريكي، ممن يسعون للنمو إلى مليون دولار وأكثر.'
                : 'The program serves owners and founders of operating businesses with annual revenue from US$250,000 to US$999,999, aiming to reach US$1 million and beyond.'}
            </p>
            <p>
              {ar
                ? 'المنهج لمدة عامين، والمشاركة سنوية. قد تُفتح دفعات كل ستة أشهر وفق الجاهزية؛ يستمر الدعم بعد التخرج المعتمد.'
                : 'The curriculum spans two years with annual participation. Intakes may open every six months when ready; follow-up continues after approved graduation.'}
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
                  <Link
                    className="eoa-text-link"
                    href={`/eoa/apply?track=${track.id}`}
                  >
                    {ar ? 'التقديم لهذا المسار' : 'Apply for this track'} ↗
                  </Link>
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
            <Link className="eoa-btn" href="/eoa/apply">
              {ar ? 'ابدأ طلب الالتحاق' : 'Start your application'}
            </Link>
            <Link className="eoa-btn eoa-btn-outline" href="/eoa/account">
              {ar ? 'إنشاء حساب أو الدخول' : 'Create account or sign in'}
            </Link>
          </div>
        </div>
      </section>


    </>
  )
}
