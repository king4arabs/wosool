"use client"

import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CircleHelp,
  Route,
  Users,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  MoveUpRight,
  Network,
  ShieldCheck,
  TrendingUp,
} from "lucide-react"
import { useLocale } from "@/lib/locale"
import { eoaIntakeAction } from "@/lib/eoa-policy"
import { programAvailability } from "@/lib/eoa"
import { EoaHeroMedia } from "./HeroMedia"
import { CohortModel } from './CohortModel'
import { EoaJourney } from "./Journey"
import { EoaLogo } from "./Logo"
import { EoaBoard } from "./Board"
import { leadershipBoard } from "@/lib/eoa-leadership"
import { EoaMentors } from "./Mentors"
import { EoGlobalNetwork } from "./GlobalNetwork"
import { EoaProgramDetails } from "./EoaProgramDetails"
import { EoaPillars } from "./Pillars"
import { Notice, PartnerStrip, useEoaProgram } from "./Shared"

export function EoaLanding() {
  const { locale } = useLocale()
  const ar = locale === "ar"
  const { program, failed, retry } = useEoaProgram()
  const availability = programAvailability(program, failed)
  const intake = eoaIntakeAction(availability === "open", ar)
  const shortcuts: [string, string, LucideIcon][] = [
    ["#pillars", ar ? "محاور التعلّم" : "Learning pillars", GraduationCap],
    ["#rhythm", ar ? "جدول التعلّم" : "Schedule", CalendarDays],
    ["#application-journey", ar ? "خطوات التقديم" : "Application steps", Route],
    ["#faq", ar ? "الأسئلة الشائعة" : "FAQ", CircleHelp],
    ["#board", ar ? "مجلس الإدارة" : "Board", Users],
  ]
  const Arrow = ar ? ArrowLeft : ArrowUpRight

  const metrics = ar
    ? [
        ["$250K–$999K", "نطاق الإيراد السنوي المستهدف"],
        ["4", "محاور للعمل على شركتك"],
        ["عامان", "منهج التعلم والنمو"],
        ["$1M+", "هدف الإيراد السنوي"],
      ]
    : [
        ["$250K–$999K", "Target annual revenue"],
        ["4", "Areas to work on"],
        ["2 years", "Learning and growth curriculum"],
        ["$1M+", "Annual revenue goal"],
      ]

  const valueCards: Array<{ icon: LucideIcon; title: string; body: string }> = ar
    ? [
        { icon: TrendingUp, title: "قرارات أوضح لشركتك", body: "اعرف ما تغيّره وكيف تقيس أثره." },
        { icon: Network, title: "مؤسسون يشاركونك التحديات", body: "ناقش التوظيف والسيولة والنمو مع أقرانك." },
        { icon: Globe2, title: "تجارب من شبكة EO", body: "استمع إلى مؤسسين من EO عند توفر الفرص." },
        { icon: ShieldCheck, title: "خبرة قابلة للتطبيق", body: "خذ من التجارب ما يناسب شركتك." },
      ]
    : [
        { icon: TrendingUp, title: "Clearer business decisions", body: "Know what to change and how to measure it." },
        { icon: Network, title: "Founders facing similar decisions", body: "Talk hiring, cash and growth with peers." },
        { icon: Globe2, title: "Experience from the EO network", body: "Hear from EO founders when opportunities open." },
        { icon: ShieldCheck, title: "Advice you can put to work", body: "Take what fits your company." },
      ]

  return (
    <div className="eoa">
      <section className="eoa-hero" aria-labelledby="eoa-hero-title">
        <EoaHeroMedia ar={ar} />
        <div className="eoa-container eoa-hero-shell">
          <div className="eoa-hero-grid">
            <div className="eoa-hero-copy">
              <div className="eoa-eyebrow"><span className="eoa-dot" />{ar ? "منظمة رواد الأعمال | EO الرياض" : "ENTREPRENEURS' ORGANIZATION | EO RIYADH"}</div>
              <EoaLogo className="eoa-hero-logo" inverse priority />
              <h1 id="eoa-hero-title" className="eoa-hero-title">
                {ar ? <><span>روّاد أعمال من الرياض.</span><span>علاقات عالمية.</span><span>نمو استثنائي.</span></> : <><span>Riyadh-based Founders.</span><span>Global Connections.</span><span>Extraordinary Growth.</span></>}
              </h1>
              <p className="eoa-hero-message">
                {ar
                  ? "اعمل على تحديات شركتك مع مؤسسين ومدرّبين من EO في أيام تعلّم ربع سنوية ولقاءات شهرية. يمتد المنهج لعامين وتُجدّد المشاركة سنويًا."
                  : "Work through business challenges with fellow founders and EO coaches at quarterly Learning Days and monthly accountability groups. The curriculum spans two years, with annual renewal."}
              </p>

              <div className="eoa-hero-join-row">
                <div className="eoa-actions">
                  <Link className="eoa-btn" href={intake.href}>{intake.label}<Arrow size={18} /></Link>
                  <Link className="eoa-btn eoa-btn-outline" href="/eoa/eligibility">{ar ? "الأهلية والرسوم" : "Eligibility & fees"}</Link>
                </div>
                <div className="eoa-secondary-links">
                  <Link className="eoa-text-link" href="/eoa/program">{ar ? "البرنامج" : "Program"}</Link>
                  <Link className="eoa-text-link" href="/eoa/perks">{ar ? "مزايا المشاركين" : "Participant perks"}</Link>
                  <a className="eoa-text-link" href="#faq">{ar ? "الأسئلة الشائعة" : "FAQ"}</a>
                </div>
              </div>

              <p className="eoa-hero-note" role="status" data-intake={availability}>
                {availability === "loading"
                  ? ar ? "جارٍ التحقق من حالة التقديم…" : "Checking application availability…"
                  : availability === "unavailable"
                    ? ar ? "تعذر التحقق من حالة التقديم." : "Application availability could not be verified."
                    : availability === "open"
                      ? ar ? "باب التقديم المحلي مفتوح." : "Local applications are open."
                      : ar ? "التقديم مغلق حاليًا. تواصل مع الفريق لمعرفة موعد الدفعة القادمة." : "Applications are closed. Contact the team for the next intake."}
              </p>
              {failed && <button type="button" className="eoa-btn eoa-btn-outline eoa-hero-retry" onClick={retry}>{ar ? "إعادة المحاولة" : "Try again"}</button>}
            </div>

            <aside className="eoa-path-card" aria-labelledby="eoa-path-title">
              <h2 id="eoa-path-title" className="sr-only">{ar ? "مسار نمو المؤسس" : "Founder growth path"}</h2>
              <div className="eoa-path-head"><strong>EO ACCELERATOR</strong><span>{ar ? "مسار المؤسس" : "THE FOUNDER PATH"}</span></div>
              <div className="eoa-growth-mark" aria-hidden="true"><MoveUpRight size={92} strokeWidth={1} /></div>
              {[
                [ar ? "ابنِ الأساس" : "Build your foundation", ar ? "النقد • الاستراتيجية" : "Cash • Strategy"],
                [ar ? "نمِّ قدراتك" : "Strengthen your leadership", ar ? "الأفراد • التنفيذ" : "People • Execution"],
                [ar ? "وسّع آفاقك" : "Grow your possibilities", ar ? "رحلة نحو جاهزية عضوية EO" : "A path toward EO membership readiness"],
              ].map(([title, body], index) => <div className="eoa-path-step" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></div>)}
              <div className="eoa-path-foot">{ar ? "من تحديات شركتك، إلى خطوات تجرّبها." : "BRING A CHALLENGE. LEAVE WITH A NEXT STEP."}</div>
            </aside>
          </div>

          <div role="group" className="eoa-hero-metrics" aria-label={ar ? "مؤشرات البرنامج" : "Program highlights"}>
            {metrics.map(([value, label]) => <div className="eoa-hero-metric" key={label}><strong dir="ltr">{value}</strong><span>{label}</span></div>)}
          </div>
        </div>
      </section>

      <nav className="eoa-container eoa-shortcuts" aria-label={ar ? "أقسام المسرّعة" : "Accelerator sections"}>
        {shortcuts.map(([href, label, Icon]) => <a key={href} href={href}><Icon aria-hidden="true" size={19} />{label}</a>)}
      </nav>

      <PartnerStrip program={program} />

      {(ar ? program?.public_message_ar : program?.public_message_en) && <div className="eoa-container"><Notice>{ar ? program?.public_message_ar : program?.public_message_en}</Notice></div>}

      <section className="eoa-section eoa-light" id="overview" aria-labelledby="eoa-overview-title">
        <div className="eoa-container">
          <div className="eoa-section-head">
            <div><span className="eoa-eyebrow">{ar ? "اعمل على شركتك، لا على أفكار مجردة" : "WORK ON THE BUSINESS YOU RUN"}</span><h2 id="eoa-overview-title">{ar ? "أحضر تحديات شركتك إلى الطاولة." : "Bring your business questions to the table."}</h2></div>
            <p>{ar ? "أحضر أسئلتك عن السيولة والفريق والتركيز، وجرّب الإجابات في شركتك." : "Bring your questions on cash, team and focus. Test the answers in your business."}</p>
          </div>
          <ul className="eoa-ig-values" role="list">
            {valueCards.map(({ icon: Icon, title, body }) => <li key={title}><span className="eoa-ig-icon" aria-hidden="true"><Icon size={24} /></span><div><h3>{title}</h3><p>{body}</p></div></li>)}
          </ul>
        </div>
      </section>

      <EoaPillars />

      <section className="eoa-section eoa-light" id="rhythm"><div className="eoa-container"><CohortModel ar={ar} /></div></section>
      <EoaJourney program={program} />

      <section className="eoa-section" id="about-eo" aria-labelledby="about-eo-title">
        <div className="eoa-container eoa-two-grid">
          <div>
            <span className="eoa-eyebrow">{ar ? 'مجتمع يجمعك بمن يفهم رحلتك' : 'PEOPLE WHO UNDERSTAND THE JOURNEY'}</span>
            <h2 id="about-eo-title">{ar ? 'عالم من الخبرات. مجتمعك في الرياض.' : 'A world of experience. Your community in Riyadh.'}</h2>
            <p>{ar ? 'تجمع منظمة رواد الأعمال EO أصحاب الشركات للتعلم من التجربة. وفرع الرياض مجتمعها المحلي المتصل بالشبكة العالمية.' : 'Entrepreneurs’ Organization brings business owners together to learn from experience. EO Riyadh is that community locally, connected to the global network.'}</p>
            <a className="eoa-text-link" href="https://eonetwork.org/" target="_blank" rel="noopener noreferrer">{ar ? 'اكتشف منظمة رواد الأعمال' : 'Explore Entrepreneurs’ Organization'} ↗</a>
          </div>
          <div className="eoa-card">
            <EoaLogo />
            <h3 className="eoa-space">{ar ? 'لا تحتاج إلى اتخاذ كل قرار وحدك.' : 'You don’t have to make every decision alone.'}</h3>
            <p>{ar ? 'شارك التجارب وراجع تقدم شركتك مع مؤسسين آخرين. ولعضوية EO متطلبات وقرار قبول مستقلان.' : 'Share experience and check progress with other founders. EO membership has its own requirements and admission process.'}</p>
            <a className="eoa-text-link" href="https://eoriyadh.org/" target="_blank" rel="noopener noreferrer">{ar ? 'تعرف على EO الرياض' : 'Meet EO Riyadh'} ↗</a>
          </div>
        </div>
      </section>

      <section className="eoa-section eoa-light" id="governance">
        <div className="eoa-container eoa-two-grid">
          <div>
            <span className="eoa-eyebrow">{ar ? "بقيادة المؤسسين" : "FOUNDER LED"}</span>
            <h2>{ar ? "محلي في جذوره.\nعالمي في علاقاته." : "Rooted in Riyadh.\nConnected to the world."}</h2>
            <p>{ar ? "يقود EO الرياض البرنامج، وتقدّم EO إطار التعلّم، ويدير وصول التقديم والمتابعة." : "EO Riyadh leads the program, EO provides the learning framework, and Wosool runs applications and follow-up."}</p>
            <Link className="eoa-text-link" href="/eoa/about">{ar ? "تعرف على البرنامج" : "Meet the program"}<Arrow size={18} /></Link>
          </div>
          <div className="eoa-card"><ol className="eoa-ig-roles" role="list">
            {([
              [Building2, ar ? "EO الرياض" : "EO Riyadh", ar ? "القيادة والحوكمة والقرارات المعتمدة." : "Leadership, governance and authorized decisions."],
              [GraduationCap, "EO Accelerator", ar ? "إطار التعلّم ومتطلبات البرنامج." : "Learning framework and program requirements."],
              [LayoutDashboard, ar ? "وصول" : "Wosool", ar ? "التقديم والتنسيق وخدمات المشاركين." : "Applications, coordination and participant services."],
            ] as Array<[LucideIcon, string, string]>).map(([Icon, name, body]) => <li key={name}><span className="eoa-ig-icon" aria-hidden="true"><Icon size={22} /></span><div><h3>{name}</h3><p>{body}</p></div></li>)}
          </ol></div>
        </div>
      </section>

      {!!program?.mentors?.length && <EoaMentors key={ar ? "ar" : "en"} mentors={program.mentors} ar={ar} compact />}
      <div className="eoa-container eoa-section"><EoGlobalNetwork key={ar ? "ar" : "en"} ar={ar} /></div>
      <EoaProgramDetails program={program} />
      <EoaBoard members={leadershipBoard(program?.board_members)} ar={ar} />

      <section className="eoa-section">
        <div className="eoa-container eoa-two-grid">
          <div><span className="eoa-eyebrow">{ar ? "قبل أن تتقدم" : "BEFORE YOU APPLY"}</span><h2>{ar ? "ابدأ بالأهلية.\nثم أخبرنا عن شركتك." : "Check the criteria.\nThen tell us about your business."}</h2></div>
          <div>
            <p>{ar ? "تحقق من الأهلية ثم جهّز طلبك. تراجع اللجنة جاهزية شركتك والتزامك." : "Check eligibility, then prepare your application. The committee reviews readiness and commitment."}</p>
            <div className="eoa-actions">
              <Link className="eoa-btn" href={intake.href}>{intake.label}<Arrow size={18} aria-hidden="true" /></Link>
              <Link className="eoa-text-link" href="/eoa/eligibility">{ar ? "الأهلية والرسوم" : "Eligibility & fees"}</Link>
            </div>
            <p className="eoa-muted">{ar ? "التقديم لا يضمن القبول أو عضوية EO. تُدار مناقشات الاستثمار بشكل مستقل عن البرنامج." : "Admission and EO membership require separate review. Investment discussions are independent of program participation."}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
