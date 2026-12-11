'use client'
import Link from 'next/link'
import { CalendarDays, CalendarRange, DoorOpen, UsersRound } from 'lucide-react'

const icons = [CalendarRange, CalendarDays, UsersRound, DoorOpen]

export function CohortModel({ar}: {ar: boolean}) {
 const steps = ar ? [
  ['عامان','رحلة تعلم ونمو','النقد والاستراتيجية والأفراد والتنفيذ، بمشاركة وتجديد سنويين.'],
  ['ربع سنوي','أيام التعلم','أربعة أيام تعلم سنوياً مع أدوات تطبّقها في شركتك.'],
  ['شهرياً','مجموعات المساءلة','4–6 مشاركين مع مدرب عضو في EO، ساعتان إلى أربع شهرياً.'],
  ['عند التأهل','التقدم إلى EO','عند بلوغ متطلبات EO، تقدّم عبر إجراءات قبول الفرع المستقلة.']
 ] : [
  ['TWO YEARS','A learning and growth journey','Cash, Strategy, People and Execution, with annual participation and renewal.'],
  ['QUARTERLY','Learning Days','Four Learning Days a year, with tools to apply in your business.'],
  ['MONTHLY','Accountability groups','4–6 participants with an EO-member coach, two to four hours a month.'],
  ['WHEN QUALIFIED','Apply to EO','When you meet EO requirements, follow the chapter’s separate admission process.']
 ]
 return <section className="eoa-ig-rhythm-wrap" aria-label={ar?'رحلة التعلم والنمو':'Learning and growth journey'}>
  <ol className="eoa-ig-rhythm" role="list">{steps.map(([label,title,body],index)=>{ const Icon = icons[index]; return <li key={title}><span className="eoa-ig-node" aria-hidden="true"><Icon size={24} /></span><div><span className="eoa-eyebrow">{label}</span><h3>{title}</h3><p>{body}</p></div></li> })}</ol>
  <div className="eoa-ig-note"><p>{ar?'قد تُفتح دفعات كل ستة أشهر وفق مواعيد مؤكدة، ويبقى المنهج عامين. مراجعة التقدم ليست تخرجاً ولا عضوية في EO.':'Intakes may open every six months on confirmed dates; the curriculum stays two years. A progress review is not graduation or EO membership.'}</p><Link href="/eoa/alumni" className="eoa-text-link">{ar?'التخرج ومتابعة النمو':'Graduation and continued growth'} ↗</Link></div>
 </section>
}
