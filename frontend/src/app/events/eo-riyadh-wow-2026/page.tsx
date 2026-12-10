"use client"

import Link from "next/link"
import Image from "next/image"
import { CalendarDays, CalendarPlus, MessageCircle, Mail, Share2, Briefcase, MapPin, Clock, ArrowUpRight, Handshake } from "lucide-react"
import { EventPartners } from "@/components/events/EventPartners"
import { glanceEventPartners } from "@/lib/event-partner-roster"
import { WowWeather } from "@/components/events/WowWeather"
import { WowRegistration } from "@/components/events/WowRegistration"
import { EoaLogo } from "@/components/eoa/Logo"
import { PublicLayout } from "@/components/layout/PublicLayout"
import { useLocale } from "@/lib/locale"
import { glanceAgenda as agenda, type AgendaTone } from "@/lib/glance-agenda"
import { glanceSpeakers as speakers, glanceModerator as moderator, glanceThanks as thanks, glanceHostPartner as host, glancePanel as panel, glanceShortTalks as shortTalks, type GlanceShortTalk } from "@/lib/glance-speakers"

const eventUrl = "https://wosool.org/events/eo-riyadh-wow-2026"
const venueEn = "Visitor Center, Misk City"
const venueAr = "مركز الزوار، مدينة محمد بن سلمان غير الربحية (مدينة مسك)"
const map = "https://maps.app.goo.gl/ixQDoptVQPPJrTvn9"

const agendaStyles: Record<AgendaTone, {row:string; time:string; label:string; detail:string}> = {
 regular: {row:"bg-white border-s-slate-200",time:"text-indigo-800",label:"text-slate-800",detail:"text-slate-600"},
 welcome: {row:"bg-[#f4efe1] border-s-[#7a8450]",time:"text-[#4a5230]",label:"font-bold text-[#2f351d]",detail:"text-[#4a5230]"},
 maghrib: {row:"bg-teal-50 border-s-teal-500",time:"text-teal-900",label:"font-semibold text-teal-950",detail:"text-teal-900"},
 formal: {row:"bg-[#183a82] border-s-cyan-300",time:"text-cyan-100",label:"font-extrabold text-white",detail:"text-cyan-50"},
 isha: {row:"bg-violet-50 border-s-violet-500",time:"text-violet-900",label:"font-semibold text-violet-950",detail:"text-violet-900"},
 main: {row:"bg-[#4b2078] border-s-fuchsia-300",time:"text-fuchsia-100",label:"font-extrabold text-white",detail:"text-fuchsia-50"},
 dinner: {row:"bg-rose-50 border-s-rose-500",time:"text-rose-900",label:"font-bold text-rose-950",detail:"text-rose-900"},
}

