import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const arabic = readFileSync(new URL('../app/about/page.tsx', import.meta.url), 'utf8')
const english = readFileSync(new URL('../app/about/AboutEnglish.tsx', import.meta.url), 'utf8')

test('the Arabic and English About pages have the same sections', () => {
  const sections = (source: string) => source.match(/<section\b/g)?.length ?? 0
  assert.equal(sections(english), sections(arabic))
})

test('both About pages explain the gap, the membership steps and the governance commitments', () => {
  const headings = [
    { role: 'heading', en: 'The gap we work to close', ar: 'الفجوة التي نعمل على سدّها' },
    { role: 'heading', en: 'How the Wosool network works', ar: 'كيف تعمل شبكة وصول' },
    { role: 'heading', en: 'A community built on accountability', ar: 'مجتمع مبني على المساءلة' },
  ] as const
  for (const heading of headings) {
    assert.equal(heading.role, 'heading')
    assert.ok(arabic.includes(heading.ar), `Arabic About page is missing "${heading.ar}"`)
    assert.ok(english.includes(heading.en), `English About page is missing "${heading.en}"`)
  }
  assert.match(english, /never sold to third parties/)
})
