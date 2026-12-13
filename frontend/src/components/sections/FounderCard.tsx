"use client"

import type { ReactNode } from "react"
import type { Founder } from "@/types"
import { publicWebsite } from "@/lib/community-display"
import { useLocale } from "@/lib/locale"
import { ProfileCard } from "./ProfileCard"
import { founderCountry, isDirectoryRecordVisible } from '@/lib/directory-geography'
import { communityEngagement } from '@/lib/founder-engagement'

export type FounderCardProfile = Founder & { externalProfileOnly?: boolean; sourceUrl?: string }

export function FounderCard({
  founder,
  actions,
  layout = "carousel",
}: {
  founder: FounderCardProfile
  actions?: ReactNode
  layout?: "grid" | "carousel"
}) {
  const company = founder.primaryCompany
  const { locale } = useLocale()
  const external = founder.externalProfileOnly === true
  const website = publicWebsite(company?.website)
  if (!isDirectoryRecordVisible(founder)) return null

  return (
    <ProfileCard
      variant="founder"
      layout={layout}
      data={{
        company: company?.name || founder.companyName,
        logo: company?.logoUrl,
        companyBrief: company?.description,
        website: company?.website,
        founder: founder.name,
        portrait: founder.avatarUrl,
        countryCode: founderCountry(founder),
        engagement: external ? undefined : communityEngagement(founder),
        role: founder.position,
        founderBrief: founder.bio || founder.tagline,
        location: company?.location || founder.location,
        sector: company?.sector || founder.sector,
        stage: company?.stage || founder.stage,
        foundedYear: company?.foundedYear || undefined,
        traction: company?.traction,
        profileVerified: founder.isVerified,
        founderHref: external ? publicWebsite(founder.sourceUrl) || website : `/founders/${encodeURIComponent(founder.slug)}`,
        href: !external && company?.slug ? `/founders/companies/${encodeURIComponent(company.slug)}` : undefined,
        sources: founder.sourceUrls ?? (founder.sourceUrl ? [founder.sourceUrl] : undefined),
        reviewedAt: founder.sourceReviewedAt,
        signals: founder.activationStatus === 'active' ? [{label: locale === 'ar' ? 'عضو نشط' : 'Active member', tone: 'success'}] : undefined,
        founderSocials: [
          { label: "LinkedIn", url: founder.linkedinUrl ?? "" },
          { label: "X", url: founder.twitterUrl ?? "" },
        ].filter((social) => social.url),
        actions: actions || (external && website ? <a href={website} target="_blank" rel="noopener noreferrer">{locale === 'ar' ? 'اكتشف الشركة' : 'Explore company'}</a> : undefined),
      }}
    />
  )
}
