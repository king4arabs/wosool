import { useId, useMemo } from "react"
import { founderFields, type FounderDetails } from "@/lib/founder-filters"
import type { Founder } from "@/types"

export function FounderDetailFilters({ founders, value, onChange, ar }: {
  founders: Founder[]
  value: FounderDetails
  onChange: (next: FounderDetails) => void
  ar: boolean
}) {
  const id = useId()
  const choices = useMemo(() => {
    const fields = founders.map(founderFields)
    const options = (key: keyof ReturnType<typeof founderFields>) => Array.from(new Set(fields.flatMap(item => item[key])
      .filter((text): text is string => Boolean(text?.trim())))).sort((a, b) => a.localeCompare(b, ar ? "ar" : "en"))
    return { company: options("company"), role: options("role"), location: options("location") }
  }, [founders, ar])
  const labels = ar ? { company: "اسم الشركة", role: "المنصب", location: "المدينة أو الدولة" }
    : { company: "Company name", role: "Role", location: "City or country" }
  return <div className="grid w-full min-w-0 basis-full gap-3 sm:grid-cols-3">
    {(["company", "role", "location"] as const).map(key => <label key={key} className="grid min-w-0 gap-2 text-xs font-bold text-[var(--text)]">
      <span>{labels[key]}</span>
      <input type="text" autoComplete="off" list={id + key} maxLength={120} value={value[key]}
        placeholder={ar ? "الكل" : "Any"} onChange={event => onChange({ ...value, [key]: event.target.value })}
        className="min-h-12 w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-base font-normal focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]" />
      <datalist id={id + key}>{choices[key].map(option => <option key={option} value={option} />)}</datalist>
    </label>)}
    <label className="grid min-w-0 gap-2 text-xs font-bold">
      {ar ? "التحقق" : "Verification"}
      <select className="min-h-12 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-base font-normal" value={value.verified ?? ""} onChange={event => onChange({ ...value, verified: event.target.value })}>
        <option value="">{ar ? "الكل" : "All profiles"}</option>
        <option value="yes">{ar ? "الموثقون فقط" : "Verified only"}</option>
      </select>
    </label>
    <label className="grid min-w-0 gap-2 text-xs font-bold">
      {ar ? "الحد الأدنى للتفاعل الفعلي خلال ٩٠ يومًا" : "Minimum measured engagement · 90 days"}
      <select className="min-h-12 w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-base font-normal" value={value.minimum ?? ""} onChange={event => onChange({ ...value, minimum: event.target.value })}>
        <option value="">{ar ? "بلا حد أدنى" : "No minimum"}</option>
        {[50, 60, 70, 80, 90, 100].map(score => <option key={score} value={score}>{score} / 100</option>)}
      </select>
    </label>
  </div>
}
