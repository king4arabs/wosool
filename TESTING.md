# Testing

## Automated checks

CI also syntax-checks all PHP application/configuration/migration/route/test files. Integration regressions cover retired gateway writes, canonical `/EOA` discovery and `/dashboard/eoa` account routing, legacy data retention/ownership, isolated reviewer access, generic-admin bypass prevention and private data-rights requests. Browser/deployed-mail acceptance is a separate release requirement, not inferred from the unit suite.

From the repository root after local setup:

```bash
npm run verify
```

Set the frontend release environment from `frontend/.env.production.example` before `npm run verify`. For isolated local browser fixtures, build with `npm --prefix frontend run build:local` and two explicit loopback origins.

The command runs deployment/asset guard tests, environment-loader regression tests, ESLint, TypeScript, frontend regression tests, Laravel tests, the entrepreneur dataset validator, and both production builds. CI is defined in `.github/workflows/ci.yml`; workflows nested under `backend/.github/` are not executed by GitHub for this monorepo.

| Coverage | Purpose |
| --- | --- |
| Frontend session requests | CSRF cookie decoding/bootstrap, custom headers, same-origin token handling |
| Authentication navigation | Reject external, script, malformed, and looping redirects |
| Event dates | Expired/invalid dates, ongoing events, ordering, and timezone-independent boundaries |
| Backend authentication | Registration eligibility, login, role boundaries, account recovery and rate limiting |
| Password recovery | Real notification dispatch through the broker, frontend link origin, password validation, expired and single-use tokens |
| Public/member/admin API | Submission validation, profile/company ownership, event RSVP, program applications, settings, moderation and authorization |
| Dataset validation | Explicitly fictional entrepreneur profiles and avatar/data constraints |
| Public form errors | `/contact` and the sponsor inquiry form show Laravel 422 messages beside their fields without repeating them, keep other messages as one form message, and move focus to the first invalid field after client or server validation (`src/lib/form-errors.test.ts`) |
| Validation field names | `tests/Feature/ValidationLocaleTest.php`: every field sent by the EO Riyadh Accelerator eligibility, account, application and participant forms has an Arabic name in `lang/ar/validation.php`, so Arabic messages never print the snake_case key ("حقل privacy consent مطلوب."); `lang/en/validation.php` names the fields whose key reads badly in English ("annual revenue (USD)"); the shared `version` field is named "record version" / "إصدار السجل", because relationship, board, mentor-profile and readiness edits send it as well as applications |
| Error language | `src/lib/response.test.ts`: Laravel's built-in English messages ("Too Many Attempts.", "CSRF token mismatch.", "Unauthenticated.", "This action is unauthorized.") are replaced with copy in the page language; the API's own translated messages, field errors and the exact route-missing text the founder spotlight fallback relies on are kept; EOA forms show a failed connection and `sessionFetch`'s 15-second timeout (a `TimeoutError`, not a `TypeError`) in the page language instead of the browser's "Failed to fetch" or "signal timed out", and both messages ask the visitor to check whether a save went through before retrying |

The Laravel suite uses in-memory SQLite and the array mail driver. Notifications are faked in password tests; running the tests does not send user email. Positive member fixtures use `User::factory()->member()`; an ordinary factory user must remain forbidden from member endpoints.

