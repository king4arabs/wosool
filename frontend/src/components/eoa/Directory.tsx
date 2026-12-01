'use client'

import { useCallback, useEffect, useState } from 'react'
import { api } from '@/lib/api'
import type { EoaPartner, Organization } from '@/lib/eoa'
import { Notice } from './Shared'
import { EoaPartnerExplorer } from './PartnerExplorer'

export function EoaDirectory({ ar, confirmed }: { ar: boolean; confirmed: EoaPartner[] }) {
  const [organizations, setOrganizations] = useState<Organization[]>([])
  const [failed, setFailed] = useState(false)
  const [loading, setLoading] = useState(true)
  const [attempt, setAttempt] = useState(0)
  const retry = useCallback(() => { setFailed(false); setLoading(true); setAttempt(value => value + 1) }, [])
  useEffect(() => {
    let active = true
    const controller = new AbortController()
    api.get<{ data: Organization[] }>('/eoa/directory', { signal: controller.signal })
      .then(result => { if (active) { setOrganizations(result.data); setLoading(false) } })
      .catch(() => { if (active) { setFailed(true); setLoading(false) } })
    return () => { active = false; controller.abort() }
  }, [attempt])

  return <>
    {loading && <Notice>{ar ? 'جارٍ تحميل الدليل…' : 'Loading directory…'}</Notice>}
    {failed && <Notice error>{ar ? 'تعذر تحميل الجهات المدرجة من فريق البرنامج.' : 'Program listings could not be loaded.'} <button type="button" className="eoa-text-link" onClick={retry}>{ar ? 'إعادة المحاولة' : 'Try again'}</button></Notice>}
    <EoaPartnerExplorer ar={ar} published={organizations} confirmed={confirmed} />
  </>
}
