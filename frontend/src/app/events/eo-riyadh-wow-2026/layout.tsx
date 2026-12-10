import type { Metadata } from "next"

export const metadata: Metadata = {
 title: "EO Riyadh at a Glance | Misk City, Hena Experience Center",
 description: "Join EO Riyadh and EO Riyadh Accelerator on Friday, December 18, 2026, from 4:00 PM at Hena Experience Center, Misk City, Riyadh, for a winter afternoon of entrepreneurial conversations, networking and dinner. Advance RSVP and organizer approval required.",
 alternates: { canonical: "https://wosool.org/events/eo-riyadh-wow-2026" },
 openGraph: { title: "EO Riyadh at a Glance", description: "Connect. Discover. Inspire. Grow. | December 18, 2026 | Misk City, Hena Experience Center", url: "https://wosool.org/events/eo-riyadh-wow-2026", type: "website", images: [{ url: "https://wosool.org/events/wow-2026/hero-winter-evening.jpg", width: 1600, height: 800, alt: "Illustrated winter-evening garden artwork for EO Riyadh at a Glance" }] },
}
export default function Layout({ children }: { children: React.ReactNode }) { return children }
