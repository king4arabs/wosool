"use client"

import Link from "next/link"
import { ArrowUpRight, Handshake, Lightbulb, Users } from "lucide-react"
import { getLocalizedNewsContent } from "@/lib/news-content"
import { categoryLabel } from "@/lib/news-category"
import { HomeFounderSpotlight } from "@/components/sections/HomeFounderSpotlight"
import { PublicLayout } from "@/components/layout/PublicLayout"
import { UpcomingEvents } from "@/components/sections/UpcomingEvents"
import { CommunityPartners } from "@/components/sections/CommunityShowcase"
import { EoaOverview } from "@/components/eoa/Overview"
import { WosoolBoard } from "@/components/sections/WosoolBoard"
import { RegionalHeroMetrics } from "@/components/sections/RegionalHeroMetrics"
import { HomeHeroMedia } from "@/components/sections/HomeHeroMedia"
import { useHomeContent } from "@/lib/use-home-content"
import { useLocale } from "@/lib/locale"
import styles from "./home.module.css"

const content = {
  ar: {
    eyebrow: "وصول · مجتمع المؤسسين", title: "من مؤسس", highlight: "إلى مؤسس",
    intro: "شبكة أعضاء للمؤسسين في السعودية والخليج وخارجها.",
    join: "قدّم طلب العضوية", explore: "تصفّح المؤسسين",
    panelTitle: "أشخاص يفهمون رحلتك.", panelText: "اسأل عن تحدٍّ. شارك درسًا. ابدأ علاقة تستمر.",
    panelItems: ["خبرات من أرض الواقع", "علاقات قبل المعاملات", "تعاون يصنع قيمة للطرفين"],
    why: "ما الذي يجمعنا؟", whyTitle: "شركات مختلفة. تحديات متشابهة.",
    benefits: [
      { title: "تعلّم من التجربة", text: "دروس عملية من مؤسسين يعيشون التحديات نفسها." },
      { title: "اعثر على الأشخاص المناسبين", text: "تصفّح المؤسسين حسب القطاع ومرحلة الشركة." },
      { title: "اعملوا معًا", text: "محادثات تتحول إلى عمل مشترك." },
    ],
    spotlightText: "اكتشف المؤسسين وشركاتهم وخبراتهم في السعودية والخليج والعالم.", allFounders: "دليل المؤسسين", allCompanies: "شركات المجتمع",
    how: "كيف تبدأ؟", howTitle: "كيف تعمل العضوية", steps: [
      { title: "عرّفنا بك", text: "قدّم طلبك بخبرتك وشركتك." },
      { title: "ابنِ حضورك", text: "أكمل ملفك بعد الموافقة." },
      { title: "شارك وتواصل", text: "التقِ بالمؤسسين وقدّم قيمة قبل أن تطلبها." },
    ],
    events: "لقاءات المجتمع", eventsTitle: "اللقاءات القادمة",
    program: "مسار مستقل للنمو", programTitle: "EO Riyadh Accelerator", programText: "برنامج النمو ومعايير الأهلية وخطوات التقديم في بوابته المخصصة. عضوية وصول لا تعني القبول في المسرّعة أو عضوية EO.", programLink: "اكتشف المسرّعة",
    news: "الأخبار", newsTitle: "أخبار ورؤى", allNews: "جميع الأخبار والرؤى",
  },
  en: {
    eyebrow: "WOSOOL · THE FOUNDER COMMUNITY", title: "Founders", highlight: "to Founders",
    intro: "A members' network for founders in Saudi Arabia, the Gulf and beyond.",
    join: "Apply for membership", explore: "Browse founders",
    why: "WHAT BRINGS US TOGETHER", whyTitle: "Different companies. Similar problems.",
    benefits: [
      { title: "Learn from experience", text: "Practical lessons from founders facing the same challenges." },
      { title: "Find your people", text: "Browse founders by sector and company stage." },
      { title: "Work together", text: "Conversations that turn into joint work." },
    ],
    spotlightText: "Discover founders, their companies and their experience across Saudi Arabia, the Gulf and beyond.", allFounders: "Founder directory", allCompanies: "Community companies",
    how: "YOUR NEXT STEP", howTitle: "How membership works", steps: [
      { title: "Introduce yourself", text: "Apply with your experience and company." },
      { title: "Build your presence", text: "Complete your profile once approved." },
      { title: "Take part", text: "Meet founders. Give before you ask." },
    ],
    events: "GATHERINGS", eventsTitle: "Upcoming sessions",
    program: "A SEPARATE GROWTH PATHWAY", programTitle: "EO Riyadh Accelerator", programText: "The growth program, eligibility and application steps are on its own gateway. Wosool membership does not mean Accelerator admission or EO membership.", programLink: "Explore the Accelerator",
    news: "NEWS", newsTitle: "News & Insights", allNews: "All news & insights",
  },
}

