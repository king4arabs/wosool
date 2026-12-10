import type { Metadata } from "next"

// Confirmation and unsubscribe links are single-use and personal: keep them out of search results
// and do not pass the subscription id to the next site in the Referer header.
export const metadata: Metadata = {
  title: "تأكيد أو إلغاء النشرة | Newsletter subscription",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
}

export default function Layout({ children }: { children: React.ReactNode }) { return children }
