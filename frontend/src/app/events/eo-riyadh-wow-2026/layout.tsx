import type { Metadata } from "next"

export const metadata: Metadata = {
 title: "EO Riyadh at a Glance | Riyadh Golf Club",
 description: "Join EO Riyadh and EO Riyadh Accelerator on Friday, December 18, 2026, for golf, entrepreneurial conversations and networking in Riyadh. Advance RSVP and organizer approval required.",
 alternates: { canonical: "https://wosool.org/events/eo-riyadh-wow-2026" },
 openGraph: { title: "EO Riyadh at a Glance", description: "Connect. Discover. Inspire. Grow. | December 18, 2026 | Riyadh Golf Club", url: "https://wosool.org/events/eo-riyadh-wow-2026", type: "website", images: [{ url: "https://wosool.org/events/wow-2026/hero-golf-sunset.jpg", alt: "Golf-course sunset artwork for EO Riyadh at a Glance" }] },
}
export default function Layout({ children }: { children: React.ReactNode }) { return children }
