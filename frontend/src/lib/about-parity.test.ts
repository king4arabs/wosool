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
  for (const heading of ['الفجوة التي نعمل على سدّها', 'كيف تعمل شبكة وصول', 'مجتمع مبني على المساءلة']) {
    assert.ok(arabic.includes(heading), `Arabic About page is missing "${heading}"`)
  }
  for (const heading of ['The gap we work to close', 'How the Wosool network works', 'A community built on accountability']) {
    assert.ok(english.includes(heading), `English About page is missing "${heading}"`)
  }
  assert.match(english, /never sold to third parties/)
})
