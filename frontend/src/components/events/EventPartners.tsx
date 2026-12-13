"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useLocale } from "@/lib/locale"
import { PartnerCarousel } from "@/components/eoa/PartnerCarousel"
import { brandLogoSource } from "@/lib/brand-logos"
import { acceleratorPartnerLogos } from "@/lib/partner-logos"
import { eventPartnersForDisplay, type EventPartner as Partner, type EventPartnerRoster } from "@/lib/event-partner-roster"

const reviewedPaths = new Set([
 ...acceleratorPartnerLogos.flatMap(p => p.logo_path ? [p.logo_path] : []),
 "/events/wow-2026/partners/picnic.png",
 "/events/wow-2026/partners/axn-events.png",
 "/events/wow-2026/partners/misk-city.webp",
])

function reviewedEventLogo(url: string): string | undefined {
 const source = brandLogoSource(url.startsWith("https://wosool.org/") ? url.slice("https://wosool.org".length) : url)
 // Existing event records still reference the previous city artwork.
 if (source === "/events/wow-2026/partners/misk-city.png") return "/events/wow-2026/partners/misk-city.webp"
 return source && reviewedPaths.has(source) ? source : undefined
}

export function EventPartners({slug,showEmpty=false,fallbackPartners=[]}:{slug:string;showEmpty?:boolean;fallbackPartners?:Partner[]}) {
 const {locale}=useLocale()
 const ar=locale==="ar"
 const [response,setResponse]=useState<{slug:string;roster:EventPartnerRoster}|null>(null)
 const partners=eventPartnersForDisplay(response?.slug===slug?response.roster:null,fallbackPartners)
 useEffect(()=>{
  let active=true
  const controller=new AbortController()
  api.get<{data:EventPartnerRoster}>(`/events/${encodeURIComponent(slug)}`,{signal:controller.signal,cache:"no-store"}).then(r=>{if(active&&r?.data)setResponse({slug,roster:r.data})}).catch(()=>{ /* Retain the approved fallback or last successful response. */ })
  return()=>{active=false;controller.abort()}
 },[slug])
 if(!partners.length&&!showEmpty)return null
 const logos=partners.map(partner=>({
  id:partner.logo_url,
  name_ar:partner.name,
  name_en:partner.name,
  logo_path:reviewedEventLogo(partner.logo_url) ?? partner.logo_url,
  website:partner.cta_link?.startsWith("https://") ? partner.cta_link : undefined,
 }))
 return <PartnerCarousel partners={logos} ar={ar} includeEo={false} heading={ar?"شركاؤنا":"Our Partners"} headingId="event-partners-title" sectionId="partners" logoStripOnly />
}
