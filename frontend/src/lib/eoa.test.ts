import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { eligibility, eoaNotificationText } from './eoa'
test('EO eligibility uses USD, explicit SAR conversion and a separate membership boundary', () => {
  assert.equal(eligibility(250000, 'USD', true), 'potential')
  assert.equal(eligibility(999999, 'USD', true), 'potential')
  assert.equal(eligibility(1000000, 'USD', true), 'membership')
  assert.equal(eligibility(250000, 'SAR', true), 'review')
  assert.equal(eligibility(937500, 'SAR', true), 'potential')
  assert.equal(eligibility(3750000, 'SAR', true), 'membership')
  assert.equal(eligibility(300000, 'USD', false), 'review')
  assert.equal(eligibility(Number.NaN, 'USD', true), 'invalid')
})

test('account notifications show copy in the reader language, not the stored mixed message', () => {
  const arabic = /[\u0600-\u06FF]/
  // The exact strings the API stores (backend Eoa ApplicationController, ReviewController, OperationsController).
  const stored = {
    submitted: 'Application received / تم استلام طلبك. Follow its progress in your account.',
    review_updated: 'Your application has an update / يوجد تحديث على طلبك. Open your account for details.',
    onboarding_updated: 'Your onboarding status has changed / تم تحديث حالة انضمامك.',
  }
  for (const [event, message] of Object.entries(stored)) {
    const ar = eoaNotificationText({ event, message }, true)
    const en = eoaNotificationText({ event, message }, false)
    assert.match(ar, arabic, event)
    assert.doesNotMatch(ar, /[A-Za-z]/, event)
    assert.doesNotMatch(en, arabic, event)
    assert.doesNotMatch(en, /\//, event)
  }
  assert.equal(eoaNotificationText({ event: 'custom', message: 'Kept as sent' }, true), 'Kept as sent')
  assert.equal(eoaNotificationText({ message: 'No event' }, false), 'No event')
  const account = readFileSync(new URL('../components/eoa/Account.tsx', import.meta.url), 'utf8')
  assert.match(account, /eoaNotificationText\(n, ar\)/)
  assert.doesNotMatch(account, /<p>\{n\.message\}<\/p>/)
})
