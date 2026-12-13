"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { api } from "./api"
import { useLocale } from "./locale"
import { beginCollection, collectionParamsKey, failCollection, initialCollection, receiveCollection, type Collection, type CollectionParams } from "./public-collection-state"

/** `enabled: false` holds the first request (the collection reports loading) until the caller is ready. */
export function usePublicCollection<T extends { id: string | number }>(path: string, perPage = 24, params: CollectionParams = {}, enabled = true, initialPage = 1, loadAll = false) {
  const { locale } = useLocale()
  const paramsKey = collectionParamsKey(params)
  const key = `${path}\u0000${locale}\u0000${perPage}\u0000${paramsKey}\u0000${initialPage}`
  const [stored, setState] = useState(() => initialCollection<T>(key))
  // Never render the previous resource/language while its replacement is loading.
  const state = stored.key === key ? stored : initialCollection<T>(key)
  const pending = useRef<AbortController | null>(null)
  const load = useCallback(async (page = initialPage) => {
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    setState(previous => beginCollection(previous.key === key ? previous : initialCollection<T>(key), page))
    try {
      const fetchPage = (page: number) => api.get<Collection<T>>(path, { params: { ...Object.fromEntries(new URLSearchParams(paramsKey)), page, per_page: perPage }, headers: { "X-Locale": locale }, signal: controller.signal })
      let response = await fetchPage(page)
      if (controller.signal.aborted) return
      if (!response || !Array.isArray(response.data)) throw new Error("Invalid public collection response")
      if (page === initialPage && page > 1 && response.data.length === 0 && response.meta?.last_page && response.meta.last_page < page) {
        page = 1
        response = await fetchPage(page)
        if (controller.signal.aborted) return
        if (!response || !Array.isArray(response.data)) throw new Error("Invalid public collection response")
      }
      setState(previous => previous.key === key ? receiveCollection(previous, response, page) : previous)
    } catch (error) {
      if (!controller.signal.aborted) setState(previous => previous.key === key ? failCollection(previous, error) : previous)
    }
  }, [path, locale, key, perPage, paramsKey, initialPage])
  useEffect(() => { if (!enabled) return; void load(); return () => pending.current?.abort() }, [load, enabled])
  useEffect(() => {
    if (enabled && loadAll && !state.loading && state.error === null && state.nextPage !== null) {
      void load(state.nextPage)
    }
  }, [enabled, loadAll, load, state.loading, state.error, state.nextPage])
  return { items: state.items, meta: state.meta, loading: state.loading, error: state.error, snapshotAllowed: state.snapshotAllowed, hasMore: state.nextPage !== null, retry: () => void load(state.failedPage), loadMore: () => { if (state.nextPage && !state.loading) void load(state.nextPage) } }
}
