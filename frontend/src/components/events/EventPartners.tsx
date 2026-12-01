"use client"
import { useEffect, useRef, useState } from "react"
import { api } from "@/lib/api"
import { useLocale } from "@/lib/locale"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { BrandLogo } from "@/components/ui/BrandLogo"
import { brandLogoSource } from "@/lib/brand-logos"
import { acceleratorPartnerLogos } from "@/lib/partner-logos"
import { eventPartnersForDisplay, type EventPartner as Partner, type EventPartnerRoster } from "@/lib/event-partner-roster"

const reviewedPaths = new Set([
 ...acceleratorPartnerLogos.flatMap(p => p.logo_path ? [p.logo_path] : []),
 "/events/wow-2026/partners/picnic.png",
 "/events/wow-2026/partners/axn-events.png",
 "/events/wow-2026/partners/riyadh-golf-club.png",
])

function reviewedEventLogo(url: string): string | undefined {
 const source = brandLogoSource(url.startsWith("https://wosool.org/") ? url.slice("https://wosool.org".length) : url)
 return source && reviewedPaths.has(source) ? source : undefined
}
export function EventPartners({slug,showEmpty=false,fallbackPartners=[]}:{slug:string;showEmpty?:boolean;fallbackPartners?:Partner[]}) {
 const {locale}=useLocale()
 const ar=locale==="ar"
 const [response,setResponse]=useState<{slug:string;roster:EventPartnerRoster}|null>(null)
 const partners=eventPartnersForDisplay(response?.slug===slug?response.roster:null,fallbackPartners)
 const rail=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  let active=true
  const controller=new AbortController()
  api.get<{data:EventPartnerRoster}>(`/events/${encodeURIComponent(slug)}`,{signal:controller.signal,cache:"no-store"}).then(r=>{if(active&&r?.data)setResponse({slug,roster:r.data})}).catch(()=>{ /* Retain the approved fallback or last successful response. */ })
  return()=>{active=false;controller.abort()}
 },[slug])
 if(!partners.length&&!showEmpty)return null
 return <section id="partners" aria-labelledby="event-partners-title" className="mt-4 scroll-mt-28 border-t border-slate-200 bg-white px-4 py-8 sm:px-6 sm:py-10">
 <div className="mx-auto max-w-6xl">
 <h2 id="event-partners-title" className="text-center text-2xl font-extrabold text-indigo-950">{ar?"شركاؤنا":"Our Partners"}</h2>
 {partners.length?<div dir="ltr" className="mt-5 flex min-w-0 items-center gap-1.5 sm:gap-2">
 <button type="button" aria-label={ar?"السابق":"Previous logos"} onClick={()=>rail.current?.scrollBy({left:-240,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200"><ChevronLeft aria-hidden="true"/></button>
 <div ref={rail} dir="ltr" tabIndex={0} aria-label={ar?"شعارات الشركاء":"Partner logos"} className="grid min-w-0 flex-1 grid-flow-col grid-rows-1 auto-cols-[minmax(116px,1fr)] items-center snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain py-3 sm:gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
 {partners.map((p,i)=><div key={p.name+"-"+i} className="flex h-20 min-w-0 snap-center items-center justify-center rounded-xl border border-slate-200 bg-white p-2 sm:h-24 sm:p-2">
 {p.cta_link?.startsWith("https://")?<a href={p.cta_link} target="_blank" rel="noopener noreferrer" aria-label={p.name} className="flex h-full w-full items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"><PartnerLogo partner={p}/></a>:<PartnerLogo partner={p}/>}
 </div>)}
 </div>
 <button type="button" aria-label={ar?"التالي":"Next logos"} onClick={()=>rail.current?.scrollBy({left:240,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200"><ChevronRight aria-hidden="true"/></button>
 </div>:<div className="mt-4 text-center"><a href="mailto:info@wosool.org" className="inline-flex min-h-11 items-center rounded-xl border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-900">{ar?"استفسارات الشراكة":"Partnership enquiries"}</a></div>}
 </div></section>
}
function PartnerLogo({partner}:{partner:Partner}){
 const [failed,setFailed]=useState(false)
 const local = reviewedEventLogo(partner.logo_url)
 if(local) return <BrandLogo src={local} name={partner.name} loading="eager" />
 if(failed) return <span className="text-center text-sm font-semibold">{partner.name}</span>
 // Partner logos are external URLs entered by administrators; next/image would need every host allowlisted.
 // eslint-disable-next-line @next/next/no-img-element
 return <img src={partner.logo_url} alt={partner.name} loading="lazy" referrerPolicy="no-referrer" className="max-h-full max-w-full object-contain" onError={()=>setFailed(true)}/>
}
