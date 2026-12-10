import type { Metadata } from "next"

export const metadata: Metadata = {
 title: "EO Riyadh at a Glance | Visitor Center, Misk City",
 description: "Join EO Riyadh and EO Riyadh Accelerator on Saturday, December 19, 2026, from 2:30 PM at the Visitor Center, Misk City, Riyadh, for a winter afternoon of entrepreneurial conversations and networking. Advance RSVP and organizer approval required.",
 alternates: { canonical: "https://wosool.org/events/eo-riyadh-wow-2026" },
 openGraph: { title: "EO Riyadh at a Glance", description: "Connect. Discover. Inspire. Grow. | December 19, 2026 | Visitor Center, Misk City", url: "https://wosool.org/events/eo-riyadh-wow-2026", type: "website", images: [{ url: "https://wosool.org/events/wow-2026/share-misk-city.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Daytime rendering of Misk City, Riyadh, the venue of EO Riyadh at a Glance" }] },
 twitter: { card: "summary_large_image", title: "EO Riyadh at a Glance", description: "Connect. Discover. Inspire. Grow. | December 19, 2026 | Visitor Center, Misk City", images: ["https://wosool.org/events/wow-2026/share-misk-city.jpg"] },
}
export default function Layout({ children }: { children: React.ReactNode }) { return children }