/** One auto-moving row of short-talk cards. The second copy only fills the loop and is hidden from assistive technology. */
function ShortTalkRow({talks,direction,ar}:{talks:GlanceShortTalk[];direction:"left"|"right";ar:boolean}) {
 const cards=(copy:boolean)=><ul className="glance-talks-group" aria-hidden={copy||undefined}>{talks.map(t=><li key={t.slug} dir={ar?"rtl":"ltr"} className="flex w-[17.5rem] shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
  {t.image?<Image src={t.image} width={64} height={64} unoptimized alt={copy?"":(ar?t.nameAr:t.nameEn)} className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-[#d9b36a]"/>:<span aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-indigo-950 text-lg font-extrabold text-[#f1d9a0] ring-2 ring-[#d9b36a]">{t.initials}</span>}
  <div className="min-w-0"><p className="text-xs font-bold text-indigo-700">{ar?t.topicAr:t.topicEn}</p><p className="mt-0.5 break-words font-bold leading-snug text-indigo-950">{ar?t.nameAr:t.nameEn}</p><p className="mt-0.5 text-xs leading-5 text-slate-700">{ar?t.roleAr:t.roleEn}</p></div>
 </li>)}</ul>
 return <div className="glance-talks-window" tabIndex={0} aria-label={ar?"كلمات قصيرة، صف متحرك":"Short talks, moving row"}><div className={"glance-talks-track glance-talks-"+direction}>{cards(false)}{cards(true)}</div></div>
}

export default function WowEventPage() {
 const { locale } = useLocale()
 const ar = locale === "ar"
 const action = "inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-6 py-3 font-bold text-indigo-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
 return <PublicLayout><div dir={ar ? "rtl" : "ltr"} className="bg-[#f5f7fb]">
 <section aria-labelledby="wow-title" className="relative isolate overflow-hidden bg-[#161b11] px-4 py-10 text-white sm:px-6 sm:py-14 lg:py-20">
 <Image src="/events/wow-2026/hero-misk-city-day.jpg" alt="" fill preload unoptimized sizes="100vw" className="z-0 object-cover object-[58%_center] sm:object-center" />
 <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none" style={{background: `linear-gradient(${ar ? "270deg" : "90deg"}, rgba(18,22,13,.92) 0%, rgba(18,22,13,.70) 45%, rgba(18,22,13,.18) 100%), linear-gradient(0deg, rgba(18,22,13,.80), transparent 85%)`}} />
 <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2 bg-gradient-to-r from-[#7a8450] via-[#d9b36a] to-[#f3e3bd]"/>
 <div className="relative z-20 mx-auto max-w-6xl">
 <EoaLogo inverse priority className="mb-4" />
 <p className="text-xs font-semibold tracking-wide text-[#f3e3bd] sm:text-sm">{ar?"من تنظيم EO الرياض ومسرّعة EO":"EO Riyadh · EO Riyadh Accelerator"}</p>
 <h1 id="wow-title" className="mt-2 max-w-3xl text-[clamp(2rem,6vw,4.5rem)] font-extrabold leading-[1.12] tracking-tight">EO Riyadh <span className="text-[#e9c887]">at a Glance</span></h1>
 <p className="mt-3 text-base font-medium text-white sm:text-xl">{ar?"تواصل. اكتشف. ألهم. انطلق.":"Connect. Discover. Inspire. Grow."}</p>
 <dl className="mt-6 grid max-w-4xl gap-2 sm:grid-cols-3 sm:gap-3">
 {[
 {label:ar?"التاريخ":"Date",value:ar?"السبت، ١٩ ديسمبر ٢٠٢٦":"Saturday, December 19, 2026",Icon:CalendarDays},
 {label:ar?"الموقع":"Venue",value:ar?venueAr:venueEn,Icon:MapPin},
 {label:ar?"الوقت":"Hours",value:ar?"٢:٣٠ عصراً – ٦:٣٠ مساءً":"2:30 PM – 6:30 PM",Icon:Clock}
 ].map(({label,value,Icon})=><div key={label} className="min-w-0 rounded-xl border border-white/25 bg-[#12160d]/80 p-3"><dt className="flex items-center gap-2 text-xs font-medium text-[#f3e3bd]"><Icon size={18} aria-hidden="true"/>{label}</dt><dd className="mt-1 text-sm font-bold leading-snug sm:text-base">{value}</dd></div>)}
 </dl>
 <p className="mt-3 text-sm font-medium text-white">{ar?"البرنامج الرسمي: ٣:٠٠ عصراً – ٥:٠٠ مساءً":"Official program: 3:00 PM – 5:00 PM"}</p>
 <div className="mt-6 grid gap-2 sm:flex sm:flex-wrap sm:gap-3"><a className={action} href="#registration">{ar?"احجز مكانك":"Reserve your place"}</a><a className={action+" !border !border-white/40 !bg-[#12160d]/80 !text-white"} href={map} target="_blank" rel="noopener noreferrer">{ar?"الموقع والاتجاهات":"Location & directions"}</a></div>
 <p className="mt-3 text-xs leading-5 text-white sm:text-sm">{ar?"التسجيل المسبق وموافقة المنظمين مطلوبان.":"Advance RSVP and organizer approval required."}</p>
 </div></section>
 <section aria-labelledby="special-thanks" className="border-y border-[#d9b36a]/60 bg-gradient-to-b from-[#fbf6e9] to-[#f4ead0]"><div className="mx-auto max-w-6xl px-4 py-7 text-center sm:px-6 sm:py-9">
  <p className="inline-flex items-center gap-2 rounded-full border border-[#b98a2f]/50 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#6b4a0f]"><Handshake size={16} aria-hidden="true"/>{ar?"شراكة استراتيجية":"Strategic partnership"}</p>
  <h2 id="special-thanks" className="mt-3 text-2xl font-extrabold text-[#3a2a08] sm:text-3xl">{ar?"شكر خاص":"Special thanks"}</h2>
  <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-[#4d3a12] sm:text-base">{ar?"على الدعم الكبير والشراكة الاستراتيجية بين مسك و EO":"For the great support and the strategic partnership between Misk and EO"}</p>
  <ul className="mx-auto mt-5 grid max-w-3xl gap-3 sm:grid-cols-2">{thanks.map(t=><li key={t.nameEn} className="flex min-w-0 items-center gap-4 rounded-2xl border border-[#d9b36a] bg-white px-4 py-4 text-start shadow-sm"><Image src={t.image} width={88} height={88} unoptimized alt={ar?t.nameAr:t.nameEn} className="h-[5.5rem] w-[5.5rem] shrink-0 rounded-full object-cover ring-2 ring-[#d9b36a]"/><div className="min-w-0"><p className="break-words text-lg font-extrabold leading-snug text-[#2b1f06]">{ar?t.nameAr:t.nameEn}</p><p className="mt-1 text-sm leading-5 text-[#5a4516]">{ar?t.roleAr:t.roleEn}</p></div></li>)}</ul>
  <div className="mx-auto mt-6 max-w-3xl rounded-3xl border-2 border-[#d9b36a] bg-white px-5 py-6 shadow-md sm:px-8 sm:py-8">
   <p className="text-xs font-bold uppercase tracking-wide text-[#6b4a0f]">{ar?host.roleAr:host.roleEn}</p>
   <p className="mt-1 text-xl font-extrabold text-[#2b1f06] sm:text-2xl">{ar?host.nameAr:host.nameEn}</p>
   <Image src={host.logo} width={host.logoWidth} height={host.logoHeight} unoptimized alt={ar?host.logoAltAr:host.logoAltEn} className="mx-auto mt-4 h-auto w-full max-w-[26rem]"/>
  </div>
 </div></section>
 <nav aria-label={ar?"أقسام الفعالية":"Event sections"} className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto overscroll-x-contain px-4 py-2 text-sm font-semibold text-indigo-950 md:justify-center sm:gap-4">{[["agenda",ar?"البرنامج":"Agenda"],["speakers",ar?"المتحدثون":"Speakers"],["dress",ar?"الزي":"Dress code"],["weather",ar?"الطقس":"Weather"],["partners",ar?"الشركاء":"Partners"],["actions",ar?"المشاركة":"Share & save"],["registration",ar?"التسجيل":"Register"]].map(([id,label])=><a key={id} href={"#"+id} className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-lg px-3 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">{label}</a>)}</div></nav>
 <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
 <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"><div className="min-w-0">
 <a href={map} target="_blank" rel="noopener noreferrer" className="mb-7 flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-indigo-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
 <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-wide text-indigo-700">{ar?"الموقع":"Venue"}</p><p className="mt-1 font-bold text-indigo-950">{ar?venueAr:venueEn}</p><span className="mt-1 inline-flex items-center gap-1 text-sm text-slate-600">{ar?"الاتجاهات عبر خرائط Google":"Directions on Google Maps"}<ArrowUpRight size={15} aria-hidden="true"/></span></div>
 <Image src="/events/wow-2026/location.svg" width={80} height={80} alt={ar?"رمز الاستجابة السريعة للموقع":"Venue directions QR code"} className="h-20 w-20 shrink-0"/>
 </a>
 <h2 id="agenda" className="scroll-mt-28 text-2xl font-extrabold text-indigo-950">{ar?"برنامج الفعالية":"Event agenda"}</h2>
 <ol aria-labelledby="agenda" className="mt-4 divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">{agenda.map((item)=>{
  const style=agendaStyles[item.tone]
  return <li key={item.time} className={`grid min-w-0 gap-1 border-s-4 px-3 py-3.5 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-3 sm:px-4 ${style.row}`}>
   <span lang={ar?"ar":"en"} dir={ar?"rtl":"ltr"} className={`text-start text-sm font-bold tabular-nums ${style.time}`}>{ar?item.timeAr:item.time}</span>
   <div className="min-w-0"><span className={`block break-words text-sm leading-6 ${style.label}`}>{ar?item.ar:item.en}</span>{item.speakers&&<span className="mt-2 block rounded-lg border border-[#d9b36a]/70 bg-white/10 px-3 py-2"><span className={`block text-[11px] font-bold uppercase tracking-wide ${style.detail}`}>{ar?panel.labelAr:panel.labelEn}</span><span className="mt-0.5 block break-words text-sm font-extrabold leading-6 text-[#f1d9a0]">{ar?panel.titleAr:panel.titleEn}</span><span className={`mt-0.5 block text-xs leading-5 ${style.detail}`}>{ar?panel.subtitleAr:panel.subtitleEn}</span></span>}{item.detailEn&&<span className={`mt-2 block text-xs leading-5 ${style.detail}`}>{ar?item.detailAr:item.detailEn}</span>}
   {item.speakers&&<div className={`mt-2 text-xs leading-5 ${style.detail}`}><p><span className="font-bold">{ar?"مدير الجلسة:":"Moderator:"}</span> {ar?`${moderator.nameAr}، ${moderator.roleAr}`:`${moderator.nameEn}, ${moderator.roleEn}`}</p><p className="mt-1.5 font-bold">{ar?"المتحدثون:":"Speakers:"}</p><ul className="mt-1 list-disc space-y-0.5 ps-4">{speakers.map(s=><li key={s.slug}>{ar?`${s.nameAr}، ${s.roleAr}`:`${s.nameEn}, ${s.roleEn}`}</li>)}<li>{ar?"… وأعضاء EO":"… and EO Members"}</li></ul></div>}</div>
  </li>
 })}</ol>
 <p className="mt-2 text-xs text-slate-600">{ar?"الصلاة حسب التوقيت المحلي.":"Prayer times are local."}</p>
 <h2 id="speakers" className="mt-10 scroll-mt-28 text-2xl font-extrabold text-indigo-950">{ar?"المتحدثون":"Speakers"}</h2>
 <div className="mt-4 rounded-2xl border border-[#d9b36a] bg-indigo-950 px-5 py-5 shadow-sm">
  <p className="text-xs font-bold uppercase tracking-wide text-[#f1d9a0]">{ar?panel.labelAr:panel.labelEn}</p>
  <h3 className="mt-1 break-words text-xl font-extrabold leading-snug text-white sm:text-2xl">{ar?panel.titleAr:panel.titleEn}</h3>
  <p className="mt-2 text-sm leading-6 text-indigo-100">{ar?panel.subtitleAr:panel.subtitleEn}</p>
 </div>
 <ul aria-labelledby="speakers" className="mt-4 grid gap-3 sm:grid-cols-2">{speakers.map(s=><li key={s.slug} className="flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
  <Image src={s.image} width={96} height={96} unoptimized alt={ar?s.nameAr:s.nameEn} className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-[#d9b36a]"/>
  <div className="min-w-0"><h3 className="break-words font-bold leading-snug text-indigo-950">{ar?s.nameAr:s.nameEn}</h3><p className="mt-1 text-sm leading-5 text-slate-700">{ar?s.roleAr:s.roleEn}</p>
  <a dir="ltr" href={"https://x.com/"+s.xHandle} target="_blank" rel="noopener noreferrer" aria-label={(ar?s.nameAr+" على X":s.nameEn+" on X")} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-indigo-700 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">@{s.xHandle}</a></div>
 </li>)}</ul>
 <p className="mt-2 text-xs text-slate-600">{ar?"… وأعضاء EO":"… and EO Members"}</p>
 <h3 id="moderator" className="mt-6 text-lg font-extrabold text-indigo-950">{ar?"مدير الجلسة":"Moderator"}</h3>
 <div className="mt-3 flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:max-w-md">
  <Image src={moderator.image} width={96} height={96} unoptimized alt={ar?moderator.nameAr:moderator.nameEn} className="h-24 w-24 shrink-0 rounded-full object-cover object-top ring-2 ring-[#d9b36a]"/>
  <div className="min-w-0"><p className="break-words font-bold leading-snug text-indigo-950">{ar?moderator.nameAr:moderator.nameEn}</p><p className="mt-1 text-sm leading-5 text-slate-700">{ar?moderator.roleAr:moderator.roleEn}</p>
  <a dir="ltr" href={"https://x.com/"+moderator.xHandle} target="_blank" rel="noopener noreferrer" aria-label={(ar?moderator.nameAr+" على X":moderator.nameEn+" on X")} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-indigo-700 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">@{moderator.xHandle}</a></div>
 </div>
 <h2 id="short-talks" className="mt-10 scroll-mt-28 text-2xl font-extrabold text-indigo-950">{ar?"كلمات قصيرة":"Short talks"}</h2>
 <div className="mt-4 space-y-3" role="group" aria-labelledby="short-talks">
  <ShortTalkRow talks={shortTalks.slice(0,3)} direction="left" ar={ar}/>
  <ShortTalkRow talks={shortTalks.slice(3)} direction="right" ar={ar}/>
 </div>
 <h2 id="dress" className="mt-10 scroll-mt-28 text-2xl font-bold">{ar?"الزي المقترح للحضور الكرام":"Suggested attire for our guests"}</h2>
 <div className="mt-4 rounded-2xl border border-[#e3dcc6] bg-[#f8f4e8] p-4 sm:p-5">
 <p className="text-lg font-extrabold text-[#2f351d]">{ar?"أزياء شتوية أنيقة":"Smart Casual – Winter Attire"}</p>
 <p className="mt-1 text-sm leading-6 text-[#4a4f3a]">{ar?"ملابس أنيقة غير رسمية تناسب الأجواء الشتوية وطبيعة اللقاء.":"Elegant, comfortable winter clothing suitable for an entrepreneurial networking gathering."}</p>
 </div>
 <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
 {[
  {title: ar?"الرجال":"Men", items:[{label:ar?"أنيق غير رسمي":"Smart casual",x:0},{label:ar?"ثوب سعودي":"Saudi thobe",x:33.333}]},
  {title: ar?"النساء":"Women", items:[{label:ar?"أنيق غير رسمي":"Smart casual",x:66.667},{label:ar?"عباءة أنيقة":"Elegant abaya",x:100}]}
 ].map(group=><div key={group.title} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4"><h3 className="font-bold text-indigo-950">{group.title}</h3>
 <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">{group.items.map(item=><figure key={item.label} className="m-0 min-w-0 text-center">
 <div aria-hidden="true" className="mx-auto aspect-[37/66] w-full max-w-[120px] rounded-lg bg-[#091b49] bg-no-repeat" style={{backgroundImage:"url('/events/wow-2026/dress-winter.jpg')",backgroundSize:"400% 100%",backgroundPosition:`${item.x}% 0`}} />
 <figcaption className="mt-2 break-words text-xs font-semibold leading-snug text-slate-800">{item.label}</figcaption>
 </figure>)}</div></div>)}
 </div>
 <p className="mt-3 rounded-xl border border-[#e3dcc6] bg-[#f8f4e8] p-3 text-sm font-semibold leading-6 text-[#2f351d]">{ar?"يفضل ارتداء ملابس شتوية دافئة خلال الفترة المسائية.":"Warm winter clothing is recommended for the evening."}</p>
 <div id="weather" className="scroll-mt-28"><WowWeather /></div>
 </div><aside className="min-w-0 lg:sticky lg:top-24"><WowRegistration /></aside></div>
 <section id="actions" className="mt-10 scroll-mt-28 rounded-3xl bg-[#101e50] p-5 text-white sm:p-8"><h2 className="text-2xl font-bold">{ar?"احفظ وشارك الفعالية":"Save & share the event"}</h2><div className="mt-4 flex min-w-0 gap-2 overflow-x-auto overscroll-x-contain pb-2 sm:gap-3" aria-label={ar?"اختصارات حفظ ومشاركة الفعالية":"Event save and share shortcuts"}>{[
 {label:"Google",description:"Google Calendar",Icon:CalendarPlus,href:"https://calendar.google.com/calendar/render?action=TEMPLATE&text=EO%20Riyadh%20at%20a%20Glance&dates=20261219T113000Z%2F20261219T153000Z&location="+encodeURIComponent(venueEn+", Riyadh")+"&ctz=Asia%2FRiyadh&details="+encodeURIComponent(eventUrl)},
 {label:ar?"التقويم":"Calendar",description:ar?"تقويم Apple أو Outlook":"Apple or Outlook calendar",Icon:CalendarDays,href:"/events/wow-2026/event.ics"},
 {label:"WhatsApp",description:ar?"مشاركة عبر واتساب":"Share on WhatsApp",Icon:MessageCircle,href:"https://wa.me/?text="+encodeURIComponent("EO Riyadh at a Glance | "+eventUrl)},
 {label:"LinkedIn",description:ar?"مشاركة عبر LinkedIn":"Share on LinkedIn",Icon:Briefcase,href:"https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(eventUrl)},
 {label:"X",description:ar?"مشاركة عبر X":"Share on X",Icon:Share2,href:"https://twitter.com/intent/tweet?text="+encodeURIComponent("EO Riyadh at a Glance")+"&url="+encodeURIComponent(eventUrl)},
 {label:ar?"البريد":"Email",description:ar?"مشاركة الدعوة بالبريد الإلكتروني":"Share invitation by email",Icon:Mail,href:"mailto:?subject="+encodeURIComponent("EO Riyadh at a Glance")+"&body="+encodeURIComponent("Saturday, December 19, 2026 | 2:30 PM – 6:30 PM | "+venueEn+", Riyadh\n"+map+"\n"+eventUrl)}
 ].map(({label,description,Icon,href})=><a key={label} aria-label={label + " · " + description} title={description} className="flex min-h-16 min-w-[76px] flex-1 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-white/30 bg-white/10 px-2 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-cyan-300 sm:min-w-[90px]" href={href}><Icon size={21} aria-hidden="true"/><span>{label}</span></a>)}</div></section>
 <h2 className="mt-8 text-lg font-bold text-indigo-950">{ar?"مجتمعنا":"Our community"}</h2>
 <div className="mt-4 flex flex-wrap gap-4"><Link className="font-bold text-indigo-700 underline" href="/register">{ar?"التسجيل في وصول":"Join Wosool"}</Link><Link className="font-bold text-indigo-700 underline" href="/eoa/account">{ar?"حساب مسرّعة EO":"EO Accelerator account"}</Link><a className="font-bold text-indigo-700 underline" href="https://eonetwork.org/chapter/riyadh">EO Riyadh</a></div>
 <p className="mt-3 text-sm"><a className="font-medium text-indigo-700 underline" href="mailto:info@wosool.org">info@wosool.org</a></p>
 </section><EventPartners slug="eo-riyadh-wow-2026" showEmpty fallbackPartners={glanceEventPartners} /></div></PublicLayout>
}
