import type { Metadata } from "next"

// Confirmation and unsubscribe links from email: useful to people, not a search result.
export const metadata: Metadata = {
  title: "النشرة البريدية | Newsletter",
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
}

export default function Layout({ children }: { children: React.ReactNode }) { return children }
