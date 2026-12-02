'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import type { EoaPartner, Organization } from '@/lib/eoa'
import { eoaOrganizationIdentity, eoaOrganizationsForDiscovery, filterEoaOrganizations, type EoaOrganizationCategory, type EoaOrganizationRegion } from '@/lib/eoa-partner-discovery'
import { BrandLogo } from '@/components/ui/BrandLogo'
import styles from './PartnerExplorer.module.css'

const categories: { id: EoaOrganizationCategory | 'all'; ar: string; en: string }[] = [
  { id: 'all', ar: 'جميع الجهات', en: 'All organizations' },
  { id: 'government', ar: 'الجهات الحكومية', en: 'Government' },
  { id: 'bank', ar: 'البنوك', en: 'Banks' },
  { id: 'pif', ar: 'شركات الصندوق', en: 'PIF companies' },
  { id: 'university', ar: 'الجامعات', en: 'Universities' },
  { id: 'vc', ar: 'المستثمرون', en: 'Investors' },
  { id: 'listed', ar: 'الشركات المدرجة', en: 'Listed companies' },
  { id: 'additional', ar: 'جهات أخرى', en: 'Other organizations' },
]
const regions: { id: EoaOrganizationRegion | 'all'; ar: string; en: string }[] = [
  { id: 'all', ar: 'جميع المناطق', en: 'All regions' },
  { id: 'saudi', ar: 'السعودية', en: 'Saudi Arabia' },
  { id: 'gcc', ar: 'الخليج', en: 'GCC' },
  { id: 'mena', ar: 'الشرق الأوسط وشمال أفريقيا', en: 'MENA' },
  { id: 'world', ar: 'عالمي', en: 'Global' },
]
const pageSize = 12

/** An ecosystem directory is for discovery; it does not assert formal partnerships. */
export function EoaPartnerExplorer({ ar, published, confirmed }: {
  ar: boolean
  published: Organization[]
  confirmed: EoaPartner[]
}) {
  const [category, setCategory] = useState<EoaOrganizationCategory | 'all'>('all')
  const [region, setRegion] = useState<EoaOrganizationRegion | 'all'>('all')
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(pageSize)

  const [programOnly, setProgramOnly] = useState(false)
  const organizations = useMemo(() => {
    const all = eoaOrganizationsForDiscovery(published, confirmed)
    if (!programOnly) return all
    const publishedKeys = new Set(published.map(eoaOrganizationIdentity))
    return all.filter(item => publishedKeys.has(eoaOrganizationIdentity(item)))
  }, [published, confirmed, programOnly])
  const selected = filterEoaOrganizations(organizations, { category, region, query })
  const format = (value: number) => new Intl.NumberFormat(ar ? 'ar-u-nu-latn' : 'en').format(value)
  const clear = () => { setCategory('all'); setRegion('all'); setQuery(''); setProgramOnly(false); setVisibleCount(pageSize) }
  const labels = (item: { ar: string; en: string }) => ar ? item.ar : item.en

  return <div className={styles.root} data-eoa-partner-explorer>
    <div className={styles.filters} id="eoa-program-support-directory">
      <label className={styles.field}>
        {ar ? 'بحث' : 'Search'}
        <span className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <input type="search" value={query} onChange={event => { setQuery(event.target.value); setVisibleCount(pageSize) }} placeholder={ar ? 'اسم الجهة أو الخدمة' : 'Organization or service'} />
        </span>
      </label>
      <label className={styles.field}>{ar ? 'القطاع' : 'Sector'}
        <select value={category} onChange={event => { setCategory(event.target.value as typeof category); setVisibleCount(pageSize) }}>
          {categories.map(item => <option key={item.id} value={item.id}>{labels(item)}</option>)}
        </select>
      </label>
      <label className={styles.field}>{ar ? 'المنطقة' : 'Region'}
        <select value={region} onChange={event => { setRegion(event.target.value as typeof region); setVisibleCount(pageSize) }}>
          {regions.map(item => <option key={item.id} value={item.id}>{labels(item)}</option>)}
        </select>
      </label>
    </div>
    <label className={styles.publishedOnly}>
      <input type="checkbox" checked={programOnly} onChange={event => { setProgramOnly(event.target.checked); setVisibleCount(pageSize) }} />
      {ar ? 'الجهات المدرجة من فريق البرنامج فقط' : 'Only listings from the program team'}
    </label>
    <div className={styles.resultsHead}>
      <span role="status">{ar ? 'عدد الجهات' : 'Organizations'} · {format(selected.length)}</span>
      {(programOnly || category !== 'all' || region !== 'all' || query) && <button type="button" onClick={clear}>{ar ? 'مسح الفلاتر' : 'Clear filters'} <X size={15} aria-hidden="true" /></button>}
    </div>
    {selected.length === 0 && <p>{ar ? 'لا توجد جهات مطابقة.' : 'No matching organizations.'}</p>}
    <div className={styles.cards} data-eoa-directory>
      {selected.slice(0, visibleCount).map(item => <article key={eoaOrganizationIdentity(item)} className={styles.card}>
        <div className={styles.logoBox}><BrandLogo src={item.logo_path} name={ar ? item.name_ar : item.name_en} website={item.website} /></div>
        <div className={styles.cardBody}>
          <p className={styles.cardCategory}>{labels(categories.find(entry => entry.id === item.category) ?? categories[0])} · {labels(regions.find(entry => entry.id === item.region) ?? regions[0])}</p>
          <h3>{ar ? item.name_ar : item.name_en}</h3>
          {item.support_ar || item.support_en ? <p className={styles.cardSupport}>{ar ? item.support_ar || item.support_en : item.support_en || item.support_ar}</p> : null}
          {item.website && <a className={styles.website} href={item.website} target="_blank" rel="noopener noreferrer">{ar ? 'الموقع الرسمي' : 'Official website'} <ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
      </article>)}
    </div>
    {selected.length > visibleCount && <button type="button" className={styles.showMore} onClick={() => setVisibleCount(count => count + pageSize)}>
      {ar ? 'عرض المزيد من الجهات' : 'Show more organizations'} ({format(selected.length - visibleCount)})
    </button>}
  </div>
}