export default function HomePage() {
  const { locale } = useLocale()
  const copy = content[locale]
  const { partners, partnersLoaded, newsItems, loading, failed, retry } = useHomeContent()
  const icons = [Lightbulb, Users, Handshake]
  return <PublicLayout><div className={styles.home} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <section className={styles.hero} aria-labelledby="home-title"><HomeHeroMedia ar={locale === "ar"} /><div className={`${styles.container} ${styles.heroGrid}`}>
      <div><p className={styles.eyebrow}>{copy.eyebrow}</p><h1 id="home-title">{copy.title}<br /><span>{copy.highlight}</span></h1><p className={styles.intro}>{copy.intro}</p><div className={styles.actions}><Link className={styles.primary} href="/apply">{copy.join}<ArrowUpRight size={18} /></Link><Link className={styles.secondary} href="#founder-community">{copy.explore}</Link></div></div>
      <RegionalHeroMetrics ar={locale === "ar"} />
    </div></section>
    <CommunityPartners partners={partners} loaded={partnersLoaded} loading={loading} failed={failed.includes("partners")} retry={retry} />
    <section id="founder-community" className={styles.founders} aria-labelledby="founders-title"><div className={styles.container}><div className={styles.sectionHead}><div><h2 id="founders-title">{locale === 'ar' ? 'تعرّف على المؤسسين' : 'Meet the founders'}</h2><p className={styles.lead}>{copy.spotlightText}</p></div><Link className={styles.textLink} href="/founders">{copy.allFounders}<ArrowUpRight size={18} /></Link></div>
      <HomeFounderSpotlight />
      <div className={styles.directoryLinks}><Link className={styles.textLink} href="/startups">{locale === "ar" ? "دليل الشركات الناشئة" : "Startup directory"}<ArrowUpRight size={18} aria-hidden="true" /></Link><Link className={styles.textLink} href="/founders/companies">{copy.allCompanies}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </div></section>
    <div className={`${styles.container} ${styles.infographic}`}><div className={styles.infoCard}>
      <section className={styles.infoBlock} aria-labelledby="why-title"><p className={styles.eyebrow}>{copy.why}</p><h2 id="why-title">{copy.whyTitle}</h2>
        <ul className={styles.values}>{copy.benefits.map((benefit,i) => { const Icon = icons[i]; return <li key={benefit.title}><span className={styles.valueIcon} aria-hidden="true"><Icon size={24} /></span><div><h3>{benefit.title}</h3><p>{benefit.text}</p></div></li> })}</ul>
      </section>
      <section className={styles.infoBlock} aria-labelledby="how-title"><p className={styles.eyebrow}>{copy.how}</p><h2 id="how-title">{copy.howTitle}</h2>
        <ol className={styles.path}>{copy.steps.map((step,i) => <li key={step.title}><span className={styles.pathNum} aria-hidden="true">{i+1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
        <div className={styles.pathAction}><Link href="/apply" className={styles.primary}>{copy.join}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </section>
    </div></div>
    <section className={styles.events} aria-labelledby="events-title"><div className={styles.container}><p className={styles.eyebrow}>{copy.events}</p><h2 id="events-title">{copy.eventsTitle}</h2><div className="mt-8"><UpcomingEvents /></div></div></section>
    <div className={`${styles.container} ${styles.section}`}><EoaOverview /></div>
    {newsItems.length > 0 && <section className={`${styles.container} ${styles.news}`} aria-labelledby="news-title"><div className={styles.sectionHead}><div><p className={styles.eyebrow}>{copy.news}</p><h2 id="news-title">{copy.newsTitle}</h2></div><Link className={styles.textLink} href="/news">{copy.allNews}</Link></div><div className={styles.benefits}>{newsItems.slice(0,3).map(item => { const story = getLocalizedNewsContent(item, locale); return <article key={item.id}><p className={styles.eyebrow}>{categoryLabel(item.category, locale)}</p><h3><Link href={`/news/${item.slug}`}>{story.title}</Link></h3><p>{story.excerpt}</p></article> })}</div></section>}
    <WosoolBoard />
  </div></PublicLayout>
}
