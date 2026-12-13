export type EventPartner = { name: string; logo_url: string; cta_link?: string | null }

export type EventPartnerRoster = {
  sponsor_partner_blocks?: EventPartner[] | null
  partner_roster_configured?: boolean
}

// The organizer explicitly requested these eight logos on this public event.
const localPartner = (name: string, path: string, cta_link: string): EventPartner => ({
  name, logo_url: 'https://wosool.org' + path, cta_link,
})

export const glanceEventPartners: EventPartner[] = [
  localPartner('LAMARKA', '/partners/lamarka.png', 'https://www.lamarka.com/'),
  localPartner('Misk Foundation', '/partners/misk.svg', 'https://misk.org.sa/en/'),
  localPartner('CODE by MCIT', '/partners/code.png', 'https://mcit.gov.sa/code'),
  localPartner('The Garage', '/partners/the-garage.png', 'https://thegarage.sa/'),
  localPartner('Monsha’at', '/partner-ecosystem/monshaat-official.png', 'https://www.monshaat.gov.sa/en'),
  localPartner('PICNIC', '/events/wow-2026/partners/picnic.png', 'https://picnic.sa/'),
  localPartner('AXN Events', '/events/wow-2026/partners/axn-events.png', 'https://www.weareaxn.com/'),
  localPartner('Mohammed Bin Salman Nonprofit City', '/events/wow-2026/partners/misk-city.webp', 'https://miskcity.sa/'),
]

export function eventPartnersForDisplay(
  roster: EventPartnerRoster | null | undefined,
  fallback: EventPartner[] = [],
): EventPartner[] {
  const published = Array.isArray(roster?.sponsor_partner_blocks)
    ? roster.sponsor_partner_blocks.filter(p => p && typeof p.name === 'string' && p.name.trim() &&
        typeof p.logo_url === 'string' && p.logo_url.startsWith('https://'))
    : []
  // A configured, deliberately empty roster must remain empty. Legacy APIs
  // without the configured flag still take precedence when they publish logos.
  if (roster?.partner_roster_configured === true || published.length) return published
  return fallback
}