Accessibility: `npm --prefix frontend run test:a11y:browser` (after a build) runs axe-core on every public page in Arabic and English at 390px and 1366px with the API blocked, and fails on serious or critical WCAG 2.1 A/AA violations or when a page does not show exactly one visible `<h1>` in that outage state (so loading, unavailable and error screens keep a page heading). CI runs it after the public-collection browser check. The QA crawl (`npm run qa:crawl`) runs the same axe check on every page it visits, including member and admin pages; set `QA_AXE=0` to skip it. axe finds only machine-detectable problems; the keyboard and screen-reader checks below remain manual. Moderate and minor axe findings (`landmark-unique`, `heading-order`, `image-redundant-alt`) do not fail these runs, so fixed cases are held by source tests in `frontend/src/lib/landmark-structure.test.ts`: the founder block of a profile card is not a landmark (each card is already an `<article>` named by its heading), the `/eoa` hero path card has its own `h2` before its step `h3`s, and the two founder carousels on `/founders` (featured and full directory) are named by their own section titles (`founderRailLabels` in `src/lib/founder-window.ts`), the full `/startups` directory has a visually hidden `h2` between its `h1` and the company card `h3`s, each partner logo marquee link is named once by its visible organization name (the logo is `decorative`, with no `aria-label` on the link), and the card titles on `/eoa/about` and `/eoa/contact` are `h2`s (`.eoa-card-title`) because they follow the page `h1` directly, and the Wosool logo in the header, footer and admin sidebar names its link in the page language through `wosoolLogoAlt` (`src/lib/wosool-brand.ts`), with no separate `aria-label` on the link.

The production dependency checks are:

```bash
npm --prefix frontend audit --omit=dev --audit-level=high
composer --working-dir=backend audit
npm --prefix backend audit --audit-level=high
```

## Manual release checks

- Public homepage and content links at mobile, tablet and desktop widths.
- Arabic/English navigation, RTL/LTR alignment, keyboard-only use, focus visibility, Escape to close the mobile menu, and reduced-motion settings.
- Application/contact validation errors preserve entered data and never claim success when the API fails.
- A real staging account can log in, navigate, log out, request a reset email, and use that link once.
- Upcoming/past event dates use Riyadh time; registration is rejected after the event ends.
- Backend API outage gives an actionable event error/empty state and does not create fictional homepage membership evidence.
- Canonical URLs, crawler exclusions, sitemap, and production asset delivery.

Build and unit-test success do not establish browser rendering quality, actual SMTP delivery, or successful production deployment. Record those checks separately.

## EO Accelerator regression coverage

`AcceleratorGatewayTest` covers verified account creation, signed account-bound/expiring verification, private server-saved drafts and revision conflicts, complete review/information-request/onboarding lifecycle, assigned reviewer and final-decision boundaries, cohort isolation, configured eligibility, import preview/idempotency/editorial locks, partner approval, public resource privacy, privacy request handling, private cache headers/readiness, participant resources/mentors/milestones/attendance, notification completed-delivery deduplication and paused intake. Tests use in-memory SQLite with notification/mail fakes or mocks; no real applicant email is sent.

