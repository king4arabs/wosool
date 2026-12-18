"use client"

import { useEffect, useState, useSyncExternalStore } from "react"

/** Recheck expiry while a page/modal stays open and on return from a background tab. */
export function useEventNow() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const refresh = () => setNow(Date.now())
    const timer = window.setInterval(refresh, 1000)
    window.addEventListener("focus", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("focus", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [])
  return now
}

function subscribeToClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000)
  window.addEventListener("focus", onChange)
  document.addEventListener("visibilitychange", onChange)
  return () => {
    window.clearInterval(timer)
    window.removeEventListener("focus", onChange)
    document.removeEventListener("visibilitychange", onChange)
  }
}

/**
 * Whether a fixed instant has passed. Prerendered pages can be built before the instant and
 * opened after it, so the first client render matches the server HTML (false) and the real
 * value applies straight after hydration. Reading the clock during render breaks hydration.
 */
export function useHasPassed(instant: number): boolean {
  return useSyncExternalStore(subscribeToClock, () => Date.now() >= instant, () => false)
}
