import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { footerPromotions, publicJourney, safeRedirect, workspacePath } from './navigation'

test('authentication only redirects to local application routes', () => {
  assert.equal(
    safeRedirect('/dashboard/events?view=upcoming#bookings'),
    '/dashboard/events?view=upcoming#bookings',
  )

  for (const path of [
    null,
    'https://example.com',
    '//example.com',
    '/\\example.com',
    'javascript:alert(1)',
    '/login',
    '/login?redirect=/dashboard',
    '/\n/evil.com',
  ]) {
    assert.equal(safeRedirect(path), '/dashboard', String(path))
  }
})

test('community and Accelerator navigation retain separate application and account paths', () => {
  for (const path of ['/', '/about', '/founders', '/events', '/EOAnother']) {
    assert.deepEqual(publicJourney(path), {
      isEoa: false,
      applyHref: '/apply',
      loginHref: '/login',
    })
  }

  for (const path of [
    '/eoa',
    '/eoa/about',
    '/eoa/apply',
    '/eoa/account',
    '/eoa',
    '/eoa/about',
  ]) {
    assert.deepEqual(publicJourney(path), {
      isEoa: true,
      applyHref: '/eoa/apply',
      loginHref: '/eoa/account?mode=login',
    })
  }
})

test('all Accelerator accounts return to the canonical workspace without granting admin access', () => {
  for (const role of [
    'eoa_applicant',
    'eoa_lead',
    'eoa_staff',
    'eoa_reviewer',
    'eoa_coach',
    'accelerator-reviewer',
  ]) {
    assert.equal(workspacePath({ roles: [role] }), '/dashboard/eoa')
  }

  assert.equal(
    workspacePath({ is_accelerator_applicant: true }),
    '/dashboard/eoa',
  )
  assert.equal(workspacePath({ roles: ['member'] }), '/dashboard')
  assert.equal(
    workspacePath({ roles: ['admin', 'eoa_applicant'] }),
    '/admin',
  )
  assert.equal(
    safeRedirect('//evil.test', workspacePath({ roles: ['eoa_applicant'] })),
    '/dashboard/eoa',
  )
})


test('pending community registrations resume onboarding until admin activation', () => {
  for (const registration_step of ['verify', 'profile', 'review']) assert.equal(workspacePath({ registration_step }), '/onboarding')
  assert.equal(workspacePath({ registration_step: 'active' }), '/dashboard')
})

test('the footer does not repeat the page\'s own task', () => {
  for (const path of ['/apply', '/register', '/login', '/forgot-password', '/reset-password', '/verify-email', '/onboarding', '/activate-founder', '/Register/', '/reset-password/abc']) {
    assert.equal(footerPromotions(path).invitation, false, `${path} must not invite the visitor to join again`)
    assert.equal(footerPromotions(path).newsletter, true, `${path} keeps the newsletter signup`)
  }
  assert.deepEqual(footerPromotions('/newsletter'), { invitation: true, newsletter: false })
  assert.deepEqual(footerPromotions('/newsletter/'), { invitation: true, newsletter: false })
  for (const path of ['/', '/founders', '/news', '/contact', '/registered-companies', '/login-help']) {
    assert.deepEqual(footerPromotions(path), { invitation: true, newsletter: true }, path)
  }
  assert.deepEqual(footerPromotions('/eoa/apply'), { invitation: false, newsletter: true })
})

test('the footer gates both promotions through footerPromotions', () => {
  const footer = readFileSync(new URL('../components/layout/Footer.tsx', import.meta.url), 'utf8')
  assert.match(footer, /\{promotions\.newsletter && <NewsletterSignup \/>\}/)
  assert.match(footer, /\{promotions\.invitation && \(/)
})
