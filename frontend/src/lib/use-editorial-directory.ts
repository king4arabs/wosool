import { useEffect, useState } from "react"
import type { FounderSpotlight } from "./founder-spotlight"

export function useEditorialDirectory(locale: "ar" | "en", enabled: boolean) {
  const [result, setResult] = useState<{ locale: string; data: FounderSpotlight[]; failed: boolean }>()
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    fetch(`/api/founder-cards/${locale}`, { signal: controller.signal, credentials: "omit" })
      .then(async response => {
        if (!response.ok) throw Error()
        const { data } = await response.json()
        if (!Array.isArray(data)) throw Error()
        if (!controller.signal.aborted) setResult({ locale, data, failed: false })
      }).catch(() => {
        if (!controller.signal.aborted) setResult({ locale, data: [], failed: true })
      })
    return () => controller.abort()
  }, [locale, enabled, attempt])
  const current = enabled && result?.locale === locale ? result : undefined
  return { data: current?.data ?? [], loading: enabled && !current, failed: current?.failed,
    retry: () => { setResult(undefined); setAttempt(n => n + 1) } }
}
