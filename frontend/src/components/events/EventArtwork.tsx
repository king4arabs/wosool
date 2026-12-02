"use client"

import Image from "next/image"
import { CalendarDays, Globe2, MoonStar, Video } from "lucide-react"
import { useState, type ReactNode } from "react"
import { eventArtworkSources, eventTone, type ArtworkSubject } from "@/lib/event-artwork"
import styles from "./EventArtwork.module.css"

type Props = ArtworkSubject & { className?: string; children?: ReactNode; priority?: boolean }

/** Decorative cover. The card's adjacent title, venue and category supply its accessible text. */
export function EventArtwork({ className, children, priority, ...subject }: Props) {
  const { kind, sources } = eventArtworkSources(subject)
  const [failed, setFailed] = useState<string[]>([])
  const art = sources.find(({ src }) => !failed.includes(src))
  const Icon = kind === "international" || kind === "ecosystem" ? Globe2 : kind === "break" ? MoonStar : kind === "online" ? Video : CalendarDays

  return <div className={`${styles.frame} ${className ?? "h-36"}`} data-tone={eventTone(kind)} data-mode={art?.mode ?? "symbol"}>
    {art ? <Image
      key={art.src}
      src={art.src}
      alt=""
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
      className={styles.image}
      unoptimized
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailed(previous => [...previous, art.src])}
    /> : <Icon aria-hidden="true" className={styles.symbol} strokeWidth={1.3} />}
    {children && <div className={styles.overlay}>{children}</div>}
  </div>
}
