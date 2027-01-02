'use client'
import { SectionIntro } from './SectionIntro'
import { eoaIntakeAction } from '@/lib/eoa-policy'
import Link from 'next/link'
import { useEffect } from 'react'
import { useLocale } from '@/lib/locale'
import { LearningCalendar, CoachOverview, DeliveryModel, ParticipationTerms } from './ProgramGuide'
import { CohortModel } from './CohortModel'
import { EoaPrivacy } from './Privacy'
import { EoaContact } from './Contact'
import { EoaLeadership } from './Leadership'
import { EoaMentors } from './Mentors'
import { EoGlobalNetwork } from './GlobalNetwork'
import { EoaProgramDetails } from './EoaProgramDetails'
import { EoaPerks } from './Perks'
import { EoaDirectory } from './Directory'
import { Eligibility } from './Eligibility'
import { PartnerStrip, useEoaProgram } from './Shared'
import styles from './PublicDetails.module.css'
const titles: Record<string, [string, string]> = {
  alumni: ['الخريجون ومتابعة النمو', 'Alumni & continued growth'],
  privacy: ['الخصوصية والبيانات', 'Privacy & data'],
  about: ['عن المسرّعة', 'About the Accelerator'],
  program: ['ماذا ستعمل عليه في البرنامج؟', 'What you’ll work on'],
  eligibility: ['الأهلية والرسوم', 'Eligibility & fees'],
  partners: [
    'الشركاء وجهات الدعم',
    'Partners & support',
  ],
  faq: ['الأسئلة الشائعة', 'Frequently asked questions'],
  contact: ['تواصل مع فريق البرنامج', 'Talk to the program team'],
  learning: ['التعلم والفعاليات', 'Learning & events'],
  leadership: ['قيادة البرنامج', 'Program leadership'],
  mentors: ['المرشدون والمستشارون', 'Mentors & advisors'],
  perks: ['عروض الشركاء', 'Partner offers'],
}
export function EoaContent({ section }: { section: string }) {
  const { locale } = useLocale()
  const ar = locale === 'ar'
  const { program } = useEoaProgram()
  const guided = ['about', 'program', 'eligibility', 'perks', 'learning', 'alumni'].includes(section)
  const intake = eoaIntakeAction(program?.applications_open, ar)
  useEffect(() => { document.title = `EO Riyadh Accelerator — ${titles[section]?.[ar ? 0 : 1] ?? ''}` }, [ar, section])

  return (
    <section data-eoa-page={guided ? section : undefined} className={`eoa-section ${section === 'faq' ? styles.faqPage : ''}`}>
      <div className="eoa-container">
        {guided ? <SectionIntro page={section} title={titles[section][ar ? 0 : 1]} ar={ar} /> :
        <header className={`eoa-page-heading ${section === 'faq' ? 'mx-auto text-center' : ''}`}>
          <span className="eoa-eyebrow">EO RIYADH ACCELERATOR</span>
          <h1>{titles[section]?.[ar ? 0 : 1]}</h1>
          {section === 'faq' && <p>{ar ? 'إجابات واضحة عن الأهلية، والتقديم، وتجربة التعلم، وما بعد التخرج.' : 'Clear answers about eligibility, applying, the learning experience and life after graduation.'}</p>}
        </header>}
        {section === 'alumni' && <div className="eoa-alumni-steps">
          {(ar ? [
            ['هدف الربع القادم', 'اختر مؤشرًا واحدًا للنمو وسجّل قيمته اليوم والنتيجة التي تستهدفها.'],
            ['لقاء المتابعة', 'حدّد قرارًا تريد مراجعته مع مدرّبك وجهّز مثالًا من شركتك.'],
            ['الخطوة التالية', 'تواصل مع فرع الرياض لمعرفة متطلبات العضوية عند استيفاء الشروط.'],
          ] : [
            ['Set a quarterly goal', 'Choose one growth metric. Record its value today and the result you want next quarter.'],
            ['Plan your follow-up', 'Bring one decision and a real example from your business to your next coaching conversation.'],
            ['Review membership', 'Ask the Riyadh chapter which requirements to document when you are ready to apply.'],
          ]).map(([title, body], index) => <article className="eoa-card" key={title}><span aria-hidden="true">0{index + 1}</span><h2>{title}</h2><p>{body}</p></article>)}
        </div>}
        {section === 'alumni' && <section className="eoa-card eoa-space"><h2>{ar?'الانتقال إلى عضوية EO':'Progressing to EO membership'}</h2><p>{ar?'بعد تحقق الأهلية، يراجع الفرع طلب عضويتك بصورة مستقلة. قد يستفيد خريجو EOA المؤهلون من تخفيض 50% على رسم الانضمام الأولي إلى EO وفق الشروط السارية؛ يختلف هذا الرسم عن رسوم المشاركة السنوية. يؤكد الفرع أهليتك والمبلغ قبل الدفع.':'The chapter reviews your EO membership application separately once you qualify. Eligible EOA graduates may receive a 50% reduction in the EO initiation fee under the applicable terms. This is separate from annual participation dues; the chapter confirms your eligibility and amount before payment.'}</p></section>}
        {section === 'alumni' && <div className="eoa-card eoa-space"><h2>{ar?'تستمر الرحلة بعد التخرج':'Your journey continues after graduation'}</h2><p>{ar?'تابع أهداف شركتك وتواصل مع مدربك وراجع الأنشطة ومواعيد المتابعة من حسابك. يسجل فريق البرنامج التخرج وخطة المتابعة، وتُقيّم أهلية EO بصورة مستقلة عند استيفاء شروطها.':'Keep tracking company goals, connect with your coach and review activities and follow-up dates in your account. The program team records graduation and follow-up plans; EO eligibility is assessed separately against its membership requirements.'}</p><Link href="/eoa/contact" className="eoa-btn">{ar?'تواصل مع الفريق':'Contact the team'}</Link></div>}
        {section === 'eligibility' && <><Eligibility /><ParticipationTerms ar={ar} program={program} /></>}
        {section === 'perks' && <EoaPerks />}
        {section === 'privacy' && <EoaPrivacy />}
        {section === 'about' && (
          <div className="eoa-two-grid">
            <div>
              <p className="eoa-lead">
                {ar
                  ? 'هل توظّف الآن أم تنتظر تحسّن التدفقات النقدية؟'
                  : 'Should you hire now or wait for cash flow to improve?'}
              </p>
              <p>
                {ar
                  ? 'تستخدم مسرّعة EO الرياض إطاراً للتعلم في النقد والاستراتيجية والأفراد والتنفيذ. تناقش تحديات شركتك مع مؤسسين آخرين، وتعود إلى فريقك بخطوات تجرّبها. من حسابك في وصول يمكنك متابعة طلبك وجلساتك ومواد التعلم.'
                  : 'EO Riyadh Accelerator uses four learning areas: Cash, Strategy, People and Execution. You discuss what’s happening in your business with other founders and take ideas back to your team. Your Wosool account keeps your application, sessions and learning materials in one place.'}
              </p>
              <div className="eoa-actions"><Link href="/eoa/eligibility" className="eoa-btn">{ar ? 'تحقق من الأهلية' : 'Check your eligibility'}</Link><Link href="/eoa/program" className="eoa-text-link">{ar ? 'استكشف رحلة التعلم' : 'Explore the learning journey'}</Link></div>
            </div>
            <div className="eoa-card">
              <h2 className="eoa-card-title">{ar ? 'تعلّم من مؤسس واجه القرار نفسه' : 'Learn from a founder who faced the same decision'}</h2>
              <p>
                {ar
                  ? 'في الدفعة، ستسمع كيف تعامل مؤسسون آخرون مع تحديات تشبه تحدياتك. وقد تتاح فرص للتعلم من تجارب عبر شبكة EO؛ تتحدد المشاركة وفق البرنامج.'
                  : 'In your cohort, you’ll hear how other founders approached problems like yours. Opportunities to learn from the wider EO network depend on what the program makes available.'}
              </p>
              <Link className="eoa-text-link" href="/eoa/leadership">
                {ar ? 'قيادة البرنامج' : 'Program leadership'} ↗
              </Link>
            </div>
          </div>
        )}
        {section === 'about' && <div className="eoa-space"><CohortModel ar={ar} /></div>}
        {section === 'program' && (
          <>
            <h2>{ar ? 'أربعة محاور للعمل على شركتك' : 'Four areas to work on'}</h2>
            <div className="eoa-four-grid">
              {(ar
                ? [['النقد', 'حدّد المدة بين دفع تكاليف الطلب وتحصيل قيمته. أين يمكن تقصيرها؟'], ['الاستراتيجية', 'اختر شريحة عملاء وحدّد سبب اختيارهم شركتك بدلًا من المنافسين.'], ['الأفراد', 'حدّد من يتخذ قرارًا متكررًا في فريقك ومتى يحتاج إلى الرجوع إليك.'], ['التنفيذ', 'حوّل هدف الربع إلى خطوة أسبوعية لها مسؤول ومؤشر تقيسه.']]
                : [['Cash', 'Measure the gap between paying for an order and collecting payment. Where can you shorten it?'], ['Strategy', 'Choose a customer segment and identify why those buyers choose you over competitors.'], ['People', 'Pick a recurring decision. Agree who owns it and when they need your input.'], ['Execution', 'Turn a quarterly goal into a weekly action with an owner and a measure of progress.']]
              ).map(([title, body], i) => (
                <div className="eoa-pillar" key={title}>
                  <span>0{i + 1}</span>
                  <h2>{title}</h2>
                  <p>{body}</p>
                </div>
              ))}
            </div>
            <div className="eoa-two-grid eoa-space">
              <div className="eoa-card">
                <h3>{ar ? 'التعلم والمساءلة' : 'Learning & accountability'}</h3>
                <p>
                  {ar
                    ? 'حضّر تحدياً من شركتك ليوم التعلم، واختر خطوات للتطبيق، ثم راجع تقدمك في لقاءات المساءلة مع أقرانك.'
                    : 'Bring a business challenge to each learning day, choose actions to take, then review your progress with peers in accountability meetings.'}
                </p>
              </div>
              <div className="eoa-card">
                <h3>{ar ? 'علاقات وفرص' : 'Connections & opportunities'}</h3>
                <p>
                  {ar
                    ? 'تبادل التجارب مع مؤسسين يواجهون قرارات مشابهة، واستكشف الأنشطة المحلية والعالمية التي يشاركها فريق البرنامج مع دفعتك.'
                    : 'Exchange experiences with founders facing similar decisions and explore the local and global activities shared by the program team with your cohort.'}
                </p>
              </div>
            </div>
            <div className="eoa-space"><CohortModel ar={ar} /></div>
            <DeliveryModel ar={ar} /><div className="eoa-actions eoa-space"><Link className="eoa-btn" href={intake.href}>{intake.label}</Link><Link className="eoa-text-link" href="/eoa/mentors">{ar ? 'استكشف الإرشاد' : 'Explore mentoring'}</Link></div>
          </>
        )}
        {section === 'learning' && <LearningCalendar ar={ar} />}
        {section === 'learning' && (
          <div className="eoa-two-grid">
            <div>
              <p className="eoa-lead">
                {ar
                  ? 'كيف تستعد ليوم التعلّم؟'
                  : 'What to bring to a Learning Day'}
              </p>
              <p>
                {ar
                  ? 'اختر قرارًا تحتاج إلى اتخاذه، وجهّز الأرقام المرتبطة به وسؤالًا لزملائك. اتفق على خطوة تراجعها في لقائك الشهري المقبل.'
                  : 'Choose a business decision you need to make. Bring the relevant figures and a question for your peers. After the session, agree on one action to review at your next monthly meeting.'}
              </p>
            </div>
            <div className="eoa-card">
              <h3>{ar ? 'تقويم الرياض' : 'Riyadh calendar'}</h3>
              <p>
                {ar
                  ? 'من حسابك، راجع مواعيد دفعتك، وسجّل في الجلسات المتاحة، واطّلع على مكان اللقاء ومواد التحضير.'
                  : 'Use your account to review cohort dates, register for available sessions, and find the meeting location and preparation materials.'}
              </p>
              <Link href="/eoa/account" className="eoa-btn">
                {ar ? 'افتح حسابك' : 'Open your account'}
              </Link>
            </div>
          </div>
        )}
        {section === 'leadership' && <EoaLeadership program={program} ar={ar} />}
        {section === 'mentors' && <>
          <CoachOverview ar={ar} />
          <EoaMentors mentors={program?.mentors ?? []} ar={ar} />
          <EoGlobalNetwork ar={ar} />
        </>}
        {section === 'faq' && <EoaProgramDetails program={program} section="faq" />}
        {section === 'partners' && (
          <div className={styles.partners}>
            <div className={styles.partnerStrip}><PartnerStrip program={program} directoryPage /></div>
            <EoaProgramDetails program={program} section="operator" />
            <EoaProgramDetails program={program} section="partners" />
            <details className={styles.directoryPanel} id="eoa-ecosystem">
              <summary>{ar ? 'تصفّح دليل الجهات' : 'Browse the organization directory'}</summary>
              <EoaDirectory ar={ar} confirmed={program?.partners ?? []} />
            </details>
          </div>
        )}
        {section === 'contact' && (
          <div className="eoa-two-grid">
            <div>
              <p className="eoa-lead">
                {ar
                  ? 'لديك سؤال قبل التقديم؟'
                  : 'Have a question before you apply?'}
              </p>
              <p>
                {ar
                  ? 'اسألنا عن الأهلية أو الرسوم أو خطوات التقديم. وإذا كنت ترغب في تقديم خبرتك أو مساحة عمل أو رعاية للمشاركين، أخبرنا بما يمكنك تقديمه.'
                  : 'Ask about eligibility, fees or the application steps. If you can offer mentoring, workspace or sponsorship, tell us what you have in mind.'}
              </p>
            </div>
            <div className="eoa-card">
              <h2 className="eoa-card-title">{ar ? 'تواصل معنا' : 'Contact us'}</h2>
              <EoaContact />
              {program?.contact_email && (
                <p>
                  <a href={`mailto:${program.contact_email}`}>
                    {program.contact_email}
                  </a>
                </p>
              )}
            </div>
          </div>
        )}
        <footer className="eoa-source">
          <nav className="eoa-actions" aria-label={ar ? 'روابط مفيدة' : 'Useful links'}>
            <Link href="/eoa/program" prefetch={false}>{ar ? 'البرنامج' : 'Program'}</Link>
            <Link href="/eoa/eligibility" prefetch={false}>{ar ? 'الأهلية والرسوم' : 'Eligibility & fees'}</Link>
            <Link href="/eoa/contact" prefetch={false}>{ar ? 'تواصل معنا' : 'Contact us'}</Link>
            <Link href="/eoa/privacy" prefetch={false}>{ar ? 'الخصوصية' : 'Privacy'}</Link>
            <a href="https://eonetwork.org/accelerator" target="_blank" rel="noopener noreferrer">EO Accelerator ↗</a>
            <a href="https://eonetwork.org/accelerator/faqs/" target="_blank" rel="noopener noreferrer">{ar ? 'أسئلة EO الشائعة' : 'EO FAQs'} ↗</a>
          </nav>
        </footer>
      </div>
    </section>
  )
}
