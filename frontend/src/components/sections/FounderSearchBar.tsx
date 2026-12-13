"use client"

import { useId, useRef, useState, type ReactNode } from "react"
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react"

export function FounderSearchBar({ ar, search, onSearch, label, active, reset, children }: {
  ar: boolean; search: string; onSearch: (value: string) => void
  label: string; active: boolean; reset: () => void; children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const filters = ar ? "الفلاتر" : "Filters"
  const clear = ar ? "مسح الفلاتر" : "Clear filters"
  const button = "inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
  return <div role="search" aria-label={label} className="my-5 min-w-0" onKeyDown={event => {
    if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus() }
  }}>
    <div className="flex min-w-0 items-center gap-2">
      <label className="flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 focus-within:outline-2 focus-within:outline-[var(--focus-ring)]">
        <Search size={18} aria-hidden className="shrink-0 text-[var(--text-muted)]" />
        <input ref={input} aria-label={label} type="search" maxLength={120} value={search} onChange={event => onSearch(event.target.value)}
          placeholder={ar ? "مؤسس أو شركة" : "Founder or company"} className="min-h-11 w-full min-w-0 bg-transparent text-base text-[var(--text)] outline-none" />
      </label>
      <button type="button" ref={toggle} aria-label={filters} title={filters} aria-expanded={open} aria-controls={panel}
        onClick={() => setOpen(!open)} className={button + " bg-[var(--action-bg)] text-[var(--on-dark)]"}>
        <SlidersHorizontal size={18} aria-hidden /><span className="hidden sm:inline">{filters}</span>
        {active && <span aria-hidden className="size-2 rounded-full bg-white" />}
      </button>
      <button type="button" aria-label={clear} title={clear} disabled={!active} onClick={() => { reset(); input.current?.focus() }}
        className={button + " border border-[var(--border)] text-[var(--link)] disabled:opacity-50"}>
        <RotateCcw size={18} aria-hidden /><span className="hidden md:inline">{clear}</span>
      </button>
    </div>
    <div id={panel} hidden={!open}>{open && children}</div>
  </div>
}
