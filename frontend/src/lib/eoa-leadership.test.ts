import assert from 'node:assert/strict'
import test from 'node:test'
import { leadershipBoard, referenceBoard } from './eoa-leadership'

test('leadership uses the poster snapshot only until a live roster is available', () => {
  assert.equal(leadershipBoard().length, 11)
  assert.equal(leadershipBoard(null).length, 11)
  assert.deepEqual(leadershipBoard([]), [])
  const live = { ...referenceBoard[0], id: 75, name_en: 'Edited by the chapter' }
  assert.deepEqual(leadershipBoard([live]).map(member => member.name_en), ['Edited by the chapter'])
  assert.deepEqual(leadershipBoard([{ ...live, publication_status: 'draft' }]), [])
  assert.deepEqual(leadershipBoard([{ ...live, is_active: false }]), [])
})

test('the chair role upgrades the legacy label without mutating live editorial data', () => {
  const chair = referenceBoard.find(member => member.slug === 'mohammed-alsolami')!
  const legacy = { ...chair, position_en: 'Membership', position_ar: 'العضوية' }
  assert.equal(leadershipBoard([legacy])[0].position_en, 'Membership & Accelerator Chair')
  assert.equal(legacy.position_en, 'Membership')
  const changedRole = { ...chair, position_en: 'Chapter advisor' }
  assert.equal(leadershipBoard([changedRole])[0].position_en, 'Chapter advisor')
})

test('a live roster without the confirmed profiles of Mazin and Abdelrahman gets them from the snapshot', () => {
  for (const slug of ['mazin-alrukayani', 'abdelrahman-al-kuhaymi']) {
    const snapshot = referenceBoard.find(member => member.slug === slug)!
    const live = {
      ...snapshot, id: 900, company_name_en: null, company_name_ar: null, company_role_en: null,
      company_role_ar: null, company_url: null, twitter_url: '',
    }
    const [shown] = leadershipBoard([live])
    for (const field of ['company_name_en', 'company_name_ar', 'company_role_en', 'company_role_ar', 'company_url', 'twitter_url'] as const) {
      assert.equal(shown[field], snapshot[field], `${slug} ${field}`)
    }
    assert.equal(shown.id, 900)
    assert.equal(live.company_role_en, null, 'the live record is not mutated')
  }
})

test('the snapshot never overrides chapter edits, another term or other members', () => {
  const mazin = referenceBoard.find(member => member.slug === 'mazin-alrukayani')!
  const edited = { ...mazin, company_role_en: 'Chapter-edited role', company_url: 'https://example.org/', twitter_url: null }
  const [shown] = leadershipBoard([edited])
  assert.equal(shown.company_role_en, 'Chapter-edited role')
  assert.equal(shown.company_url, 'https://example.org/')
  assert.equal(shown.twitter_url, mazin.twitter_url)

  const nextTerm = { ...mazin, board_term: '2027/28', company_role_en: null, twitter_url: null }
  assert.equal(leadershipBoard([nextTerm])[0].company_role_en, null)
  assert.equal(leadershipBoard([nextTerm])[0].twitter_url, null)

  const other = referenceBoard.find(member => member.slug === 'gilbert-rustom')!
  assert.equal(leadershipBoard([{ ...other, company_role_en: null }])[0].company_role_en, null)
})