Frontend gateway tests validate signed verification path handling. See [the release report](docs/EO_ACCELERATOR_RELEASE_2026-10-08.md) for actual results and [browser acceptance](docs/ACCELERATOR_OPERATIONS.md#browser-acceptance-gate) for the remaining hosted visual/email checks.
## EO Accelerator

`backend/tests/Feature/EoaPlatformTest.php` exercises verification/signature expiry, network isolation, private/versioned/encrypted drafts, required evidence and consent, scoped document/reviewer access, decisions and notifications, onboarding and official/fee confirmation, coach/cohort isolation, privacy/publication approvals, operational edits and inquiry handling. `frontend/src/lib/eoa.test.ts` checks USD/SAR eligibility boundaries, including the incorrect SAR250,000 equivalence and the US$1m progression boundary. It also checks that `/eoa/account` shows each notification for the three workflow events (`submitted`, `review_updated`, `onboarding_updated`) in the reader's language only, through `eoaNotificationText`, rather than the mixed Arabic/English `message` the API stores; any other event keeps the stored text. `frontend/src/lib/eoa-policy.test.ts` checks that `/eoa/apply` says once that the intake is closed (`eoaApplyIntro`): a signed-out visitor sees only the "registration is not open" card, verified applicants see only their own draft notices, the general notice remains for unverified members and for signed-out visitors invited to create an account, and the page lead promises draft saving only while drafts can be saved.

See [the EOA verification matrix](docs/EOA.md#release-and-validation) for required browser, real mail, production-engine and deployment checks. API tests use faked notification delivery and SQLite; do not report them as live integration tests.

## October 9 reliability and track checks

`ChatReliabilityTest` covers newest-first pagination, inactive/closed-room writes, empty or privileged message types, cross-room references and broadcast failure after a successful save. `AdminMatchWorkflowTest` covers authorization, distinct active founders, duplicate proposals and audit logging. `EoaTracksAndRolesTest` covers administrator-only role management, verified accounts, role allowlisting/revocation, preserved community roles, active/program-scoped acceptance tracks and lead-only track publication. Complete EOA fixtures include a preferred track.

Frontend regressions cover one-time CSRF renewal, no automatic replay of failed writes and chat message deduplication. For browser acceptance, test `/dashboard/eoa` with an EOA-only account (the community dashboard API must not be required), save a preferred track, accept with a track as leadership, inspect the applicant dashboard, and grant/revoke a reviewer role as a platform administrator. Use fixture data or staging accounts, not production applicants.

## Hosting artifact checks

`npm --prefix frontend run test:hosting` verifies invalid release settings are rejected by the actual build entry point, Next.js environment precedence and expansion, and missing/redirected/HTML/empty assets are rejected. `npm --prefix frontend run smoke:hosting` starts the built application through its package start command and checks `/health`, `/`, `/eoa`, and every linked Next.js script/stylesheet. The isolated pnpm CI job runs the same checks using a clean frontend-only archive. The backend matrix also compiles configuration, route and view caches after its test suite.

### Public copy

The bilingual browser crawl (`cd frontend && npm run qa:crawl`) checks visible page text for internal AI/editorial notes and standalone pause or anti-scraping labels. Icon-only controls retain their accessible names. Signed-in pages require the existing QA account configuration. The matcher has coverage in `src/lib/public-presentation.test.ts`.

### English record text on Arabic pages

Programs, sponsors and events are often entered in English only. On an Arabic page that text inherits right-to-left direction, which moves punctuation and leading numbers to the wrong end ("6 weekly workshops" renders as "weekly workshops 6"). Card components wrap record text in `<bdi>` so the text takes its own direction while the card keeps the page's alignment. `src/lib/record-text-direction.test.ts` checks `ProgramCard`, `SponsorCard` and `EventCard`; extend it when another card prints record text. Detail pages that use `dir="auto"` on whole paragraphs are also correct.

Fields that ask for a visitor's own name, email, phone, organisation or password set an `autoComplete` token so browsers and password managers can fill them (WCAG 1.3.5). Email and phone inputs also set `dir="ltr"`. `src/lib/form-autocomplete.test.ts` scans every `.tsx` file outside `admin/`, finding fields by name, id suffix or type (including show/hide password toggles), and fails when such an input lacks either. A field that only shares the name, such as a cohort name, uses `autoComplete="off"`.

`cd frontend && node scripts/check-public-forms.mjs` (after `build:local`) checks that a rejected contact or sponsor form moves focus to the first invalid field with its message already rendered, and that event registration closes at the published end time. CI runs it in the frontend job. Remove the event part when that page is retired.

Pages opened from a personal emailed link (password reset, founder activation, newsletter confirm and unsubscribe) must not be indexed. `src/lib/single-use-link-metadata.test.ts` finds every public `page.tsx` that reads a link token or renders the recovery or activation form and fails unless its `page.tsx` or `layout.tsx` sets `robots: { index: false }`. The CI SEO smoke (`scripts/check-seo.mjs`) also checks the served `noindex` on `/reset-password`, `/activate-founder` and `/newsletter`.

`/newsletter` needs the `?confirm=<id>#token=…` or `?unsubscribe=<id>#token=…` link from an email. Without one it shows the signup form (`NewsletterSignup tone="light"`) instead of a button that can only fail. `src/lib/newsletter-link.test.ts` covers the link parser and that branch.

Prerendered HTML keeps its build date, so anything date-based must not be rendered during hydration: a mismatch throws React error #418. The footer copyright year comes from `useSyncExternalStore` with a `null` server snapshot; `src/lib/footer-year.test.ts` holds that, and `scripts/check-public-forms.mjs` (which fakes the browser clock) fails on such a mismatch.
