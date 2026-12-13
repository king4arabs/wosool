import Link from 'next/link'
import { ArrowUpRight, CalendarDays, Compass, Gift, GraduationCap, ListChecks, Route, ShieldCheck, UserRound } from 'lucide-react'
import styles from './SectionIntro.module.css'

const guides = {
  about: [Compass, 'blue', 'تعرّف على طريقة عمل مؤسسي الرياض مع مدرّبي EO لمعالجة تحديات شركاتهم.', 'See how Riyadh founders work through business decisions with peers and EO coaches.', '/eoa/program', 'استكشف المنهج', 'Explore the curriculum'],
  program: [Route, 'teal', 'اختر تحديًا من شركتك، وجرّب حلًا ثم راجع النتائج مع مجموعتك الشهرية.', 'Bring one business challenge, test a change and review the results with your monthly group.', '/eoa/learning', 'تقويم التعلم', 'Learning calendar'],
  eligibility: [ListChecks, 'blue', 'راجع شروط المشاركة والرسوم السنوية ثم جرّب التقييم الأولي. لا يُرسل التقييم طلب التحاق.', 'Review annual fees and check your eligibility. The self-assessment does not submit an application.', '#eligibility-assessment', 'بدء التقييم', 'Start assessment'],
  perks: [Gift, 'berry', 'تعرّف على ما تشمله المشاركة. تختلف عروض الشركاء الإضافية حسب الدفعة وشروط كل عرض.', 'See what your participation includes. Additional partner offers vary by cohort and have their own terms.', '#eoa-perks-title', 'عروض الدفعة', 'Cohort offers'],
  learning: [CalendarDays, 'teal', 'اختر نوع الجلسة واستعرض المواعيد بتوقيت الرياض. تجد جدول دفعتك المحلية في حسابك.', 'Filter global sessions by type and see times in Riyadh. Your account holds your local cohort schedule.', '/eoa/account', 'جدول دفعتي', 'My cohort schedule'],
  alumni: [GraduationCap, 'berry', 'تابع أهداف شركتك بعد التخرج وراجع متطلبات عضوية EO مع فرع الرياض.', 'Track your goals after graduation and review the separate EO membership process with the Riyadh chapter.', '/dashboard/eoa', 'مساحة الخريجين', 'Alumni workspace'],
  account: [UserRound, 'blue', 'تابع طلبك وتحقق من رسائل الفريق واطّلع على مواعيد دفعتك بعد الانضمام.', 'Check your application, read team updates and find your cohort schedule after enrollment.'],
  admin: [ShieldCheck, 'teal', 'راجع الطلبات وتابع أعمال الدفعة من الخدمات المتاحة لدورك.', 'Review applications and manage cohort tasks with the tools available to your role.'],
} as const

export function SectionIntro({ page, ar, title }: { page: string; ar: boolean; title: string }) {
  if (!Object.hasOwn(guides, page)) return null
  const [Icon, color, arabic, english, href, labelAr, labelEn] = guides[page as keyof typeof guides]
  return <header className={styles.intro} data-tone={color}>
    <span className={styles.icon} aria-hidden="true"><Icon size={30} strokeWidth={1.8} /></span>
    <div className={styles.copy}>
      <span dir="ltr" className={styles.label}>EO RIYADH ACCELERATOR</span>
      <h1>{title}</h1><p>{ar ? arabic : english}</p>
    </div>
    {href && <Link className={styles.action} href={href}>{ar ? labelAr : labelEn}<ArrowUpRight size={17} aria-hidden="true" className="rtl:-scale-x-100" /></Link>}
  </header>
}
