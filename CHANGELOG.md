## Nightly loop: the footer year and a way to subscribe from /newsletter — 2027-01-01

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) was green on all checks (backend on PHP 8.3, 8.4 and 8.5, frontend, pnpm install, production guardrails, Cloudflare Pages) and mergeable before this commit. The production monitor still fails every run with 14/19 probes (latest 00:33 UTC on 1 January): `/api/openapi.json` returns 404 and neither service reports a deployed revision. The homepage, `/eoa`, founder lookups, registration and newsletter routes pass. This is on the deployment side and needs a release from current source.
- **Fix: `/newsletter` without its email link is no longer a dead end.** Opened by hand, reloaded after a link was used (the page clears its URL) or from a cut-off link, the page showed only "Confirm subscription", which could only answer "Open the link from your email". The footer signup is hidden on this page, so there was no way to subscribe from it. The page now reads the link with `newsletterLink` (`frontend/src/lib/newsletter-link.ts`, which accepts only the 64-character tokens the API takes, and re-reads the link when its `#token` fragment changes) and, when there is none, says so and shows the signup form, with a pointer to the unsubscribe link in every newsletter email, in Arabic and English. `NewsletterSignup` gains a `light` tone for the white card; the footer version is unchanged. Links from the confirmation and newsletter emails work as before. Needs a frontend release.
- **CI fix and production bug: the footer year broke hydration on 1 January.** The footer printed `new Date().getFullYear()`. Pages are prerendered at build time, so after midnight on New Year's Eve their HTML still said "© 2026" while browsers rendered "© 2027", and React threw error #418 (text mismatch) on every page. That affects the live site now, because production was built in 2026. It showed up in CI as the frontend job's `check-public-forms.mjs` failing with "ar 390px: event page" after this PR's push. The server and the hydration pass now render no year, and the browser fills it in straight after hydration (`useSyncExternalStore` in `Footer.tsx`). A new `footer-year.test.ts` fails on the previous code. Needs a frontend release.
- **Tests:** `frontend/src/lib/newsletter-link.test.ts` covers valid and unusable links and the no-link page; its page cases fail on the previous code. [Testing](TESTING.md) updated.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14, frontend unit 579 before and 584 after, Laravel 446 tests / 4,351 assertions, lint, types and both builds). The full QA crawl on a loopback build before the change found 0 problems in 478 visits. An axe scan with moderate and best-practice rules on every signed-in page (admin, dashboard, review and EOA workspaces; Arabic and English at 1366px) found nothing. After the change, `/newsletter` was checked in a browser in Arabic and English at 390px and 1366px: without a link it shows the form, with a link it shows the confirm button, and both reach the local API. The live site could not be reached from this session. `npm audit --omit=dev` in `frontend/` still reports one moderate `semver` advisory under `sharp`; the high-level gate passes.

## Nightly loop: four `ws` advisories in the frontend production tree — 2026-12-31

- **CI fix (frontend audit gate, `main` and every branch):** `npm audit --omit=dev --audit-level=high` now fails on four high-severity advisories in `ws` 8.23.1, which reaches the site through `laravel-echo` → `socket.io-client` → `engine.io-client`: [GHSA-rx28-c24h-x234](https://github.com/advisories/GHSA-rx28-c24h-x234) and [GHSA-w7p6-25gg-jppr](https://github.com/advisories/GHSA-w7p6-25gg-jppr) (fixed in 8.23.2), and [GHSA-8862-65x6-997w](https://github.com/advisories/GHSA-8862-65x6-997w) and [GHSA-25qv-j4h4-x525](https://github.com/advisories/GHSA-25qv-j4h4-x525) (fixed in 8.23.4). The `ws` override is now 8.23.4 in `frontend/package.json` and both `pnpm-workspace.yaml` files; `frontend/package-lock.json`, `frontend/pnpm-lock.yaml` and `pnpm-lock.yaml` change only for `ws`. The Hostinger baseline is untouched. See [Dependency audit](docs/DEPENDENCY_AUDIT.md#patched-production-advisories-ws-8234-31-december-2026).
- **Checks (local, source only):** before the change, `npm run verify` passed with the production build values (production-ops 27, hosting 14, content 14 with 562 founders / 298 companies / 190 stories and 0 integrity problems, frontend unit 579, Laravel 446 tests / 4,351 assertions, lint, types and both builds), and the full QA crawl on a loopback build found 0 problems in 478 visits. After it: clean `npm ci`, the production audit gate passes, frozen pnpm 11.24.0 installs of both pnpm lockfiles resolve `ws@8.23.4`, and `npm run verify` passed again with the same counts. Laravel ran on PHP 8.3.6 with Composer scripts and the platform check skipped. The live site cannot be reached from this session. The production monitor still fails every run with 14/19 probes (latest 21:22 UTC on 30 December): `/api/openapi.json` returns 404 and neither service reports a release revision. Not deployed; this needs a normal frontend release.
- **Still open:** the frontend dev-only advisories (`cross-spawn` critical via `eslint`, `zod` and `js-yaml` high, `typescript-eslint` moderate) need a wider dev-tooling upgrade across all three locks and stay a separate change.

## Nightly loop: the Wosool logo named in the page language — 2026-12-30

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) was green on all checks (backend on PHP 8.3, 8.4 and 8.5, frontend, pnpm install, production guardrails, Cloudflare Pages) and mergeable before this commit. The production monitor still fails every run with 14/19 probes (latest 23:37 UTC on 29 December): `/api/openapi.json` returns 404 and neither service reports a frontend or backend release revision. Both need a normal release, not a code change.
- **Improvement: the Wosool logo is named in the page language.** On Arabic pages the header and footer home links carried an Arabic `aria-label` around a logo image named "Wosool — Founders to Founders", so image navigation in a screen reader read English. In the Arabic admin workspace the sidebar home link had no label of its own and was named only by that English alt text. `wosoolLogoAlt` (`frontend/src/lib/wosool-brand.ts`) now gives the logo «وصول — من مؤسس إلى مؤسس» or "Wosool — Founders to Founders", and the image names its link, so the header and footer links drop their separate `aria-label`. Checked in the browser: the header, footer and admin links and their images have the same name, in Arabic on Arabic pages and in English on English pages. Nothing changes on screen.
- **Tests:** a new `landmark-structure.test.ts` case fails on the previous code. [Testing](TESTING.md) updated.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14 with 562 founders / 298 companies / 190 stories and 0 integrity problems, frontend unit 578 before and 579 after, Laravel 446 tests / 4,351 assertions, lint, types and both builds). The full QA crawl on a loopback build before the change found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile); after it, a crawl of `/news`, `/contact`, `/founders` and `/admin/settings` found 0 problems in 34 visits, with no horizontal overflow on `/admin` at 1366px. Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts and the platform check skipped locally. The live site cannot be reached from this session; the monitor results above come from GitHub Actions. Not deployed: it needs a normal frontend release, and the Hostinger baseline is untouched.

## Nightly loop: one closed-intake message on /eoa/apply — 2026-12-29

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) was green on all checks (backend on PHP 8.3, 8.4 and 8.5, frontend, pnpm install, production guardrails, Cloudflare Pages) and mergeable before this commit. The production monitor still fails every run with 14/19 probes (latest 17:47 UTC on 28 December): `/api/openapi.json` returns 404 and neither service reports a frontend or backend release revision. Both need a normal release, not a code change.
- **Fix: `/eoa/apply` no longer repeats that the intake is closed, or promises draft saving while it is unavailable.** With the intake closed, a signed-out visitor saw the lead "Save each step and return to your application from any device.", then the notice "Applications are not currently open…", then a card headed "Registration is not open yet" with the same advice. A verified applicant could get the general notice and their own draft notice together. `eoaApplyIntro` (`frontend/src/lib/eoa-policy.ts`) now picks the lead and decides whether the general notice is needed. While drafts cannot be saved, the lead reads "When an intake opens, you can save each step here and finish your application from any device." / «عند فتح الدفعة، يمكنك حفظ كل خطوة هنا واستكمال طلبك من أي جهاز.». The general notice remains for members who have not verified their email and for signed-out visitors when registration is open but submissions are not, where nothing else on the page says so. No API, data or email change.
- **CI fix (backend, all PHP versions):** after tonight's push, `composer audit` failed every backend job on five advisories reported on 26–28 December. They affect `main` as well. `egulias/email-validator` 4.0.4 → **4.0.6** fixes three high-severity advisories: CRLF accepted after a domain literal or in a quoted local part or comment, which could reach SMTP commands ([GHSA-9h5m-6mj8-8r36](https://github.com/egulias/EmailValidator/security/advisories/GHSA-9h5m-6mj8-8r36), [GHSA-gqww-hx7q-rvqm](https://github.com/egulias/EmailValidator/security/advisories/GHSA-gqww-hx7q-rvqm)), and quadratic CPU time on long Unicode domain labels ([GHSA-8fc8-4g95-gg3h](https://github.com/egulias/EmailValidator/security/advisories/GHSA-8fc8-4g95-gg3h)). `league/commonmark` 2.11.1 → **2.12.0** fixes unlimited fetching in the Embed extension ([GHSA-5gh6-chcf-gvwv](https://github.com/thephpleague/commonmark/security/advisories/GHSA-5gh6-chcf-gvwv), medium; Wosool does not use that extension). `nette/utils` 4.1.5 → **4.1.7** fixes quadratic time in `Strings::toAscii()` / `webalize()` ([GHSA-hccp-p4jh-xqp3](https://github.com/nette/utils/security/advisories/GHSA-hccp-p4jh-xqp3), low). Each is the first fixed release. Packagist is not reachable from this session, so the `backend/composer.lock` entries were updated from the tagged sources (commits `521ea038`, `10aa7e58`, `08d39495`). The new requirements (`doctrine/lexer ^3.0.3`, `symfony/polyfill-intl-idn ^1.43`, PHP up to 8.6 for nette) are met by the versions already locked. `composer.json` is unchanged. commonmark 2.12.0 also changes some Markdown edge cases (emphasis next to tildes, autolinks before an unmatched `]`, smart quotes after `]` or `)`). `composer validate --strict`, `composer install` from the lock and the Laravel suite (446 / 4,351) pass. **The backend must be deployed for this to take effect.**
- **Tests:** a new `eoa-policy.test.ts` case covers each visitor state in both languages; it fails on the previous code. [Testing](TESTING.md) updated.
- **Left open:** the frontend development-dependency advisories noted on 28 December (`cross-spawn` via `eslint`, `zod` via `eslint-plugin-react-hooks`) are unchanged. Fixing them means updating the npm lock and both pnpm lockfiles, which should be a separate change.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14, frontend unit 577 before and 578 after, Laravel 446 tests / 4,351 assertions, lint, types and both builds). The full QA crawl on a loopback build before the change found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile); after it, the `/eoa` crawl found 0 problems in 76 visits, and `/eoa/apply` in Arabic and English at 390px and 1366px shows the new lead and one closed-intake card. Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts and the platform check skipped locally. The live site cannot be reached from this session; the monitor results above come from GitHub Actions. Not deployed: it needs a normal frontend release, and the Hostinger baseline is untouched.

## Nightly loop: Arabic field names in accelerator form errors — 2026-12-28

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) was green on all checks (backend on PHP 8.3, 8.4 and 8.5, frontend, pnpm install, production guardrails, Cloudflare Pages) and mergeable before this commit. The production monitor still fails every run with 14/19 probes (latest 23:51 UTC on 27 December): `/api/openapi.json` returns 404 and neither service reports a frontend or backend release revision. Both need a normal release, not a code change.
- **Fix: Arabic validation messages on the EO Riyadh Accelerator no longer print English field keys.** `lang/ar/validation.php` named 54 fields, none of them from the accelerator, so Laravel fell back to the snake_case key: an empty eligibility check returned «حقل annual revenue usd مطلوب.», registering without the privacy box «يجب قبول privacy consent.», and the application submit (`ApplicationRequest::fields(true)`, which the form shows as its first error) could say «يجب أن يكون حقل growth objectives 30 حرفًا على الأقل.». The Arabic file now names every field the eligibility, account, application, onboarding, progress, feedback and privacy-request forms send (37 entries, wording matched to the form labels where they exist). A new `lang/en/validation.php`, merged over Laravel's English messages, names the fields whose key reads badly in English, for example "The annual revenue (USD) field is required." instead of "The annual revenue usd field is required."
- **Tests:** a new `ValidationLocaleTest` case checks the Arabic and English messages from `/accelerator/eligibility` and `/eoa/auth/register` and that every accelerator field has an Arabic name; it fails on the previous code. [Testing](TESTING.md) updated.
- **Left open:** `npm audit` in `frontend/` reports a critical `cross-spawn` advisory (Windows-only command injection, via `eslint`) and a high `zod` advisory (via `eslint-plugin-react-hooks`). Both are lint-time development dependencies; the production audit CI runs (`npm audit --omit=dev --audit-level=high`) passes with one moderate `semver` finding under `sharp`. Not changed here because it means updating the npm and both pnpm lockfiles.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14, frontend unit 577, Laravel 445 tests / 4,342 assertions before and 446 / 4,351 after, lint, types and both builds). The full QA crawl on a loopback build found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile). Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts and the platform check skipped locally. The live site cannot be reached from this session; the monitor results above come from GitHub Actions. Not deployed: it needs a normal backend release, and the Hostinger baseline is untouched.

## Nightly loop: error messages in the page language — 2026-12-27

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) was green on all checks and mergeable before this commit. `npm run verify` passed with the production build values. The production monitor still fails every run with 14/19 probes (latest 00:47 UTC on 27 December): `/api/openapi.json` returns 404 and neither service reports a frontend or backend release revision. The homepage, `/eoa`, founder lookups, registration and newsletter routes pass. This is on the deployment side and needs a release from current source.
- **CI fix (backend, all PHP versions):** after tonight's push, `composer audit` failed every backend job on two new advisories in `nesbot/carbon` 3.15.2, reported on 26 December: quadratic CPU time in `Carbon::translateTimeString()` for long localized dates ([GHSA-5cvh-686p-h46c](https://github.com/CarbonPHP/carbon/security/advisories/GHSA-5cvh-686p-h46c), medium) and in `CarbonInterval::createFromFormat()` ([GHSA-3hfg-7jjg-93f8](https://github.com/CarbonPHP/carbon/security/advisories/GHSA-3hfg-7jjg-93f8), low). Both affect `main`. `backend/composer.lock` now pins 3.17.0 (tag commit `05dde16e`), the first fixed release, updated from the tagged source because Packagist is not reachable from this session. Its requirements are identical to 3.15.2 and `composer.json` is unchanged; the release also adds Arabic sub-second unit names. `composer validate --strict`, `composer install` from the lock and the Laravel suite (445 / 4,342) pass. **The backend must be deployed for this to take effect.**
- **Fix: Arabic pages no longer show Laravel's English error text.** Laravel's built-in messages for rate limits ("Too Many Attempts."), an expired CSRF token ("CSRF token mismatch."), a signed-out request ("Unauthenticated.") and a policy refusal ("This action is unauthorized.") are English whatever `X-Locale` says, and the API client passed them straight to the page. Checked against the local API: ten empty submissions to `/api/v1/contact` with `X-Locale: ar` return 422 in Arabic, the eleventh returns 429 "Too Many Attempts.". `apiErrorMessage` (`frontend/src/lib/response.ts`) now swaps exactly those four defaults for copy in the page language, in `api.ts` and `content-api.ts`. The API's own translated messages (for example the one-minute OTP resend wait), field errors, and the route-missing text the founder spotlight fallback depends on are kept. 5xx bodies were already hidden.
- **Fix: EOA forms show a failed connection in the page language.** The 16 EOA components that report errors through `errorText` (`frontend/src/lib/eoa.ts`, 41 call sites) printed the browser's own fetch error ("Failed to fetch", "Load failed") when the request never reached the API, and a mixed Arabic/English fallback otherwise. They now show "تعذر الاتصال بالخدمة. تحقق من اتصالك بالإنترنت ثم حاول مجددًا." / "Could not reach the service. Check your internet connection and try again." No API, data or email change.
- **Tests:** new `frontend/src/lib/response.test.ts` (3 cases, all fail on the previous code). [Testing](TESTING.md) updated.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14, frontend unit 574 before and 577 after, Laravel 445 tests / 4,342 assertions, lint, types and both builds). The full QA crawl on a loopback build before the change: 478 visits, 0 problems. After it: the crawl of `/contact`, `/eoa/contact`, `/eoa/apply` and `/login` (16 visits) found 0 problems, and `/eoa/contact` with a forced 429 and a dropped connection shows only page-language copy in Arabic and English at 390px and 1366px, with no horizontal overflow. The live site cannot be reached from this session. Not deployed; needs a normal frontend release. The Hostinger baseline is untouched.

## Nightly loop: EOA account notifications in one language — 2026-12-26

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) was green on all checks (backend on PHP 8.3, 8.4 and 8.5, frontend, pnpm install, production guardrails, Cloudflare Pages) and mergeable before this commit. The production monitor still fails every run with 14/19 probes (latest 22:54 UTC on 25 December): the homepage, `/eoa`, founder lookups, registration and newsletter routes pass; `/api/openapi.json` returns 404 and neither the frontend nor Laravel reports a release revision. That has been the case since `WOSOOL_REQUIRE_RELEASE_REVISIONS=1` was set on 16 December, and it needs a frontend and backend release with release identity configured, which this loop does not do.
- **Fix: notifications on `/eoa/account` are shown in the reader's language.** The API stores each accelerator notification as one mixed string, for example "Application received / تم استلام طلبك. Follow its progress in your account.", and the account page printed it as-is, so both the Arabic and English pages showed half of each language, with the Arabic and English runs reordered by the browser in right-to-left layout. The API already returns each notification's `event`, so `eoaNotificationText` in `frontend/src/lib/eoa.ts` now gives short Arabic or English copy for the three events the backend sends (`submitted`, `review_updated`, `onboarding_updated`); any other event still shows the stored text. No API, data or email change: the notification emails already had separate Arabic and English copy.
- **Tests:** a new case in `frontend/src/lib/eoa.test.ts` fails on the previous code. [Testing](TESTING.md) updated.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14 with 562 founders / 298 companies / 190 stories and 0 integrity problems, frontend unit 573 before and 574 after, Laravel 445 tests / 4,342 assertions, lint, types and both builds). The full QA crawl on a loopback build before the change found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile). After the change, with a local test applicant holding the three stored notifications: the `/eoa` routes crawled as visitor and applicant (82 visits, 0 problems), and a browser check of `/eoa/account` in Arabic and English at 390px and 1366px shows one language per page, the right direction, no horizontal overflow and no axe findings on the notifications card. Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts and the platform check skipped locally. The live site cannot be reached from this session; the monitor results above come from GitHub Actions. Not deployed: it needs a normal frontend release, and the Hostinger baseline is untouched.

## Nightly loop: card headings on /eoa/about and /eoa/contact — 2026-12-25

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) was green on all checks (backend on PHP 8.3, 8.4 and 8.5, frontend, pnpm install, production guardrails, Cloudflare Pages) before this commit. The hourly production monitor still fails every run (latest 22:53 UTC on 24 December): `/api/openapi.json` returns 404 and neither service reports a release revision. This is on the deployment side and needs a release from current source.
- **Improvement: heading order on two EO Riyadh Accelerator pages.** An axe scan with moderate rules on every `/eoa` section page, the record pages and the account forms (Arabic and English, 390px and 1366px), plus all member and admin pages at 390px (which the QA crawl checks on desktop only), found one problem: on `/eoa/about` and `/eoa/contact` the page `h1` was followed directly by a card title in an `h3` (axe `heading-order`). Those two card titles ("Learn from a founder who faced the same decision" / "تعلّم من مؤسس واجه القرار نفسه" and "Contact us" / "تواصل معنا") are now `h2`s with a new `.eoa-card-title` class that keeps the 22px card size. Nothing changes on screen: font size, margin, heading height and page height are identical before and after in both languages at both widths.
- **Tests:** a new `landmark-structure.test.ts` case fails on the previous code. [Testing](TESTING.md) updated.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14, frontend unit 572 before and 573 after, Laravel 445 tests / 4,342 assertions, lint, types and both builds). The full QA crawl on a loopback build before the change found 0 problems in 478 visits; after the change the `/eoa` crawl found 0 problems in 76 visits and the moderate axe scan of the 13 `/eoa` section pages found nothing. The live site could not be reached from this session. Not deployed; this needs a normal frontend release. The Hostinger baseline is untouched.

## Nightly loop: partner logo links named once on /partners — 2026-12-24

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) was green on all checks (backend on PHP 8.3, 8.4 and 8.5, frontend, pnpm install, production guardrails, Cloudflare Pages) and mergeable before this commit. The production monitor still fails every hourly run with 14/19 probes (latest 21:55 UTC on 23 December): the homepage, `/eoa`, founder lookups, registration and newsletter routes pass; `/api/openapi.json` returns 404 and neither service reports a deployed revision. Both need a release from the current source, not a code change.
- **Improvement: partner logo links on `/partners`.** The 23 December scan left `image-redundant-alt` open on the partner logo marquee. It reproduced on both marquees in Arabic and English at 390px and 1366px (79 nodes per page): each link carried the organization name three times, as its `aria-label`, the logo's alt text and the visible caption. `BrandLogo` now takes a `decorative` option that hides the logo from assistive technology, the marquee uses it, and the link drops its `aria-label`, so it is named once by the visible caption (for example, link "Impact46"). Nothing changes on screen, and other `BrandLogo` uses keep their alt text.
- **Tests:** a new `landmark-structure.test.ts` case fails on the previous code. [Testing](TESTING.md) updated.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14, frontend unit 571 before and 572 after, Laravel 445 tests / 4,342 assertions, lint, types and both builds). The QA crawl on a loopback build before the change found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile). After the change, axe (all rules, including minor) reports nothing on `/partners`, `/` and `/eoa` in Arabic and English at 390px and 1366px. Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts and the platform check skipped locally. The live site cannot be reached from this session; the monitor results above come from GitHub Actions. Not deployed: it needs a normal frontend release, and the Hostinger baseline is untouched.

## Nightly loop: heading order on the /startups directory — 2026-12-23

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27`; this pull request (#391) is mergeable. The production monitor still fails every hourly run with 14/19 probes (latest 01:19 UTC on 23 December): the homepage, `/eoa`, founder lookups, registration and newsletter routes pass; `/api/openapi.json` returns 404 and neither service reports a deployed revision. Both need a release from the current source, not a code change.
- **CI fix (backend, all PHP versions):** the backend `npm audit --audit-level=high` step began failing on 23 December on a new high-severity advisory in `axios` 1.20.0 ([GHSA-6746-99mh-37fc](https://github.com/advisories/GHSA-6746-99mh-37fc): an uncaught exception in fetch signal cleanup through a prototype-polluted `unsubscribe`). It affects `main` as well. `axios` is a development dependency of the Laravel Vite assets. `backend/package.json` now asks for `^1.22.0`, and `backend/package-lock.json` and the root `pnpm-lock.yaml` lock 1.22.0 (1.21.0 is the first patched release; 1.23.0 came out the day before). With it, `proxy-from-env` is no longer needed, and the root pnpm lock also moves `follow-redirects` to 1.16.3 and `hasown` to 2.0.4. `frontend/pnpm-lock.yaml`, the frontend packages and the Hostinger baseline are unchanged. `npm ci`, `npm audit` (0 vulnerabilities), the backend Vite build and `pnpm install --frozen-lockfile` pass.
- **Improvement: heading order on `/startups`.** A wider axe scan with moderate rules (21 more public pages, Arabic and English, 390px and 1366px) found one `heading-order` problem: on the full business directory the page heading is an `h1` and each company card title is an `h3`, so screen-reader heading navigation skipped a level. The card list now has a visually hidden `h2`, "Business directory results" / "نتائج دليل الشركات". The homepage preview already uses an `h2` and is unchanged. Nothing changes on screen.
- **Tests:** a new `landmark-structure.test.ts` case fails on the previous code. [Testing](TESTING.md) updated.
- **Left open:** the same scan reports `image-redundant-alt` (minor impact) on the `/partners` logo marquee, where each logo's alt text repeats its link's `aria-label`. The link name already overrides the image, so screen readers do not read it twice; it is not changed here.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14 with 562 founders / 298 companies / 190 stories and 0 integrity problems, frontend unit 570 before and 571 after, Laravel 445 tests / 4,342 assertions, lint, types and both builds). On a loopback build with the change, the QA crawl found 0 problems in 478 visits (392 visitor, 86 admin; Arabic and English, desktop and mobile), and axe with moderate rules reports nothing on `/startups` or `/` (before: `heading-order` on the first card). Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts skipped. The live site cannot be reached from this session. Not deployed: it needs a normal frontend release, and the Hostinger baseline is untouched.

## Nightly loop: unique names for the two founder carousels on /founders — 2026-12-22

- **Health check: nothing failing in the code.** `main` is unchanged at `240bbb27` and passed CI; this pull request (#391) passed CI on 21 December. The production monitor has failed every run on 21–22 December with 14/19 probes (latest 23:00 UTC on 21 December): the homepage, `/eoa`, founder lookups, registration and newsletter routes pass; `/api/openapi.json` returns 404 and neither service reports a deployed revision. Both need a release from the current source, not a code change.
- **CI fix (backend, all PHP versions):** `composer audit` began failing at 01:50 UTC on 22 December on a new medium-severity advisory in `league/commonmark` 2.10.12 ([GHSA-3jp3-hwvj-8g9p](https://github.com/thephpleague/commonmark/security/advisories/GHSA-3jp3-hwvj-8g9p)): about 32 KB of Markdown with many tables or a long repeated table-of-contents heading could use up a 128 MB memory limit. It affects `main` too. The lock now pins 2.11.1, the first fixed release (tag commit `8e4f4261`); Packagist is not reachable from this session, so the entry was updated from the tagged source, whose requirements are unchanged. `composer.json` is unchanged (Laravel requires `^2.8.1`). One behaviour change in 2.11.1: once the table-cell limit is reached, rows with missing cells are kept instead of being dropped. `composer install` from the lock and the Laravel suite (445 tests / 4,342 assertions) pass. **The backend must be deployed for this to take effect.**
- **Improvement: the founder carousels on `/founders` have their own names.** When the API returns featured founders, `/founders` shows two carousels, "Featured founders" and "All founders". Both regions were named "Founder card row. Use arrow keys to browse." (صف بطاقات المؤسسين), so a screen reader's landmarks list showed two identical entries and axe reported `landmark-unique`. This was the "transient" finding left open on 21 December: it appears once the featured section loads. Each carousel and its control group are now named by their section title, for example "Featured founders: founder card row…" / "مؤسسون تحت الضوء: صف بطاقات المؤسسين…". The homepage carousel keeps its current name. No visible change.
- **Tests:** `founderRailLabels` in `frontend/src/lib/founder-window.ts` is covered in `founder-window.test.ts` (both languages); `landmark-structure.test.ts` gains a case that fails on the previous code; `public-presentation.test.ts` now checks the rail name through the helper. [Testing](TESTING.md) updated.
- **Checks (local, source only):** `npm run verify` passed before the change with the production build values (production-ops 27, hosting 14, content 14 with 562 founders / 298 companies / 190 stories and 0 integrity problems, frontend unit 568, Laravel 445 tests / 4,342 assertions, lint, types and both builds), and again after it (frontend unit 570). Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts skipped. The QA crawl on a loopback build before the change found 0 problems in 478 visits; after the change, `/founders` was crawled again (12 visits, 0 problems), and axe with the moderate rules found nothing on `/` and `/founders` in Arabic and English at 390px and 1366px, where before it reported `landmark-unique` on `/founders` in Arabic. The live site could not be reached from this session. Not deployed; needs a frontend release.

## Nightly loop: founder card landmarks and the /eoa heading order — 2026-12-21

- **Health check: nothing failing.** `main` passed CI at `240bbb27` (run 50639549301). The scheduled production monitor at 01:24 UTC on 21 December passed 14/19: the homepage, `/eoa`, founder lookups, registration and newsletter routes pass; the OpenAPI download still returns 404 and neither service reports a deployed revision, as in previous nights. No open `loop/*` pull request.
- **Improvement: screen-reader landmarks on founder cards.** Every founder and company card wrapped the founder block in a `<section aria-label="Founder">`, which makes it a region landmark. `/founders` and the homepage therefore listed one identical "Founder" (المؤسس) landmark per card, which buries the page's real regions in a screen reader's landmarks list (axe `landmark-unique`). The block is now a plain container; the card itself stays an `<article>` named by its heading, and the visible "Founder" label is unchanged.
- **Improvement: heading order on `/eoa`.** The founder path card in the hero put its three step headings (`h3`) directly under the page `h1`, skipping a level (axe `heading-order`). The card now has a visually hidden `h2`, "Founder growth path" / "مسار نمو المؤسس", which also names the card. No visible change.
- **Tests:** `frontend/src/lib/landmark-structure.test.ts` (two cases) fails on the previous code. [Testing](TESTING.md) notes that moderate axe findings do not fail the browser runs and are held by source tests.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (production-ops 27, hosting 14, content 14 with 562 founders / 298 companies / 190 stories and 0 integrity problems, frontend unit 566 before and 568 after, Laravel 445 tests / 4,342 assertions, lint, types and both builds). Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts skipped. On a loopback build with the change, the QA crawl found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile), and axe (including moderate and best-practice rules) reported no findings on `/`, `/founders` and `/eoa` in Arabic and English at 390px and 1366px, apart from one transient `landmark-unique` on the founder carousel during the first Arabic load at 390px, left for a later fix. The live site could not be reached from this session. Not deployed; needs a frontend release.

## Nightly loop: Reverb advisories and the finished event page — 2026-12-20

- **CI fix (backend, all PHP versions):** `composer audit` has stopped the backend jobs on `main` since 18 December with four advisories in `laravel/reverb` 1.12.0, one of them high ([GHSA-7h55-x58f-7jm7](https://github.com/laravel/reverb/security/advisories/GHSA-7h55-x58f-7jm7)). The lock now pins 1.14.0, the first fixed release. Packagist is not reachable from this session, so the entry was updated from the tagged source (`0547bcc5`) with its new requirements; the locked `react/promise` 3.3.0 already meets the added `^3.2`. `composer.json` is unchanged. `backend/config/reverb.php` gains the release's new `max_channels_per_connection` setting at its default of 1000 (`REVERB_APP_MAX_CHANNELS_PER_CONNECTION`). **The backend must be deployed for this to take effect.** See [the exact CI-recovery record](docs/verification/REVERB-CI-RECOVERY-2026-12-20.md).
- **Improvement: the EO Riyadh at a Glance page after the event.** The event ended at 6:30 PM on 19 December, but its page still offered "Save to calendar" links, suggested attire and a "preliminary" weather outlook, and its search description asked for an advance RSVP. Those sections and their menu links now leave the page at the closing time, in Arabic and English. The programme, speakers, partners, poster, directions and share links stay. Needs a frontend release. See [the event record](docs/WOW-EVENT-ARTWORK.md#after-the-event--18-december-2026).
- **Tests:** `frontend/scripts/check-public-forms.mjs` (run in CI) now checks these sections before and after closing in both languages at 390px and 1366px. It fails on the previous page.
- **Checks (local, source only):** `npm run verify` passed before and after the page change with the production build values (production-ops 27, hosting 14, content 14 with 562 founders / 298 companies / 190 stories and 0 integrity problems, frontend unit 566, Laravel 445 tests / 4,342 assertions, lint, types and both builds). Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts skipped. The QA crawl made 478 visits on a loopback build before the page change. Its only two problems were API 500s on `/eoa/eligibility`, caused by running four PHP workers against one SQLite file ("database is locked"). With the normal single worker, that route and the two event pages passed on the final build (16 visits, 0 problems). The live site could not be reached from this session. The production monitor passed 14/19 at 00:57 UTC on 20 December: the OpenAPI download returns 404 and no service reports a deployed revision. Not deployed.

## EO Riyadh at a Glance: Aiman Said's title — 19 December 2026

- The short-talks card on the [event page](docs/WOW-EVENT-ARTWORK.md) now lists Aiman Said as "KPMG" instead of "Partner, KPMG", in Arabic and English, as the owner asked. Frontend text only; it needs a frontend release.

## Nightly loop: member messaging access and signed-out API requests — 2026-12-19

- **Security fix: member conversations.** A conversation started by a member is now always a new room, and rooms linked to an introduction, help request, event or program can be opened only by those workflows. Member chat and thread responses and the presence channel no longer carry other members' email addresses; administrators still see them in moderation. No page used the removed fields. See [Security policy](SECURITY.md#member-messaging-access--19-december-2026) and [API](docs/API.md). Backend code only: no migration, and existing rooms are unchanged. **The backend must be deployed for this to take effect.**
- **Fix: signed-out API requests.** Opening a protected endpoint without a JSON `Accept` header (a browser tab, a bot) returned a 500 and logged an error, because Laravel tried to redirect to a login route the API does not have. These requests now get the same JSON 401 as the site's own calls.
- **Tests:** three new cases in `ChatReliabilityTest` and a new `SignedOutRequestTest`; all four fail on the previous code.
- **Open: backend CI is red on `main` and here.** `composer audit` reports four advisories (one high) in `laravel/reverb` 1.12.0, fixed in 1.14.0. Packagist and the Reverb repository were not reachable from this session, so the lock is unchanged. The audit step stops the job before the Laravel tests run in CI.
- **Checks (local, source only):** `npm run verify` passed before and after the change with the production build values (after: production-ops 27, hosting 14, content 14 with 562 founders / 298 companies / 190 stories and 0 integrity problems, frontend unit 566, Laravel 445 tests / 4,342 assertions, lint, types and both builds). Laravel ran on PHP 8.3.6, below the supported patch level, with Composer scripts skipped. The QA crawl found 0 problems in 478 visits; it ran on a loopback build while the backend changes were being made, and the frontend is unchanged. The live site could not be reached from this session. The production monitor passed 14/19 at 22:46 UTC on 18 December: the OpenAPI download still returns 404 and no service reports a deployed revision. Not deployed.

## Nightly loop: event pages after EO Riyadh at a Glance ends — 2026-12-18

- **Fix: the event page kept offering registration after closing time.** The API refuses registrations from 6:30 PM Riyadh on 19 December, but `/events/eo-riyadh-wow-2026` still showed "Reserve your place" and a form asking for a password and phone number. From that moment the page now shows "Registration closed", says the event has ended and links to upcoming events, in Arabic and English. A page left open switches by itself. The programme, speakers and partners stay visible.
- **Fix: `/events` would fail hydration after the event.** The featured card compared the clock while rendering, so HTML prerendered before the event no longer matched the browser after it (React error #418 on every visit). Both pages now use `useHasPassed`, which matches the prerendered HTML first and applies the real time straight after.
- **Fix: API message.** The closed-registration reply (HTTP 410) was English only; it now follows the visitor's language.
- **Tests:** two new cases in `glance-agenda.test.ts` keep the page, `event.ics` and the API on one closing time and rule out render-time clock checks; `WowDirectRegistrationTest` checks the 410 message in both languages. In Chromium with a simulated clock, the old build reproduced both faults. The new build shows the form at 6:29 PM and the closed state at 6:30 PM at 390px and 1366px in both languages, with no page errors or overflow. See [the event record](docs/WOW-EVENT-ARTWORK.md#after-the-event--18-december-2026).
- **Fix (review finding): form errors are rendered before focus moves.** The 17 December change to `/contact` and `/sponsors` focused the first invalid field before React had rendered its message, so a screen reader could announce the field without the error. Both forms now render the messages first. The sponsor tier field is also linked to its message.
- **New CI browser check:** `frontend/scripts/check-public-forms.mjs` covers those forms and the event closing time in Arabic and English at 390px and 1366px. It fails on the previous build. The [Feature Map](docs/verification/feature-map.json) gains the three journeys.
- **Checks (local, source only):** `npm run verify` passed before the change with the production build values. After it: frontend unit 564, Laravel 441 tests / 4,268 assertions (PHP 8.3.6, Composer scripts and PHP version requirement skipped), content 14, lint, types and both builds. The QA crawl found 0 problems in 478 visits on the build before this change; the two event pages were crawled again after it with 0 problems. The live site could not be reached from this session. The production monitor passed 18/19 at 00:35 UTC on 18 December (`/api/openapi.json` still 404) and reported 0/19 connection timeouts at 16:34 UTC on 17 December. Not deployed.

## Nightly loop: Symfony, Guzzle and Vite advisories, contact and sponsor form errors — 2026-12-17

- **CI fix (backend, all PHP versions):** `composer audit` reported 26 advisories in 7 packages on 16–17 December, including high-severity ones in `symfony/http-foundation`, `symfony/http-kernel`, `symfony/mime` and `guzzlehttp/guzzle` (for example [GHSA-jxpx-53gf-mvvw](https://github.com/guzzle/guzzle/security/advisories/GHSA-jxpx-53gf-mvvw) and [CVE-2026-149628](https://symfony.com/cve-2026-149628)). `main` would fail the same step. The lock now pins the fixed releases: `symfony/error-handler`, `http-foundation`, `http-kernel`, `mailer`, `mime` and `routing` v7.4.27, `guzzlehttp/guzzle` 7.19.1 and `guzzlehttp/psr7` 2.13.8 (required by that Guzzle release). Packagist is not reachable from this session, so the entries were updated from the tagged GitHub sources, with the new requirements copied (`http-foundation` now needs `symfony/polyfill-php83`, already locked at 1.43.0; `http-kernel` conflicts with older `symfony/serializer`, which is not installed). `composer validate` passes, `composer install` from the lock accepts and installs it, and the Laravel suite passes (441 tests / 4,262 assertions). `composer.json`, the frontend and the Hostinger baseline are unchanged; the backend release needs a normal `composer install` from the new lock.
- **CI fix (backend `npm audit`):** once `composer audit` passed, the next step failed on a critical Vite advisory (versions 8.3.0–8.3.6 let a network-exposed dev server run remote code, [GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7)). Vite is the backend's asset build tool only. `backend/package-lock.json` (8.3.3) and the root `pnpm-lock.yaml` backend importer (8.3.5) now resolve Vite 8.3.8, which brings its own Rolldown 1.2.19 and PostCSS 8.5.35. `backend/package.json` keeps `^8.0.0`; the frontend importer and `frontend/pnpm-lock.yaml` are unchanged. `npm audit` reports 0 vulnerabilities, the picomatch check and backend build pass, and both pnpm lockfiles pass `pnpm install --frozen-lockfile`.
- **Improvement: failed submits on the public contact forms are no longer silent.** On `/sponsors`, submitting with empty or invalid fields showed red text but left focus on the button, so keyboard and screen-reader users got no feedback. When the API rejected a submission, every field message was also repeated in the form-level alert. On `/contact`, server validation messages did not move focus, and a message for a field with no error slot (such as the topic) was dropped, leaving the visitor with no explanation. Both forms now use one helper (`frontend/src/lib/form-errors.ts`): Laravel 422 messages go beside their own fields, any other message is shown once as the form alert, and focus moves to the first invalid field in on-screen order after client or server validation (WCAG 3.3.1). The sponsor confirmation keeps the email address left-to-right in Arabic, as `/contact` already does, and the message box now stops at the 2,800 characters the form accepts.
- **Tests:** six cases in `frontend/src/lib/form-errors.test.ts`; the source check for both forms fails on the previous code. Checked in Chromium at 390px in Arabic and English against a loopback build: an empty sponsor submit focuses the organisation field, an invalid email focuses the email field, and a mocked 422 on `/contact` focuses the subject field, shows the subject message beside it and the topic message once as the alert.
- **Checks (local, source only):** before the change, `npm run verify` passed with the production build values (production-ops 26, hosting 14, content 14 with 562 founders / 298 companies / 184 stories and 0 integrity problems, frontend unit 556, Laravel 441 tests / 4,262 assertions on the session's PHP 8.3.6 with composer scripts skipped, lint, types, data checks and both builds). The QA crawl on a loopback build found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile). The live site could not be reached from this session (proxy refused wosool.org). The scheduled production health monitor on 16 December (12:23 and 21:43 UTC) passed 18/19 probes; the failure is the long-standing `/api/openapi.json` 404 on the hosted frontend, and both services still report no deployed revision. Not deployed.

## News & Insights: Mnzil and December updates — 17 December 2026

- **Six sourced stories** in both catalog mirrors (184 → 190), Arabic and English, each linked to its article: Mnzil’s $61.4 million Series B (Wamda, 16 December) and its SAR 1 billion worker-housing fund with TDG and Capital Partners (6 October), SILQ’s SAR 162 million in financing and investment (8 December), the SAR 360,000 pre-seed of farm-robotics startup Robots (17 December), HUMAIN’s plans for its first AI complex (17 December) and Codebase Technologies’ $5 million facility from Shorooq (17 December).
- **New practical insight** on licensed housing for companies with 20 or more workers, based on the Ministry of Municipalities and Housing’s published rule.
- Sources, cross-checks and items left out are recorded in the [17 December evidence register](docs/research/NEWS-SOURCES-2026-12-17.md). Source data only: no founder profile, API or database change. Production needs the usual frontend release and `php artisan wosool:import-news` (try `--dry-run` first) to show the stories.

## Nightly loop: phpdotenv advisory, newsletter email direction and confirmation footer — 2026-12-16

- **CI fix (backend, all PHP versions):** `composer audit` began failing on 16 December with two low-severity advisories in `vlucas/phpdotenv` 5.7.0 (excessive CPU time on multiline values and nested variable references; [GHSA-v37r-475v-c294](https://github.com/phpdotenv/phpdotenv/security/advisories/GHSA-v37r-475v-c294), [GHSA-3jfq-76j9-qmgg](https://github.com/phpdotenv/phpdotenv/security/advisories/GHSA-3jfq-76j9-qmgg)). The lock now pins the fixed 5.8.1 release (tag `ba37876e`), whose requirements match 5.7.0. Packagist is not reachable from this session, so the entry was updated from the tagged source; `composer validate` passes, `composer install` from the lock installs 5.8.1 and the Laravel suite passes (441 tests). `composer.json`, the frontend and the Hostinger baseline are unchanged.
- **Improvement: English text in the Arabic newsletter.** Event titles are never translated, and news titles, member names and company names fall back to English when no Arabic version exists. In the right-to-left Arabic email that text moved trailing punctuation and leading numbers to the wrong end, the same problem `TESTING.md` describes for cards ("6 weekly workshops" shown as "weekly workshops 6"). Those fields now carry `dir="auto"` in `mail/newsletter.blade.php`, matching how the site's cards wrap record text; the email keeps its right alignment. Story titles changed from `<h2>` to `<h3>` so they sit under the "Key updates" section heading. See [Newsletter delivery](DEPLOYMENT.md#newsletter-delivery).
- **Fix: confirmation email footer.** The confirmation email said "You receive these updates as a newsletter subscriber or an active Wosool member" before the reader had confirmed anything. That line now appears only on welcome and monthly mail, as in the plain-text part.
- **Tests:** two new `NewsletterTest` cases render the Arabic digest and the Arabic/English confirmation email; both fail on the previous template. The Arabic digest was also rendered in Chromium at 390px: every English record computes as left-to-right, no horizontal overflow.
- **Checks (local, source only):** `npm run verify` passed with the production build values before the change (production-ops 26, hosting 14, content 14 with 562 founders / 298 companies / 184 stories and 0 integrity problems, frontend unit 556, Laravel 439 tests / 4,247 assertions on the session's PHP 8.3.6 with composer scripts skipped, lint, types, data checks and both builds). The QA crawl on a loopback build found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile). After the changes the Laravel suite passed 441 tests / 4,262 assertions. The live site could not be reached from this session (proxy refused wosool.org). The production health monitor run at 01:10 UTC on 16 December reported 0/19 probes ("fetch failed"); the previous run at 05:06 UTC on 15 December passed 18/19. Not deployed.

## Production release identity gate — 2026-12-16

- Merged `main` `d4103c18` passed push CI run 1149. Read-only live checks on 16 December found the homepage, frontend `/health`, backend `/api/health` and `/api/ready` responding; the live OpenAPI download still returns 404 and both health services report no deployed revision.
- The scheduled production workflow now requires both release identities. An isolated fixture reproduced the previous false-green boundary—19 healthy endpoints with `null` revisions returned success—then proves strict scheduled mode fails for missing frontend and backend revisions. Default local transition checks remain compatible.
- Source monitoring and documentation only. No deployment, Hostinger setting, database migration/import, privilege or production record changed. See [the verification record](docs/verification/PRODUCTION-REVISION-GATE-2026-12-16.md).

## Nightly loop: tests for the board profile fallback — 2026-12-15

- **Improvement: tests for the board profile fallback.** Commit 042b212 (14 December) made the `/eoa` and `/eoa/leadership` board cards fill Mazin Alrukayani's and Abdelrahman Al Kuhaymi's company, role, website and X profile from the 2026/27 snapshot when the live roster leaves them blank. No test covered it. Two tests in `frontend/src/lib/eoa-leadership.test.ts` now check that blank or empty fields are filled for both members, that a chapter-entered value is kept, that a record for another board term and other members are left alone, and that the live record is not mutated. Each test fails if the fallback is removed for one member or applied to another term. No page, data or API change.
- **Homepage metric contract:** the browser gate still accepted percentage-shaped strings in count slots after it learned the explicit `≈` prefix. Count suffixes are now restricted to letter units, with four positive and five negative fixtures covering the sourced Arabic/English approximate value, numeric abbreviations, percentages, prose and unavailable state. Public rendering is unchanged.
- **Smoke diagnostic boundary:** an isolated evaluation showed that an unknown but code-shaped network value and a malformed JSON parser message could reach the final monitor log. Unknown codes and response-body read/parse failures now use fixed messages. Final-log regressions inject synthetic code and body markers and prove neither is emitted.
- **Branch:** rebased the unmerged 14 December loop branch (CI fixes for `main` and clearer health-probe errors) onto the current `main`, which still fails CI in the backend and frontend jobs for the reasons listed below.
- **Checks (source-only checkpoint):** the rebased branch passed CI run 1142 before this metric-contract follow-up; that result is historical and the refreshed exact head requires the full matrix again. Repository checks report 562 founders / 298 companies / 184 stories, zero integrity problems and 393 reviews due. No founder record, public page, API, schema, migration or production data changed. See [the recovery record](docs/verification/MAIN-CI-RECOVERY-2026-12-15.md).

## Nightly loop: red CI on main and clearer production health failures — 2026-12-14

- **Backend CI fix (`main` red since the 13 December directions update):** `WowDirectRegistrationTest` still expected the previous map link (`ixQDoptVQPPJrTvn9`) on the canonical EO Riyadh at a Glance event, but the `2026_12_13_130000_update_wow_visitor_center_directions` migration publishes `i9NnbjgV14UZ3g537`, which the page and registration email already use. The assertion now expects the current link, and the test name and comment give the real 2:30–6:30 PM Riyadh hours instead of 4–11 PM. A new test covers the directions migration itself: it replaces only the previous link, is idempotent, reverses on `down()` and leaves an administrator's own link alone. No application code or data changed.
- **Frontend CI fix (`content:test`):** the [Feature Map](docs/verification/feature-map.json) entry `EOA-CONTACT-001` pointed at the "Ask the team" link on `/eoa`, which the 13 December Accelerator update removed. Visitors now reach `/eoa/contact` from the "Ask about the next intake" button while applications are closed, defined in `frontend/src/lib/eoa-policy.ts`; the entry and its first step now say so. The page itself is unchanged.
- **Frontend CI browser checks behind `content:test` (found once it passed):** four checks fell behind the 13 December homepage, directory and newsroom changes. The site itself is unchanged.
  - `check-collection-fallback.mjs`: the directory now also loads the packaged editorial feed at `/founder-cards/<locale>`, outside the gated `/api/`. Whether "Loading public profiles…" appeared depended on which request finished first, and it failed at English 390px on every local run. The check now serves that feed empty, as `check-founder-directory-discovery.mjs` already does.
  - `check-founder-discovery.mjs`: the new "City or country" search field made the "Country" select lookup ambiguous. The lookup is now exact.
  - `check-news-discovery.mjs`: the three "Practical insights" `<details>` panels, shown by design, count as role `group`. The check meant to rule out hidden filter groups now looks for fieldsets and explicit groups only.
  - `check-home-hero.mjs`: the worldwide founder cohort is shown as approximate ("≈1 million"). The figure pattern now accepts a leading ≈.
- **Improvement: production health failures name the network reason.** At 01:30 and 02:30 UTC on 14 December the hourly monitor reported all 19 probes as "fetch failed", which cannot distinguish DNS, a refused connection, TLS or a timeout. `scripts/production-smoke.mjs` now reports, for example, "Network request failed before any HTTP response: DNS lookup failed (ENOTFOUND)" or "No response within 12 seconds". Only explicitly allowlisted codes are named; unknown codes use fixed fallback text. Covered by tests in `scripts/production-smoke.test.mjs`; [DEPLOYMENT.md](DEPLOYMENT.md) describes the messages.
- **Checks (local, source only):** `npm run verify` passed with the production build values (production-ops 23 before the improvement and 24 after, hosting 14, content 14, frontend unit 554, Laravel 439 tests / 4,247 assertions on the session's PHP 8.3.6 with composer scripts skipped, lint, types, data checks and both builds). The QA crawl on a loopback build found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile). With a loopback `build:local`, every frontend CI browser step from the collection fallback check onwards passed (collections 84 scenarios, founder and directory discovery, news, newsletter, onboarding, partners, outreach, presentation, calendar, Accelerator cards, home hero, axe 224 visits with 0 failures). The smoke script was run against a closed local port and reported `connection refused (ECONNREFUSED)`. The live site could not be reached from this session. Not deployed.

## Accelerator pages and board — 13 December 2026

[EO Accelerator](docs/EOA.md) adds bilingual page guidance, color-coded board roles, mobile session layouts and clearer navigation for participants and administrators.

## Compact Accelerator FAQ — 13 December 2026

The [Accelerator landing page](docs/EOA.md) now shows five questions initially with bilingual search, a topic selector and access to the full list.

## EO Accelerator navigation and FAQ — 13 December 2026

[EO Riyadh Accelerator](docs/EOA.md) now follows application availability throughout the page, with mobile-friendly section links and direct answers to frequent questions.

## Homepage speed — 13 December 2026

[Founder carousel rendering](docs/PUBLIC-FOUNDER-DIRECTORY.md) now follows the visible cards. The homepage skips the news archive and defers filter controls until opened.

## Public card delivery — 13 December 2026

Moved the [bilingual public card feeds](docs/PUBLIC-FOUNDER-DIRECTORY.md) outside the backend API proxy path. Browser checks now verify both packaged feeds before loading isolated fixtures. No backend or database changes.

## Independent public founder cards — 13 December 2026

The [directory and homepage](docs/PUBLIC-FOUNDER-DIRECTORY.md) combine 532 public editorial cards with 30 live founder profiles. No member permissions or database counts change.

## Founder search — 13 December 2026

[Founder search](docs/PUBLIC-FOUNDER-DIRECTORY.md) adds a single-row toolbar, bilingual company and role filters, location, verification and measured engagement on the homepage and directory.

## Founder import and matching — 13 December 2026

[Admin imports](docs/PUBLIC-FOUNDER-DIRECTORY.md) report actual public totals. [Matching](docs/MEMBER-IDENTITY-REVIEW.md) waits for completed registration and consent.

## News & Insights — 13 December 2026

The [newsroom](docs/WEEKLY-NEWSROOM.md) and homepage now cover founders and companies at every stage. Search includes practical guidance in English and Arabic. The existing API, publication permissions and sources are unchanged. No migration is required.

## Founder discovery — 13 December 2026

The [homepage and directory](docs/PUBLIC-FOUNDER-DIRECTORY.md) now load all published pages, shuffle the complete set and show the result count. The 24-record API batch size is unchanged.

## World founders — 13 December 2026

Added the approximate [worldwide founder cohort](docs/REGIONAL-HERO-METRICS.md) with founding years and source in English and Arabic.

## EO Accelerator partners — 2026-12-13

Added the supplied bilingual Misk City logo to the [Accelerator carousel](docs/PARTNER-CAROUSEL-2026-10-11.md).

## Homepage partners — 2026-12-13

Added Misk City to the [homepage carousel](docs/PARTNER-CAROUSEL-2026-10-11.md) using the supplied bilingual WebP.

## EO Riyadh hosting partner — 2026-12-13

Removed the bilingual Special Thanks section and both profiles. The hosting partner and partner carousel remain.

## EO Riyadh hosting partner — 2026-12-13

Removed the repeated city name above the bilingual logo and updated both [event logo placements](docs/WOW-EVENT-ARTWORK.md) to use the supplied WebP.

## EO Riyadh directions — 2026-12-13

Updated the map, QR code, calendar and registration email. The database migration replaces only the previous published URL. The rendered QR decoded to the supplied link.

## EO Riyadh venue wording — 2026-12-13

Updated the bilingual venue and weather labels, event listing, directions title and calendar location to use the full city name and quoted short name.

## EO Riyadh at a Glance: agenda slot without the names list — 2026-12-10

- **Owner update:** the 3:00 PM agenda slot on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) no longer repeats the moderator and speaker names. It keeps the session line, the special discussion panel title and the short description; the people remain in the Speakers and Moderator cards below.
- **Checks (local, source only):** frontend unit tests, type-check and lint of the changed file passed; the agenda was viewed on a local dev server. The production build was not run. Not deployed.
## Integrated CI and database-gate candidate — 2026-12-13

- Combined current `main` with the five latest PR #367 journey/CI repairs, PR #370's audited backend lock, PR #380's synthetic database-assurance gate and PR #379's corrected Feature Map. PR #381 remains a separate copy-only candidate.
- Local acceptance passes: 546 frontend tests, 14 content/Feature Map tests, 23 production-operations tests, lint, type-check and a 99/99-page loopback production build. `content:check` reports 562 founders / 298 companies / 184 stories with zero integrity problems; `content:review` reports 371 reviews due on the 30-day clock.
- First hosted run 1096 found the newly published Pint arbitrary-file-write advisory on locked `laravel/pint` 1.32.1 before the database/full-Laravel steps. The follow-up locks the signed immutable 1.32.3 release. Three review rounds then mapped the changed `/eoa/apply` journey and hardened the Feature Map against eleven mutations: missing journey, adjacent repository, invented or unrelated route, invented or cross-feature accessible name, reordered name tokens, unsupported or borrowed roles, and mismatched real role/name pairs. Route evidence now points to the owning Next.js page; selector evidence is feature-scoped, label tokens must keep their documented order inside one bounded source window, and the About and calendar journeys bind each role to both localized names in one source assertion. The generated WOW speaker-link name has a directly tested helper in both languages. PHP and Composer remain unavailable locally, so the refreshed exact head still requires the complete native PHP 8.3–8.5 hosted matrix, both different-model 10/10 evaluations and an independent GitHub approval. No catalog record, moderation state, membership, schema, migration, privilege, production import, deployment or hosting configuration changed.

## Nightly loop: date-dependent backend test and the Accelerator apply card — 2026-12-13

- **Test fix (backend, `npm run verify` red from 12 December):** `EventRsvpTest::test_member_catalog_does_not_invent_a_relevance_score_or_reason` created an event one week ahead and expected it first in the member catalog. Migrations also publish the real EO Riyadh WOW event (19 December), so from 12 December that event sorted first and the test failed; CI would fail the same way once the Composer audit no longer stops the job first. The test now finds its event by slug and checks the same two fields. No application code changed.
- **Improvement: the signed-out card on the [Accelerator application page](https://wosool.org/eoa/apply) matched its button.** While registration is closed, the card said "Create an account and verify your email" but its only button led to the contact page. It now reads "Registration is not open yet — Explore the program or contact the team about the next intake" (Arabic: "التسجيل غير متاح حالياً"), the same wording the account page already uses. The card follows the account page's rule (`registration_open`, falling back to `data_collection_open`), so it invites an account exactly when the account page accepts one. The "Contact us" link in the closed-intake notice now uses the underlined link style; before, it looked like plain text. The rule is in `eoaApplyAccountCard` (`frontend/src/lib/eoa-policy.ts`), with a test in `eoa-policy.test.ts` that fails before the change and passes after.
- **Still needs the owner:** backend CI stays red on `composer audit` until [#370](https://github.com/king4arabs/wosool/pull/370) is reviewed and merged (this session could not reach Packagist). Production monitoring at 00:07 UTC on 13 December passed every check except `/api/openapi.json` (404; needs a Hostinger rebuild from `main`).
- **Checks (local, source only):** `npm run verify` passed with the production build values after the test fix (production-ops 23, hosting 14, content 14, frontend unit 545, Laravel 438 tests / 4,239 assertions on the session's PHP 8.3.6 with composer scripts skipped, lint, types, data checks and both builds). The full QA crawl on a loopback build found 0 problems in 478 visits (visitor and admin, Arabic and English, desktop and mobile). After the card change: the policy tests (5/5), type-check and eslint of the changed files passed; `/eoa/apply` and `/eoa/account` were re-crawled (8 visits, 0 problems) and `/eoa/apply` was viewed at 390px in both languages. Safari and Firefox were not run, and the live site could not be reached from this session. Not deployed.

## Database assurance CI gate — 2026-12-12

- Added `composer test:database-assurance` for the named-human readiness and scoped Agent correction fixtures, and made the required PHP 8.3–8.5 jobs run it as a distinct step before the full backend suite.
- The fixtures cover disabled-by-default access, exact project/identity scope, preview and one-row apply, privileged/export/destructive-field denial, expiry, optimistic locking, redacted audit hashes and transaction rollback. No production identity, privilege, migration, data correction or hosting setting changed.
- Acceptance remains exact-head hosted CI, two different-model 10/10 holdouts and independent GitHub approval. Staging rehearsal, production engine/version, MFA/private entry and backup/restore proof remain separate blockers.

## Nightly loop: CI browser checks and English About page — 2026-12-12

- **CI fix (frontend job red on `main`):** since the 11 December footer change, the footer link groups are a collapsed accordion on screens up to 720px. The partner ecosystem browser check (`frontend/scripts/check-partner-ecosystem.mjs`) returned to `/partners` by clicking a visible footer link, so it timed out at 320px. The founder directory check that runs after it (`check-founder-directory-discovery.mjs`) had not run yet and failed the same way for `/founders`. Both now open the header navigation menu below 1024px and use the header link. The site is unchanged.
- **Arabic/English parity (About page):** the [English About page](https://wosool.org/about) was missing three sections that the Arabic page has: why Wosool exists (the gap it closes), how the network works (apply, review, take part) and the governance and trust commitments, including that member data is never sold. They are added to `frontend/src/app/about/AboutEnglish.tsx` as plain translations of the existing Arabic copy, in the same order; no new claims. Section backgrounds alternate as on the Arabic page. `frontend/src/lib/about-parity.test.ts` checks that both pages have the same number of sections and the three headings (fails before, passes after).
- **Still needs the owner:** `composer audit` keeps the backend CI jobs red on `main` until [#370](https://github.com/king4arabs/wosool/pull/370) (lock refresh) is reviewed and merged; this session could not reach Packagist. Production monitoring (11 December, 15:04 UTC) passed every check except `/api/openapi.json` (404, needs a Hostinger rebuild from `main`).
- **Checks (local, source only):** `npm run verify` passed with the production build values (production-ops 23, hosting 14, content 14, frontend unit 545, Laravel 438 tests / 4,238 assertions on the session's PHP 8.3.6 with composer scripts skipped, lint, types, data checks and both builds). With a loopback build, the partner ecosystem and founder directory checks passed in Arabic and English at 320, 390, 768 and 1440px; the CI steps after them (founder outreach, founder presentation, calendar, Accelerator cards, homepage hero) and the axe gate (224 visits, 0 failures) also passed. The QA crawl found 0 problems in 392 visitor and 86 admin visits; after the About change, `/about` was re-crawled (4 visits, 0 problems) and viewed in English at 390 and 1366px and Arabic at 390px with no horizontal scroll or page errors. Safari and Firefox were not run. The live site could not be reached from this session. Not deployed.

## Nightly loop: calendar CI check and speaker link names — 2026-12-11

- **CI fix (frontend job red on `main` since the 8 December events refresh):** the worldwide calendar browser check (`frontend/scripts/check-ecosystem-calendar.mjs`) waited for the SuperReturn LP breakfast in January 2027, but the sourced refresh moved it to 19 April 2027, so the filter step never settled. The check now reads `src/data/ecosystem-events.json`, uses the calendar's own "Go to next matching date" button when the month is empty, and asserts that every entry shown under Riyadh + investment + invitation filters is one of those events. It returns to the current month with "Today" before switching year, because the year picker keeps the selected month. No calendar data or page code changed.
- **Accessibility fix (QA crawl):** on the [EO Riyadh at a Glance page](https://wosool.org/events/eo-riyadh-wow-2026), the speaker and moderator X links showed `@handle` but were announced only as "Name on X", so voice-control users could not activate them by the text they see (WCAG 2.5.3 Label in Name). The accessible name now starts with the handle: "@handle, Name on X" / "@handle، الاسم على X". A source test in `src/lib/glance-agenda.test.ts` covers both links.
- **Not fixed here, needs the owner:** CI `composer audit` fails on all three PHP versions with 19 advisories for `laravel/framework` (fixed in 13.46.0), `guzzlehttp/guzzle` (7.17.4) and `nesbot/carbon` (after 3.15.1). The lock was not updated because this session could not reach the Packagist registry. Production monitoring still fails on `/api/openapi.json` (404, needs a Hostinger rebuild from `main`); the 00:10 UTC run on 11 December also reported one same-origin registration verify probe returning 307 instead of 401, not seen in earlier runs.
- **Rebased 12 December:** `main` had already rewritten `check-eoa-equal-cards.mjs` for the new Accelerator infographics (it waits for the requested language heading), so this branch's earlier change to that check was dropped in favour of `main`.
- **Checks (local, source only):** `npm run verify` passed (frontend 536 unit tests, Laravel 437 tests with 4,216 assertions on the session's PHP 8.3.6 with composer scripts skipped, lint, types, data checks and both builds). The calendar browser check passed in Arabic and English at 320, 390, 768 and 1366px. The full QA crawl (478 visits, visitor and admin, Arabic and English, desktop and mobile) found only the link-name problem above; after the fix the event page re-crawl had 0 problems. Not deployed.
## EO Riyadh venue photograph — 2026-12-13

The event hero, events feature and card now use the supplied [Visitor Center photograph](docs/WOW-EVENT-ARTWORK.md). Source change only. The asset hash matches the upload.

## WOW event: Musaad Alkadi's title in the short talks — 2026-12-13

- **Owner request:** on the [event page](https://wosool.org/events/eo-riyadh-wow-2026), the "About EO Riyadh" short talk now shows Musaad Alkadi as "President, EO Riyadh" / "رئيس EO الرياض", without "Partner, Graphene Ventures".
- **Scope:** `frontend/src/lib/glance-speakers.ts` only.
## Opportunities page: one-line introduction — 2026-12-12

- **Owner request:** on the [opportunities page](https://wosool.org/opportunities), replace the long introduction that named STV, Impact46, RAED, Merak, Monsha'at Mazaya, NTDP, AWS and Google Cloud with one short line.
- **Now:** "Supportive opportunities for the entrepreneurship ecosystem." / "فرص داعمة لمنظومة ريادة الأعمال." The heading, filters and the listings themselves are unchanged; each provider still appears in its own card.
- **Wording:** the owner's phrase read "to entrepreneurship ecosystem"; it is published as "for the entrepreneurship ecosystem".
- **Code:** `frontend/src/lib/opportunity-catalog.ts`; the test that tied the introduction to named providers now checks that the line is short and names none.
- **Checks (local, source only):** frontend unit tests and type-check passed. Not viewed in a browser. Not deployed.

## Founder directory: 11 more Saudi founders — 2026-12-11

- **Owner request:** research more founders and update the list; keep the homepage cards changing so they always show new founders.
- **Added:** 11 founders at 6 Saudi companies new to the directory: Malaa, Nearpay, Hakbah, Sabbar, Intella and Qoyod. Totals move from 551 founders / 292 companies to 562 / 298. Sources, single-source records and the companies not yet researched are in the [research record](docs/research/FOUNDER-RESEARCH-2026-12-11C.md).
- **Homepage cards:** delivered by the "new founders on every visit" change in the same pull request (entry below in this file): each visit starts after the founders the previous visit showed, and the existing shuffle button reorders the cards on the page.
- **Logos and portraits:** none added.
- **Checks (local, source only):** content check reports 562 founders, 298 companies and 0 integrity problems; content tests 14/14; frontend unit tests 542/542 and type-check passed; backend founder tests passed. The full backend suite, production build and browser checks were not re-run for this addition. Not deployed: new records appear only after release and an operator run of `php artisan wosool:import-founders`.

## Accelerator pages: Arabic term for the groups and coaches — 2026-12-11

- **Owner request:** on the [Accelerator pages](https://wosool.org/eoa), the Arabic wording "مجموعات المساءلة" and "مدربو المساءلة" now reads "مجموعات المسرّعة" and "مدربو المسرّعة".
- **Scope (confirmed with the owner):** only where the word names the groups or the coaches — 22 places in 16 files, including the landing page, program guide, FAQ defaults, application and participant consent lines, contact topics, calendar labels, the knowledge hub entry and the internal admin labels. Where "المساءلة" means accountability as a concept (for example "الثقافة والمساءلة", "التعلم والمساءلة") it is unchanged. English keeps "Accountability groups" and "Accountability coaches".
- **Not covered:** FAQ or program text that editors saved in the database overrides the defaults and is not changed by this release.
- **Checks (local, source only):** frontend unit tests and type-check passed; a search finds no remaining "مجموعات/مدربو المساءلة" in the frontend source. Not viewed in a browser. Not deployed.

## Founder directory: owner's sector list — 2026-12-11

- **Owner request:** update the founder cards and list from a second list of about 25 companies grouped by sector.
- **Added:** 19 founders at 11 companies. Nine companies are new (Tarabut, Fuze, PetroApp, Cura, Labayh, Noon Academy, Altibbi, Baims, Speero); Mark Tester joins iyris and Hussein Alsarabi joins Abwaab. Totals move from 532 founders / 283 companies to 551 / 292.
- **Already listed:** Lendo, Rewaa, Gathern, Floward, Tamatem, TruKKer, Nitx, Jisr, Ejari, Spare and Barq; no change.
- **Names recorded as the sources give them:** several supplied names differ from the sources (for example Fuze's Arpit Mehta, Cura's Mohammad Zekrallah, Labayh's Basim Albeladi, Speero's Abdullah Bin Shamlan and Ameen Mahfouz). The supplied "Barq" line describes a delivery business, not the payments company already listed; nothing was changed there. All differences are in the [review](docs/research/FOUNDER-LIST-REVIEW-2026-12-11B.md).
- **Not added:** Mismar (founders not confirmed) and the cybersecurity line (no single company or founder named).
- **Logos and portraits:** none added; the nine new companies use the name fallback.
- **Code:** new catalog `founder-directory-expansion-2026-12-11b.json` and its frontend mirror, registered in the importer, the spotlight source and the content review.
- **Checks (local, source only):** content check reports 551 founders, 292 companies and 0 integrity problems; content tests 14/14; frontend unit tests 536/536 and type-check passed; backend founder activation, directory, discovery, identity and copy tests passed. The full backend suite, production build and browser checks were not run. Not deployed: the records appear only after release and an operator run of `php artisan wosool:import-founders`.

## Founder directory: Barq logo — 2026-12-11

- **Owner request:** add the supplied Barq logo to Ahmed Alenazi's company (برق) in the [founder directory](https://wosool.org/founders).
- **Artwork:** the owner's image (white wordmark on black, 1000×600 JPEG) was cropped to the wordmark and the black background made transparent: `frontend/public/company-logos/barq.png` (510×214). The wordmark itself is unaltered and stays white, so the card shows it on the dark logo surface.
- **Registration:** `frontend/src/data/company-logos.json` maps `barq.com` to the file with the dark tone. No database change is needed; cards for that website pick it up.
- **Checks (local, source only):** frontend unit tests and type-check passed, including a new assertion for the Barq mapping; the file was inspected on a dark background. The card was not viewed in a browser. Not deployed.
## Founders: new founders on every visit, on the homepage and in the directory — 2026-12-10

- **Review correction (2026-12-11):** the directory retains its rotation UUID and next page locally instead of using the last UUID as a new rotation point. This continues across regional boundaries and preserves the furthest loaded page through filter resets and locale changes. The sequence wraps after its last page; directory changes between visits can shift page boundaries. No API or schema change; not deployed. See [directory behavior](docs/PUBLIC-FOUNDER-DIRECTORY.md).
- **Review checks (local, source only):** `npm --prefix frontend test` passed 541 tests; frontend type-check and targeted eslint passed. A loopback `build:local` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:founders:browser` passed with synthetic API responses, including repeated mixed-region visits, filter and locale resets, outage, empty and stale-page recovery. Firefox, Safari and production were not checked.
- **Owner request:** make the [founder directory](https://wosool.org/founders) and its cards random on each visit, do the same on the [homepage](https://wosool.org/), and try to show completely new founders each time.
- **Before:** each visit started at a random point in the list, so two visits could overlap by chance, and featured founders always led their region in the directory.
- **Now:** the homepage stores the last founder identifier locally; the directory stores its rotation and next page locally. Returning visits continue through their respective sequences and then start again. A first visit, private browsing, or blocked storage starts at a random point, as before.
- **Directory order:** when a visit rotates the list, featured founders take their turn instead of leading every visit. Saudi Arabia still comes first, then GCC, MENA and the rest. Search results and exact card links are unchanged (featured first, no rotation). Filtered views do not move the visitor's place.
- **Limits:** "new" is per browser. A different device, a cleared browser, or a first visit starts at a random point, so two such visits can still overlap. The homepage shows 24 founders per visit; with about 500 published profiles the cycle is roughly 21 visits.
- **Code:** `frontend/src/lib/founder-discovery.ts`, `frontend/src/app/founders/page.tsx`, `frontend/src/components/sections/HomeFounderSpotlight.tsx`, `backend/app/Http/Controllers/Api/FounderController.php`. No migration and no new API parameter.
- **Checks (local, source only):** frontend unit tests 539/539, type-check and lint of the changed files passed; backend founder discovery, directory, search and anti-scraping tests passed. On a local dev server with stubbed API responses in Chromium, a second visit to each page requested the start directly after the last founder of the first visit, with no page errors. Not checked against the production database, not run in Safari or Firefox, and the production build and full backend suite were not run. Not deployed; the backend and frontend both need releasing.

## EO Riyadh Accelerator page: reorganised, shortened and colour-coded infographics — 2026-12-11

- **Owner requests:** reorganise the [Accelerator page](https://wosool.org/eoa), shorten the long content, and present it as friendly, colourful infographics on every browser and screen size.
- **New order:** why join → the four areas → how the program runs → who it is for → the nine steps → EO and EO Riyadh → who runs what. Mentors, the EO network, program details and the board follow as before.
- **Infographics:** colour-coded benefit tiles; a four-colour program rhythm timeline with its note in a callout; a revenue scale in "who it is for" ($250K–$999K target, $1M+ goal, figures already in the page header); the nine steps as a numbered path coloured in three rows; the three program roles as a linked icon list.
- **Shorter copy (Arabic and English):** the descriptions under the benefits, rhythm, nine steps, roles, the EO introduction and the section introductions are cut to one short line each. Headings, figures, links and the governance statements are kept: EO membership has its own requirements and admission; a progress review is not graduation or EO membership; the curriculum stays two years; admission and EO membership require separate review.
- **Also affected:** the rhythm timeline and its shorter text appear on the Accelerator program, about and alumni pages, which share the component.
- **Not changed:** the hero, the four area cards and their expandable questions, the EO network, program details, board and closing sections, and the other Accelerator pages (eligibility, FAQ, leadership, mentors, partners, contact).
- **Code:** `frontend/src/components/eoa/Landing.tsx`, `CohortModel.tsx`, `Journey.tsx`, `Pillars.tsx` and `.eoa-ig-*` rules in `frontend/src/app/eoa/eoa-upgrade.css`.
- **Checks (local, source only):** frontend unit tests 536/536, type-check and lint of the Accelerator components passed. Viewed on a local dev server in Chromium: English at 1280, 1024 and 320px and Arabic at 1440, 768 and 390px — no horizontal scroll and no page errors. Safari and Firefox were not run; the production build and accessibility browser gate were not run. Not deployed.

## Footer: shorter and organised on phones — 2026-12-11

- **Owner request:** make the site footer friendly, short and organised in mobile browsers.
- **Phones (up to 720px):** the logo and the three social icons share one row; the four link groups are an accordion that opens one group at a time, with links in two columns; the copyright, legal links and "Back to top" sit in one compact centred block. The long description paragraph is hidden on phones only.
- **Wider screens:** unchanged. Every link list is always visible and the accordion buttons are not rendered to assistive technology.
- **Accessibility:** accordion buttons are 52px tall with `aria-expanded` and `aria-controls`; social icons keep their accessible names and 44px targets; links keep 44px targets.
- **Not changed:** the newsletter and "Join Wosool" blocks above the footer links, and all link destinations and labels.
- **Code:** `frontend/src/components/layout/Footer.tsx`, `frontend/src/components/layout/footer.module.css`.
- **Checks (local, source only):** frontend unit tests 536/536, type-check and lint passed. Viewed on a local dev server in Chromium: English and Arabic at 390px, Arabic at 320px on an Accelerator page, and English at 768px and 1280px — no horizontal scroll and no page errors; a group opened and closed by tap. Safari and Firefox were not run; the production build was not run. Not deployed.

## WOW event: "Mr." for three English names — 2026-12-11

- **Owner request:** on the [event page](https://wosool.org/events/eo-riyadh-wow-2026), the English names now read "Mr. Sami Al-Jasser" (was "Eng. Sami Al-Jasser"), "Mr. Loay Al Alfi" and "Mr. Nabil Alnoor Borhanu".
- **Scope:** `frontend/src/lib/glance-speakers.ts` only. Arabic names, roles and photos are unchanged.
- **Checks (local, source only):** frontend unit tests and type-check passed. Not viewed in a browser. Not deployed.

## WOW event: panel title on two lines with a larger question — 2026-12-11

- **Owner request:** on the [event page](https://wosool.org/events/eo-riyadh-wow-2026), the session title now shows "من الفرصة الأولى إلى الإنجاز:" on the first line and "من فتح الباب؟" on its own line in larger type.
- **Scope:** the panel card in the Speakers section, in Arabic and English (the English title breaks the same way: "Who Opened the Door?"). The wording is unchanged. The short title inside the 3:00 PM agenda row stays on one line.
- **Checks (local, source only):** frontend unit tests, type-check and lint passed; the card was viewed on a local dev server in Chromium in Arabic at 390px and 1280px and English at 1280px, with no horizontal scroll. Safari and Firefox were not run. Not deployed.

## WOW event: Arabic title for Sami Al-Jasser — 2026-12-11

- **Owner request:** on the [event page](https://wosool.org/events/eo-riyadh-wow-2026), the Arabic thanks line now reads "الأستاذ سامي الجاسر" instead of "م. سامي الجاسر".
- **Scope:** `frontend/src/lib/glance-speakers.ts` only. The English name ("Eng. Sami Al-Jasser"), role and photo are unchanged.
- **Checks (local, source only):** frontend unit tests and type-check passed. Not viewed in a browser. Not deployed.
## Backend Composer security refresh — 2026-12-11

- **Reproduced:** the current lock reports 20 advisories across Guzzle 7.15.5, Laravel 13.44.1, CommonMark 2.10.3 and Carbon 3.14.2. The same audit blocks all three backend jobs on PHP 8.3, 8.4 and 8.5.
- **Bounded resolution:** Composer minimal-change mode updates Guzzle to 7.18.0 plus Promises 2.6.2 and PSR-7 2.13.7, Laravel to 13.46.0, CommonMark to 2.10.12 and Carbon to 3.15.2, adding only Carbon's required Symfony time polyfill. Existing Symfony 7.4 packages remain unchanged.
- **Local verification:** strict lock validation and the unsuppressed audit pass with zero advisories. The exact lock installs on isolated PHP 8.5.13, and the 413 tests that do not spawn the frontend validator pass with 3,793 assertions. The remaining four API-contract classes (24 tests) require native PHP process spawning and are reserved for the authoritative hosted PHP 8.3–8.5 matrix.
- **Release boundary:** this changes no manifest range, application code, schema, record, privilege, import, deployment or hosting setting. Merge requires fresh exact-head CI, independent approval and the two required model holdouts. Backend deployment and serving-revision verification remain separate. [Evidence and rollback](docs/verification/BACKEND-DEPENDENCIES-2026-12-11.md).

## Founder directory: UAE and Gulf rows of the owner's list — 2026-12-11

- **Owner request:** update the founders list and cards. This continues the 220-founder list: the United Arab Emirates rows (76–140) and the Kuwait, Bahrain, Qatar and Oman rows (186–205), 85 rows in all.
- **Added:** 27 founders at 17 companies (14 new: Souqalmal, Quiqup, iMile, Global Ventures, BECO Capital, BitOasis, Brands For Less, SellAnyCar.com, IQ Fulfillment, Talabat, Boutiqaat, Spare, Stellic, Knowledge Oman; 3 existing: Ziina, Kitopi, grubtech). Totals move from 505 founders / 269 companies to 532 / 283.
- **Not added:** 25 rows were already listed. 8 confirmed founders are held because the company website or status could not be confirmed (Postpay, STARZPLAY, Fetchr, Opontia). 10 names were searched and not confirmed. 18 rows were not checked in this round. Every row is recorded in the [review](docs/research/FOUNDER-LIST-REVIEW-2026-12-11.md).
- **Corrections:** two listed names are recorded as the sources give them (Saurabh Shah, Rukhsar Neyaz), and three sourced co-founders the list omitted were added (Rami Idriss, Mohamed Hamedi, Daniel Robenek).
- **Owner decisions flagged in the review:** Spare is recorded under Saudi Arabia although sources also place it in Kuwait and Bahrain; Boutiqaat was the subject of a 2020 investigation that a later report says was closed with no wrongdoing found; Knowledge Oman is a community platform, not a startup.
- **Logos and portraits:** none added; the 14 new companies use the name fallback.
- **Code:** new catalog `founder-directory-expansion-2026-12-11.json` and its frontend mirror, registered in the importer, the spotlight source and the content review.
- **Checks (local, source only):** content check reports 532 founders, 283 companies and 0 integrity problems; content tests 14/14; frontend unit tests 536/536 and type-check passed; backend founder activation, directory, discovery, identity and copy tests passed. The full backend suite, production build and browser checks were not run. Not deployed: the records appear on the live site only after release and an operator run of `php artisan wosool:import-founders`.

## Homepage: reasons and membership steps as one short infographic — 2026-12-10

- **Owner request:** make the "What brings us together" and "How membership works" sections of the [homepage](https://wosool.org/) very simple, short and infographic-like on every browser and screen size.
- **Design:** the two sections now share one card. Three reasons appear as tiles with a coloured icon, a title and one short line; the three membership steps appear as numbered circles joined by a dashed path, with the "Apply for membership" button under them. On phones the tiles stack and the path runs vertically; in Arabic the path follows the reading direction.
- **Copy:** each description is cut to one short sentence in Arabic and English (about 185 words down to about 75 in English). Headings, section order, the two section landmarks and the apply link are unchanged.
- **Code:** `frontend/src/app/page.tsx` and new `.infographic`, `.values` and `.path` rules in `frontend/src/app/home.module.css`, using flexbox, grid and logical properties only.
- **Checks (local, source only):** frontend unit tests 535/535, type-check and lint of the changed file passed. The card was viewed on a local dev server in English at 1440, 768 and 320px and Arabic at 1024 and 390px: no horizontal scroll and no page errors. Only Chromium was run; Safari and Firefox were not. The production build and accessibility browser gate were not run. Not deployed.

## EO Riyadh at a Glance: attire and weather notes removed — 2026-12-10

- **Owner request:** on the [event page](https://wosool.org/events/eo-riyadh-wow-2026), the attire card keeps only its heading ("أنيق غير رسمي" / "Smart casual"); its description line is removed. The weather section keeps the expected high and low and the "Latest Riyadh forecast" link; the advice tile and the line "Long-range estimates; subject to change. Source" are removed, so the long-range source link is no longer shown beside the temperatures.
- **Checks (local, source only):** frontend unit tests, type-check and lint of the changed files passed; both sections were viewed on a local dev server. The production build was not run. Not deployed.

## EO Riyadh at a Glance: tighter attire and weather copy — 2026-12-10

- **Owner request:** reduce repeated phrases such as "cold" and "winter" on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) and make the copy more focused. The page mentioned winter or warm clothing five times across the attire and weather sections; it now gives the advice once, tied to the schedule.
- **Attire:** the heading card reads "أنيق غير رسمي" / "Smart casual" with one line of description; the separate warm-clothing note under the attire cards is removed.
- **Weather:** the advice tile reads "تنخفض الحرارة بعد المغرب" / "Cooler after sunset" as a single line, with no advice sentence under it (removed at the owner's request). Temperatures and sources are unchanged.
- **Also updated:** the page description for search engines no longer says "winter afternoon", and the RSVP ticket email carries the same shorter attire line. The stored event description in the database is not changed.
- **Checks (local, source only):** frontend unit tests 535/535, type-check and lint of the changed files passed; Laravel `WowDirectRegistrationTest` passed all 92 assertions with PHPUnit warnings (not investigated) on the session's PHP 8.3.6. On a local dev server the page showed no remaining "winter" or "cold" wording in Arabic (390px) or English (1280px), with no horizontal scroll or page errors. The production build was not run. Not deployed.

## Favicon set and event share image — 2026-12-10

- **Owner request (favicon):** the Wosool icon mark is slightly larger and centred in its tile (`frontend/src/app/icon.svg`, mirrored at `public/wosool-w-favicon.svg`); colours and shape are unchanged. `favicon.ico` (16, 32, 48 px) and the 180 px Apple touch icon are regenerated from it, the Apple icon as a full square because iOS rounds corners itself. New 192 px and 512 px PNG icons, a maskable 512 px icon and `public/site.webmanifest` let Android and installed shortcuts use the Wosool icon; the root layout links them.
- **Owner request (share image):** links to the [EO Riyadh at a Glance page](https://wosool.org/events/eo-riyadh-wow-2026) now preview the daytime Misk City hero image (`frontend/public/events/wow-2026/share-misk-city.jpg`, 1200×630, cropped from the hero) instead of the earlier evening artwork, with a matching large-image card for X. WhatsApp, X and LinkedIn cache previews, so links already shared may keep the old image for a while.
- **Not changed:** the events index card image, the stored event cover image, and share images for other pages.
- **Checks (local, source only):** frontend unit tests 535/535, type-check and lint of the changed files passed. On a local dev server the event page's head carried the new `og:image` (1200×630) and X card tags, the icon and manifest links, and every new file returned HTTP 200 with the right content type. The icons were reviewed as rendered images at 16 to 512 px. The production build was not run and no share preview was tested on a live network. Not deployed.

## EO Riyadh at a Glance: special thanks list — 2026-12-10

- **Owner update:** the special-thanks band on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) now names Eng. Sami Al-Jasser (CEO, Misk City) and Loay Al Alfi (CXO, Misk City). The entry for Dr. Badr Al-Badr is removed at the owner's request, and the two remaining cards are centred.
- **Owner update (portraits):** both cards show owner-supplied portraits (`sami-al-jasser.webp`, `loay-al-alfi.webp` in `frontend/public/events/wow-2026/speakers/`, cropped square to 384×384), assigned in the order supplied. Reuse permission was not independently verified.
- **Owner update (host partner):** under the thanks cards, a highlighted card names Misk City as "Host Sponsor" / "الشريك المستضيف" with the owner-supplied full Mohammed Bin Salman Nonprofit City logo (`frontend/public/events/wow-2026/partners/misk-city-full.png`, 458×110 as supplied). The logo file is small, so it is shown at up to 416px wide.
- **Checks (local, source only):** frontend unit tests, type-check and lint of the changed files passed; the band was viewed on a local dev server. The production build was not run. Not deployed.

## EO Riyadh at a Glance: venue named Visitor Center, Misk City — 2026-12-10

- **Owner update:** the venue on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) reads "مركز الزوار، مدينة محمد بن سلمان غير الربحية (مدينة مسك)" / "Visitor Center, Misk City" (was "مدينة مسك، مركز هنا للتجارب" / "Misk City, Hena Experience Center"). The map link and QR code are unchanged; the link still opens the Google Maps place named "Hena Experience Center".
- **Connected surfaces:** hero and venue card, events index card, page metadata, Google Calendar link, ICS file (sequence 10, same UID), email share text, weather heading, QR code title and the RSVP ticket email.
- **Database:** forward migration `2026_12_10_170000_rename_wow_event_venue_to_visitor_center.php` updates location, venue name and the Arabic location, each only while it still holds the previous wording. Until it runs in production the API keeps returning the previous venue wording. The Luma listing must be updated by the organizer.
- **Checks (local, source only):** frontend unit tests 534/534, type-check and lint of the changed files passed; Laravel `WowDirectRegistrationTest` and `EventArabicTextTest` passed all 120 assertions with PHPUnit warnings (not investigated) on the session's PHP 8.3.6. The event page was viewed on a local dev server in Arabic at 320px and 1280px and English at 390px, and the events index in Arabic at 390px: the new venue wording shows, with no horizontal scroll or page errors. The full backend suite and production build were not run. Not deployed; hosted CI, merge, production migration and live verification are pending.

## EO Riyadh at a Glance: daytime hero image — 2026-12-10

- **Owner update:** the hero on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) now uses the owner-supplied daytime rendering of Misk City (`frontend/public/events/wow-2026/hero-misk-city-day.jpg`, 1344×756) in place of the evening rendering, which is removed. The dark gradient over the hero is unchanged. The events index card and social preview image are not changed. Reuse permission for the rendering was not independently verified. See the [artwork guide](docs/WOW-EVENT-ARTWORK.md#daytime-hero--10-december-2026).
- **Checks (local, source only):** frontend unit tests 534/534 and type-check passed. The hero was viewed on a local dev server in English at 1440px and 320px and Arabic at 390px and 768px: the image loads, text is readable over the gradient, no horizontal scroll, no page errors. At desktop widths the logo inside the rendering shows faintly behind the EO Riyadh logo. Lint, the production build and the accessibility browser gate were not run. Not deployed.

## EO Riyadh at a Glance: portrait for Aiman Said — 2026-12-10

- **Owner update:** the "About the EO experience" short-talk card on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) now shows the owner-supplied portrait of Aiman Said (`frontend/public/events/wow-2026/speakers/aiman-said.webp`, cropped square to 384×384) instead of initials. Reuse permission was not independently verified.
- **Checks (local, source only):** frontend unit tests and type-check passed; the test confirms the portrait file exists. The card was not viewed in a browser and the production build was not run. Not deployed.

## EO Riyadh at a Glance: short talks slider — 2026-12-10

- **Owner update:** a "Short talks" section sits between the moderator and the attire section on the [event page](https://wosool.org/events/eo-riyadh-wow-2026). Six talks run in two auto-moving rows, the first moving left and the second right: EO Riyadh (Musaad Alkadi), EO Riyadh Accelerator (Mohammed Alsolami), the EO experience (Aiman Said), EO partnerships (Mohamed Balsharaf), the EO Saudi Summit (Abdelrahman Al Kuhaymi) and EO Learning (Suhail Tarabulsi).
- **Sources:** portraits and name spellings come from the EO Riyadh board record shown at `/eoa/leadership#board`; talk topics and roles are the owner's wording. Aiman Said is not in the board record, so his card shows initials. Two roles differ from the board record and follow the owner's text: Musaad Alkadi (owner: Partner, Graphene Ventures; board: Senior Principal) and Suhail Tarabulsi (owner: Founder, Delta; board: Acting General Manager, ICT Business, Delta CJSC). Arabic names without a board record are transliterations pending owner confirmation.
- **Behaviour:** rows pause on hover and keyboard focus. With reduced-motion settings they do not move and can be scrolled by hand. The looping copy of each row is hidden from assistive technology.
- **Data and code:** `glanceShortTalks` in `frontend/src/lib/glance-speakers.ts`; `ShortTalkRow` in the event page; `.glance-talks-*` rules in `frontend/src/app/globals.css`. Frontend only.
- **Checks (local, source only):** frontend unit tests 534/534, type-check and lint of the changed files passed. On a local dev server (English 1280px, Arabic 390px) the first row moved left and the second right, each row's content was wider than its window so the loop has no gap, there was no horizontal page scroll and no page error; with reduced motion the rows stayed still. Only Chromium was run. The production build and accessibility browser gate were not run. Not deployed.

## EO Riyadh at a Glance: Arabic titles and panel label — 2026-12-10

- **Owner corrections:** on the [event page](https://wosool.org/events/eo-riyadh-wow-2026), the Arabic names now read "الأستاذ نبيل النور برهانو" (speaker) and "الأستاذ لؤي الألفي" (special thanks). The panel is labelled "جلسة حوارية خاصة" / "Special discussion panel", and the owner confirmed the Arabic panel title and line. English names are unchanged.
- **Owner wording:** the dress section heading reads "الزي المقترح للحضور الكرام" / "Suggested attire for our guests" (was "الزي المقترح" / "Dress code"). The section link in the page navigation is unchanged.
- **Owner correction:** the moderator's role reads "مؤسس، لاماركا" / "Founder, Lamarka" (was CEO), on his card and in the 3:00 PM agenda slot.
- **Checks (local, source only):** frontend unit tests, type-check and lint of the changed files passed; the Arabic page was viewed on a local dev server at 390px. The production build was not run. Not deployed.

## EO Riyadh at a Glance: discussion panel title — 2026-12-10

- **Owner update:** the founder panel on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) is titled "From First Break to Breakthrough: Who Opened the Door?" with the line "Founders from the power of community to win the first customer and reach the next market". It appears in the 3:00 PM agenda slot and in a title card above the speakers. English is the owner's wording; the Arabic is a translation pending owner confirmation (`glancePanel` in `frontend/src/lib/glance-speakers.ts`).
- **Checks (local, source only):** frontend unit tests, type-check and lint of the changed files passed; the page was viewed on a local dev server in English at 1280px and Arabic at 390px with no horizontal scroll. The production build was not run. Not deployed.

## EO Riyadh at a Glance: moderator portrait — 2026-12-10

- **Owner update:** the moderator card on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) now shows the owner-supplied portrait of Mr. Fouad Alnazawi (`frontend/public/events/wow-2026/speakers/fouad-alnazawi.webp`, cropped square to 384×384) instead of initials. Reuse permission was not independently verified.
- **Checks (local, source only):** frontend unit tests, type-check and lint of the changed files passed; the card was viewed on a local dev server. The production build was not run. Not deployed.

## EO Riyadh at a Glance: moderator and special thanks — 2026-12-10

- **Owner update (moderator):** the [event page](https://wosool.org/events/eo-riyadh-wow-2026) names Mr. Fouad Alnazawi, CEO of Lamarka ([@fouad99](https://x.com/fouad99)), as moderator, in the Speakers section and in the 3:00 PM agenda slot. No portrait was supplied, so the card shows initials.
- **Owner update (special thanks):** a highlighted band directly under the hero thanks Dr. Badr Al-Badr (CEO, Misk Foundation), Eng. Sami Al-Jasser (CEO, Misk City) and Loay Al Alfi (CXO, Misk City) for the support and strategic partnership between Misk and EO. Names and titles are as supplied by the owner and were not independently checked; Arabic names and titles are translations pending owner confirmation.
- **Data:** `glanceModerator` and `glanceThanks` in `frontend/src/lib/glance-speakers.ts`. Frontend only; no API, schema or email change.
- **Checks (local, source only):** frontend unit tests 532/532, type-check and lint of the changed files passed. The page was viewed on a local dev server in English at 1280px and 320px and Arabic at 390px with the API unreachable: no horizontal scroll, no page errors. The production build and accessibility browser gate were not run. Not deployed.

## EO Riyadh at a Glance moves to Saturday 19 December with a shorter schedule — 2026-12-10

- **Owner update (date and hours):** the [event](https://wosool.org/events/eo-riyadh-wow-2026) moves from Friday 18 December to **Saturday 19 December 2026, 2:30 PM – 6:30 PM** Riyadh time (previously 4:00 PM – 11:00 PM). The "Official program" line now reads 3:00 PM – 5:00 PM.
- **Owner update (schedule):** four slots: 2:30 PM welcome reception and Asr prayer; 3:00 PM opening remarks, introduction to EO Riyadh and EO Accelerator, and founder panel (speakers unchanged); 5:00 PM Maghrib prayer; 5:30–6:30 PM open networking until Isha prayer. The 8:00 PM dinner slot is removed because the new schedule ends at 6:30 PM, and "dinner" is dropped from the page description.
- **Connected surfaces:** hero date and hours, events index card (date badge; shown until the event ends), page metadata, Google Calendar link, ICS file (sequence 9, same UID), email share text, weather heading and the RSVP ticket email. Venue, map link, speakers and partners are unchanged.
- **Registration cutoff:** direct registration now closes at the event's end, 6:30 PM on 19 December (previously 11:00 PM on 18 December).
- **Database:** forward migration `2026_12_10_150000_reschedule_wow_event_to_december_19.php` updates start and end only while the record still holds the 18 December schedule. Until it runs in production the API keeps returning the previous date. Registrations and approvals are not touched; people already registered are not notified by this change, and the Luma listing must be updated by the organizer.
- **Checks (local, source only):** frontend unit tests 531/531, type-check and lint of the changed files passed; `content:check` reported 0 integrity problems; the full Laravel suite ran with no failures (4,208 assertions, PHPUnit warnings not investigated) on the session's PHP 8.3.6 (below the supported patch level). The page was viewed on a local dev server in English at 1280px and Arabic at 390px with the API unreachable. The production build and accessibility browser gate were not run. Not deployed; hosted CI, merge, production migration and live verification are pending. See the [artwork and release guide](docs/WOW-EVENT-ARTWORK.md#saturday-19-december-schedule--10-december-2026).
- **Repair of `main`:** the merges of 10 December left two frontend files that did not compile (`frontend/src/app/newsletter/layout.tsx` held two metadata blocks; `frontend/src/lib/founder-spotlight.test.ts` had an unclosed test), so type-check and the founder test file failed on `main`. Both are fixed here, keeping the stricter newsletter metadata (`noindex, nofollow`, no referrer). Four traction lines in the 10 December founder catalog still carried the removed "not revenue" caveats and now match the cleaned wording.

## Founder directory: 24 Saudi founders from the owner's list — 2026-12-10

- **Owner request:** update the founder directory from a supplied list of 220 founders, checking each name, with profile cards and company logos. This update covers the list's Saudi section (75 rows); UAE and other GCC rows are the next batch.
- **Added:** 24 bilingual, source-linked founder profiles at 13 companies (9 new: PayTabs, Madfu, Vennre, Tweeq, Manafa, Abyan Capital, Raed Ventures, Nana, UTURN Entertainment; founders added to SiFi, Sary, Ninja and Ejari). Catalog `founder-directory-expansion-2026-12-10.json` and its frontend mirror are registered in the importer, the spotlight source and content coverage. Totals: 481 → 505 founders, 260 → 269 companies.
- **Not added:** 22 listed names could not be confirmed against a source and were left out; 34 were already listed. Dr. Meshari Alwashmi (AmplifAI Health) is confirmed but held until the company website is supplied. Details, corrections and evidence are in the [list review](docs/research/FOUNDER-LIST-REVIEW-2026-12-10.md).
- **Logos:** not added. Company websites could not be reached from the build session, so the nine new companies use the name fallback until original artwork is collected.
- **Checks (local, source only):** frontend unit tests 516/516 and type-check passed; content tests 14/14 and `content:check` reported 0 integrity problems; Laravel `FounderActivationTest` and `FounderDirectoryPresentationTest` ran with all 156 assertions passing and 15 PHPUnit warnings (not investigated) on the session's PHP 8.3.6 (below the supported patch level). Lint, the full backend suite, production build and browser checks were not run. No schema or API contract change. Not deployed: hosted CI, merge, the production `wosool:import-founders` run and live verification are pending.
## Saudi events refreshed and listed first — 2026-12-08

- **Owner request:** update the conference calendar on [/events](https://wosool.org/events) and put Saudi events first.
- **Dates corrected:** nine Saudi records now carry their organizers' rescheduled dates: Cityscape Global (1–4 Feb 2027), IDC CIO Summit (25–26 Jan 2027), Black Hat MEA (31 May–2 Jun 2027), BICSI (1–2 Jun 2027), 10DX (8 Jun 2027), RLC Annual Forum (6–7 Apr 2027), SuperReturn Saudi Arabia and its LP breakfast (19–20 Apr 2027) and Global AI Show Riyadh (12–13 Jul 2027).
- **Added:** ten Saudi events with organizer or named-source links: IS CyberNext final, Future Minerals Forum, 11th World Water Forum, TOURISE, Cityscape West KSA (Jeddah), Human Capability Initiative, DeepFest, Global Health Exhibition, FII10 (25–28 Oct 2027) and Global Logistics Forum 2027. The catalog is now 106 records.
- **Ordering:** the agenda, the selected-day list and the month grid show Wosool and Saudi entries first, then GCC, MENA and the world, within each day; the agenda remains chronological. Filters and copy are unchanged.
- **Open items and evidence:** see the [refresh record](docs/research/SAUDI-EVENTS-REFRESH-2026-12-08.md), including three Saudi records whose organizer pages currently show no dates.
- **Checks (local, source only):** frontend unit tests 516/516, type-check and lint of the changed files passed. Build, browser and backend checks were not run. Frontend only; no API, schema or hosting change. Not deployed; hosted CI, merge and live verification are pending.
## Newsletter link page kept out of search results — 2026-12-10

- `/newsletter`, the page that newsletter confirmation and unsubscribe emails link to, was the only page opened from a personal emailed link that search engines were allowed to index (`<meta name="robots" content="index, follow">`), and it used the site-wide title. Password reset, founder activation and email verification pages already set `noindex`. It now has its own layout with `robots: { index: false, follow: false }`, the title "تأكيد أو إلغاء النشرة | Newsletter subscription" and `referrer: "no-referrer"`, matching the password-reset pages, so the subscription id in the address is not passed to other sites.
- New test `frontend/src/lib/single-use-link-metadata.test.ts` finds every public page that reads a link token or renders the recovery or activation form and fails if its route lacks `noindex`. Against the previous code it flagged `newsletter` only. The CI SEO smoke now also checks `/reset-password`, `/activate-founder` and `/newsletter`. See [testing](TESTING.md).
- **Checks (local, source only):** full QA crawl on the branch before the change: 478 page visits, 0 with problems; `/newsletter` re-crawled after it (4 visits, 0 problems). After the change: frontend unit tests 525/525, lint, type-check, content tests and check, production-ops 23/23, hosting tests, SEO smoke (9 noindex routes), local-settings and production-settings builds pass; the served page carries `noindex, nofollow` and `no-referrer`. Laravel 432 tests passed before the change (backend untouched). Frontend metadata only; no API, schema, environment or deployment change. Not deployed.

## Opportunities heading names what is listed — 2026-12-09

- The [opportunities directory](https://wosool.org/opportunities) heading said "Connections that open doors." / "علاقات تفتح لك الأبواب." with a generic lead. It now reads "Funding, investors and startup perks" / "تمويل ومستثمرون ومزايا للشركات الناشئة" and names providers already in the catalog: funding from STV and Impact46, introductions to RAED and Merak, and credits and programs from Monsha’at Mazaya, NTDP, AWS and Google Cloud, and says members open each provider’s application page from its listing. No new provider, figure or claim was added.
- The copy lives in `frontend/src/lib/opportunity-catalog.ts`. `opportunity-catalog.test.ts` fails if a named provider leaves `frontend/src/data/opportunities.json` or changes group, if either language drops a name, or if the Arabic lead joins "و" directly to a Latin name (it renders on the wrong side of the name in right-to-left text, as the first draft did).
- **Checks (local, source only):** `npm run verify` on the rebased branch before this change passed (frontend 519/519, Laravel 432 tests on the session's PHP 8.3.6 with the runtime check skipped, production build). Full QA crawl before the change: 478 page visits, 0 with problems; after it, `/opportunities` routes re-crawled (8 visits, 0 problems) and the heading checked at 390px and 1366px in Arabic and English with no horizontal overflow. Frontend only; no API, schema or deployment change. Not deployed.

## EOA contact form autofill and reply notice — 2026-12-08

- The EO Accelerator contact form (`/eoa/contact`) was the only public form whose name, email and organisation fields had no `autoComplete`, so browsers and password managers could not fill them. They now use `name`, `email` and `organization`, matching `/contact`. The email field also reads left to right on Arabic pages. After sending, the form now says the inquiry reached the program team and that the team will reply to the given address within 2–3 business days. Before, it only said the inquiry was "recorded". It does not claim a confirmation email was sent, because the API accepts the inquiry even when that email fails.
- The member dashboard's company-name field now uses `autoComplete="organization"`. The admin cohort-name field in accelerator operations uses `autoComplete="off"`, so browsers no longer offer the admin's own name there.
- New test `frontend/src/lib/form-autocomplete.test.ts` fails when a public input for a visitor's own name, email, phone, organisation or password lacks `autoComplete`, or when an email or phone input lacks `dir="ltr"`. It finds fields by name, by id suffix (controlled inputs such as the sponsor form's) and by type, including show/hide password toggles. Admin screens are skipped. Negative controls show it catches each kind of regression. Against the previous code it flagged the three EOA contact fields, the dashboard company field and the cohort-name field. The journey is mapped as `EOA-CONTACT-001` in the [feature map](docs/verification/feature-map.json). See [testing](TESTING.md). Frontend only; no API, data or schema change. CI, merge and deployment are pending.
## Founder directory opens on different founders every visit — 2026-12-10

- **Owner request:** show founder cards randomly on each site visit. The homepage "Meet the founders" strip already drew a different slice per visit; the [founders directory](https://wosool.org/founders) always loaded the same first 24 profiles and only shuffled those.
- **Change:** the directory page now sends a per-visit start point (`start` UUID) to `GET /api/v1/founders`, which rotates the order inside each region. Saudi Arabia still leads, then GCC, MENA and the rest; featured profiles stay first in their region; "load more" continues the same sequence without repeats, and filters by sector, stage, country or region rotate the same way. Search results and exact card links keep the default order. Rotated responses are sent with `Cache-Control: no-store`.
- **Compatibility:** `start` is optional, so other API consumers are unchanged. No schema change; the ordering reuses the existing `founder_uid` column. Until the API release is live, the page's `start` parameter is ignored by the older API and the directory behaves as before.
- **Checks (local, source only):** frontend unit tests 516/516, type-check and lint of the changed files passed; Laravel `PublicFounderDiscoveryTest`, `FounderAntiScrapingTest` and `FounderDirectoryPresentationTest` ran with all 197 assertions passing and 12 PHPUnit warnings (not investigated) on the session's PHP 8.3.6 (below the supported patch level). On a local dev server with a stubbed API, two separate visits each made one directory request with a different `start`. The full backend suite, production build and the directory browser gate were not run. Not deployed; hosted CI, merge, API and frontend release and live verification are pending. See the [directory guide](docs/PUBLIC-FOUNDER-DIRECTORY.md).
## Public copy, language switching and indexing pass — 2026-12-10

- **Owner request:** improve SEO, keep pages friendly on all browsers and screen sizes, and reduce AI or review notes in public view.
- **Founder and company cards:** 44 traction lines (Arabic and English) no longer carry reviewer-style caveats such as "not revenue", "company-reported … not audited revenue" or "reviewed October 2026"; each keeps its sourced fact, date and source link. Facts such as an undisclosed round size stay. Catalog mirrors are updated, and forward migration `2026_12_10_130000_refresh_company_traction_copy.php` applies the frozen before/after copy in `backend/database/data/founder-traction-copy-2026-12-10.json` to production company records only where the previous wording is still present, so administrator edits are kept. A frontend test now rejects these caveats in traction lines.
- **English visitors on `/news`:** fixed a hydration failure. The saved language was applied while the newsroom was still hydrating, so React discarded the server HTML and logged an error. The saved language is now applied as a transition (`frontend/src/lib/locale.tsx`).
- **Indexing:** `/newsletter` (email confirmation and unsubscribe links) now has a title and `noindex, follow`. Other public routes already had titles, descriptions, canonical links, social cards, sitemap entries and robots rules; no change was needed there.
- **Screen sizes:** 22 public routes were loaded in Arabic and English at 320, 390, 768, 1024 and 1440 px (220 views, API unreachable); none scrolled horizontally.
- **Not covered:** news stories and their key facts still contain similar caveats; Safari and Firefox were not run (only Chromium is installed in the build session); structured data for the EO Riyadh at a Glance event is not added yet.
- **Checks (local, source only):** frontend unit tests 516/516, type-check and lint of the changed files passed; content tests 14/14 and `content:check` 0 integrity problems; Laravel `CompanyTractionCopyTest` and `FounderActivationTest` passed their assertions with PHPUnit warnings (not investigated) on the session's PHP 8.3.6. After the language fix, 10 English page loads on a dev server (6 on `/news`) produced no hydration error; before it, `/news` failed in 3 of 5 English runs. The production build, accessibility browser gate and full backend suite were not run. Not deployed; hosted CI, merge, production migration and live verification are pending.
## EO Riyadh at a Glance: Hena Experience Center, speakers and new schedule — 2026-12-10

- **Owner update (venue):** the [event page](https://wosool.org/events/eo-riyadh-wow-2026) now names the venue as "Misk City, Hena Experience Center" / "مدينة مسك، مركز هنا للتجارب", with the owner-supplied [Google Maps link](https://maps.app.goo.gl/ixQDoptVQPPJrTvn9) (it redirects to the Google Maps place "Hena Experience Center") and a regenerated QR code (`location.svg`). The Arabic venue wording is a translation and has not been checked against the venue's own Arabic name.
- **Owner update (speakers):** a new Speakers section and an agenda speaker list show Nabil Alnoor Borhanu / نبيل النور برهانو (Founder of Graphene Ventures, [@NabilAlnoor](https://x.com/NabilAlnoor)) and Dr. Meshari F. Alwashmi (Founder of AmplifAI Health, [@MeshariAlwashmi](https://x.com/MeshariAlwashmi)), followed by "… and EO Members". Portraits are the two owner-supplied images, cropped square to 384×384 WebP in `frontend/public/events/wow-2026/speakers/`, assigned in the order supplied. Dr. Alwashmi's Arabic name ("د. مشاري الوشمي") is a transliteration pending owner confirmation. Data lives in `frontend/src/lib/glance-speakers.ts`.
- **Owner update (schedule):** the agenda is now four slots: 4:00–5:00 PM welcome reception; 5:00 PM Maghrib break; 5:30 PM opening remarks, introduction to EO Riyadh and EO Accelerator, and founder panel; 8:00 PM dinner, networking, Isha break and open evening gathering. The separate 6:30 PM Isha, 7:00 PM learning and 9:00–11:00 PM slots are removed. Event hours (4:00–11:00 PM) and the "Official program: 5:30–8:30 PM" line are unchanged because the owner did not change them.
- **Connected surfaces:** hero and venue card, events index card, page metadata, Google Calendar link, ICS file (sequence 8, same UID), email share text, weather heading and the RSVP ticket email.
- **Database:** new forward migration `2026_12_10_120000_move_wow_event_to_hena_experience_center.php` updates location, venue name, map link and Arabic location, each only while it still holds the previous Misk City value. Until it runs in production the API keeps returning the previous venue wording and link. Registrations, approvals, partner roster and the Luma link are not touched; the Luma listing must be updated by the organizer.
- **Checks (local, source only):** frontend unit tests 516/516, type-check and lint of the changed files passed; Laravel `WowDirectRegistrationTest`, `EventArabicTextTest` and `GlanceEventPartnersTest` ran with all 134 assertions passing and 20 PHPUnit warnings (not investigated) on the session's PHP 8.3.6 (below the supported patch level). The page was viewed in a local dev server in English at 1366px and Arabic at 390px with the API unreachable; the QR code was decoded back to the new link. The full backend suite, production build and accessibility browser gate were not run. Not deployed; hosted CI, merge, production migration and live verification are pending. See the [artwork and release guide](docs/WOW-EVENT-ARTWORK.md#hena-experience-center-speakers-and-schedule--10-december-2026).

## EO Riyadh at a Glance hero uses the Misk City evening view — 2026-12-08

- **Owner request:** the hero background on the [event page](https://wosool.org/events/eo-riyadh-wow-2026) now shows the owner-supplied evening architectural rendering of Misk City (`frontend/public/events/wow-2026/hero-misk-city.jpg`, 1600×985 JPEG resized from the supplied 2480×1526 image) in place of the illustrated winter-evening garden.
- **Scope:** hero background only. The existing contrast overlays, logo, text and buttons are unchanged; the focal point is adjusted so the building stays visible on phones and desktop. The events index feature, card fallback, Open Graph image and `cover_image_url` still use `hero-winter-evening.jpg`.
- **Asset note:** the image is a rendering, not a photograph of the event, and is used as supplied by the owner; reuse permission was not independently verified. See the [artwork and release guide](docs/WOW-EVENT-ARTWORK.md#misk-city-hero-background--8-december-2026).
- **Checks (local, source only):** static composites of the hero at 1440px and 390px with the existing overlays reviewed for text contrast. Lint, type-check, unit tests, production build and browser checks were not run. No schema, API, dependency or deployment change. Not deployed.

## Newsroom: Saudi-first sources, three pillars and a reference on every story — 2026-12-08

- **Owner request:** keep the news current and about entrepreneurship, private investment and community, Saudi first, with Zero to One (zto.sa) and Jawlah (jawlah.co) as priority sources, and always add a reference.
- **Rules:** the [newsroom guide](docs/WEEKLY-NEWSROOM.md#editorial-focus-and-source-priority) now sets the three pillars, the Saudi → GCC → MENA → world order, the two priority sources and the reference requirement. A frontend test fails when a story dated from 1 December 2026 lacks a pillar tag or a source link, when recent Saudi stories are outnumbered by GCC ones, or when neither priority source appears in current coverage.
- **Stories:** eight bilingual briefs added to both catalog mirrors (176 → 184), six Saudi and two GCC, each linked to its Zero to One or Jawlah article; five existing December stories tagged by pillar. A weekly edition dated 8 December covers National Water Company's startup stake, Manafa's supply-chain financing and the Tasnif agreement.
- **Feed:** the daily `news:sync` run now also reads the Zero to One feed (`https://zto.sa/feed`) and stores items as private drafts for editorial review. Jawlah has no working feed and stays a manual daily check.
- **Evidence and gaps:** see the [source record](docs/research/NEWS-SOURCES-2026-12-08.md), including names given only in Arabic and two reports left out.
- **Checks (local, source only):** frontend unit tests 515/515, type-check and lint of the changed files passed; content review tests 27/27; Laravel suite 432 tests with no failures on the session's PHP 8.3.6 (below the supported patch level; dependencies installed with scripts and the platform check skipped). Production build and browser checks were not run. No schema or API contract change. Not deployed: hosted CI, merge, the production `wosool:import-news` run and live verification are pending, and the feed has not been read from the production server.

## Wosool board member update — 2026-12-07

- **Owner update:** the third seat on the Wosool board card list (homepage and About, Arabic and English) now shows Omar Alomar / عمر العمر of Cyber Cube, linking to [cc.com.sa](https://cc.com.sa/), in place of Anas Alsahali of SEQUENCIVE. The card links to his owner-supplied [LinkedIn profile](https://sa.linkedin.com/in/oalomar). His owner-supplied portrait is added as `frontend/public/wosool/board/omar-alomar.webp` (224×224, cropped square from the supplied image). The previous portrait file stays in `frontend/public/wosool/board/` unused. Frontend data only (`frontend/src/components/sections/WosoolBoard.tsx`); no API, schema or hosting change. Local checks were not run; hosted CI, merge and deployment are pending.

## EO Riyadh at a Glance moves to Misk City — 2026-12-08

- **Owner update:** the event venue is now Misk City (Mohammed Bin Salman Nonprofit City), Riyadh — "مدينة مسك، الرياض" — replacing Almashtal. Date, hours (Friday 18 December 2026, 4:00–11:00 PM Asia/Riyadh), official programme, agenda, dress code and artwork are unchanged. Directions use the owner-supplied [Google Maps link](https://maps.app.goo.gl/ehQBpNZwBrGZ62Ln7), which resolves to Mohammed Bin Salman Nonprofit City, with a regenerated QR code (`location.svg`).
- **Partner logo:** the owner-supplied Mohammed Bin Salman Nonprofit City logo (`frontend/public/events/wow-2026/partners/misk-city.png`, 340×88 transparent PNG prepared from the supplied image) takes the Riyadh Golf Club place in the eight-logo roster and links to [miskcity.sa](https://miskcity.sa/). The Riyadh Golf Club file stays in the repository, unused, so the live roster does not break before the production migration runs.
- **Connected surfaces:** event page venue card and hero, events index card, page metadata, Google Calendar link, ICS file (sequence 7, same UID), email share text, weather heading and the RSVP ticket email.
- **Database:** new forward migration `2026_12_08_150000_move_wow_event_to_misk_city.php` updates location, venue name, map link and Arabic location only while they still hold the Almashtal values, and swaps the Riyadh Golf Club roster entry for Misk City in place (order, type and published state kept). Until it runs in production the API keeps returning the previous venue and the Riyadh Golf Club logo. Registrations, approvals and the Luma link are not touched.
- **Not changed:** the illustrated winter-evening hero (not a photograph of the venue) and the external Luma listing. See the [artwork and release guide](docs/WOW-EVENT-ARTWORK.md).
- **Checks (local, source only):** frontend unit tests 514/514, type-check and lint of the changed files passed; Laravel `WowDirectRegistrationTest`, `GlanceEventPartnersTest` and `EventArabicTextTest` passed 19/19 on the session's PHP 8.3.6 (below the supported patch level; dependencies installed with scripts and the platform check skipped). The full backend suite, production build and browser checks were not run. Not deployed; hosted CI, production migration and live verification are pending.

## Page headings and a way forward when the API is down — 2026-12-07

- With the API unreachable, three public screens rendered without any `<h1>`: `/apply`, founder profiles (`/founders/<slug>`) and company profiles (`/founders/companies/<slug>`). Screen-reader users landing there had no page heading, and `/apply` showed only "Unable to check your session. Please try again." with no button. `/apply` now has a heading ("Apply to Wosool" / "طلب العضوية"), and when the session check fails it offers **Try again** and **Continue to registration**. Profile pages show "Founder profile" / "Company profile" (Arabic: "ملف المؤسس" / "ملف الشركة") as the heading while the profile loads or when it is unavailable; a loaded profile keeps its name as the only heading.
- The accessibility browser gate (`frontend/scripts/check-accessibility.mjs`) now also fails when a public page lacks exactly one visible `<h1>` in its outage state. Before the fix it failed exactly these three routes in Arabic and English at 390px and 1366px (12 of 224 visits); after it, all pass. The journey is mapped as `PUBLIC-OUTAGE-RECOVERY-001` in the [feature map](docs/verification/feature-map.json). See [testing](TESTING.md). Frontend only; no API, data or schema change. CI, merge and deployment are pending.

## EO Riyadh at a Glance moves to Almashtal — 2026-12-07

- **Organizer update:** the event is now at Almashtal, Riyadh (المشتل، الرياض) on Friday 18 December 2026, 4:00–11:00 PM Asia/Riyadh (previously 3:00 PM at Riyadh Golf Club). The official programme stays 5:30–8:30 PM. Directions use the organizer's [Google Maps link](https://maps.app.goo.gl/FyYgXaJ7Lcz85TAdA), including a regenerated QR code.
- **Agenda:** the 3:00 PM reception and the 3:00–5:00 PM golf slot are replaced by one 4:00–5:30 PM slot, "Winter Afternoon & Open Networking" / "لقاء مفتوح وعصرية الشتاء", with the organizer's bilingual description. The Maghrib break, formal opening, Isha break, learning session, dinner and evening networking are unchanged.
- **Dress code:** "Smart Casual – Winter Attire" / "أزياء شتوية أنيقة" replaces the golf options and the golf-shoe note. The dress guide shows four of the existing avatars (smart casual and Saudi thobe; smart casual and elegant abaya) from a new sprite without the golf figures.
- **Artwork:** an original illustrated winter-evening garden (string lights, greenery, a contemporary pavilion, olive, beige and gold) replaces the golf-course hero on the event page, the events index, card fallbacks and the Open Graph image. It is an illustration, not a photograph of Almashtal. The hero accents use the same earthy palette; EO Riyadh, EO Accelerator and Wosool marks are unchanged.
- **Connected surfaces:** page metadata, Google Calendar link, ICS file (sequence 6, same UID), email share text, weather heading and the RSVP ticket email now carry the new venue, hours, directions and dress code.
- **Database:** new forward migration `2026_12_07_210000_move_wow_event_to_almashtal.php` updates venue, map link, 4:00 PM start, English and Arabic description, cover image and the `golf` tag, each only while it still holds the previous published value. Event id, slug, registrations, approvals, OTP records, partner roster and Luma link are not touched. Earlier migrations are unchanged.
- **Not changed:** the partner roster, including the Riyadh Golf Club logo, and the external Luma listing. See the [artwork and release guide](docs/WOW-EVENT-ARTWORK.md).
- **Checks (local, source only):** frontend lint, type-check, 514/514 unit tests and the CI-settings build passed; Laravel 430/430 tests passed on the session's PHP 8.3.6 (below the supported patch level, installed with the platform check ignored). The built page was checked in Arabic and English at 390px and 1440px: new venue, 4:00 PM start, map link, no horizontal overflow, no golf wording in page text. Not deployed; production migration and live verification are pending.

## Main CI repair: regional news key facts — 2026-12-06

- `main` CI (frontend job, run 47534062999 on `3811399`) failed because the two regional briefs added on 5 December (`egypt-visa-africa-demo-day-december-2026`, `saudi-technology-market-growth-november-2026`) had two key facts each; regional coverage requires at least three. Each brief now lists a third fact it already states in its own sourced excerpt or body (the Cape Town closing event of Visa’s African fintech accelerator; more than 1,500 companies supported by the National Technology Development Program), in English and Arabic, identically in both news mirrors. No new claim or source.
- The content review test's expected news total now matches the 176-story catalog (CI never reached that step once the unit test failed). Local checks: frontend tests 499/499, content tests 14/14, content check, lint, type-check, production-ops, hosting, entrepreneur validation and production-env build passed. Backend tests and the browser QA crawl were not run locally: the session's PHP 8.3.6 is below the repository's patched-runtime floor, so the hosted PHP 8.3/8.4/8.5 jobs are the backend evidence. Data only: no API, schema, import or deployment change.

## Regional newsroom sources — 2026-12-05

- Added bilingual briefs on Saudi technology growth and Egyptian participation in Visa’s African accelerator. Added both publishers to the [newsroom guide](docs/WEEKLY-NEWSROOM.md).

## English program, sponsor and event text on Arabic pages — 2026-12-05

- On Arabic pages, program, sponsor and event cards printed English text with right-to-left direction, so full stops and leading numbers landed at the wrong end of the line. For example, a program benefit read "weekly workshops 6" and a description started ".growth metrics". The cards now wrap record text in `<bdi>`, so English reads correctly while the cards keep their right-to-left alignment. Arabic text and English pages look the same as before. A new test (`frontend/src/lib/record-text-direction.test.ts`) fails if a card prints record text without the wrapper. See [testing](TESTING.md). Frontend only; no API, data or schema change. CI, merge and deployment are pending.

## Laravel security patch — 2026-12-04

- `main` CI has failed `composer audit` on PHP 8.3, 8.4 and 8.5 since 3 December. Two `laravel/framework` advisories apply: [GHSA-cq3g-fj94-c8p3](https://github.com/advisories/GHSA-cq3g-fj94-c8p3) (CVE-2026-142611, empty array key validation bypass, medium, fixed in 13.43.0) and [GHSA-c25c-x5r7-2v5m](https://github.com/advisories/GHSA-c25c-x5r7-2v5m) (CVE-2026-142610, numeric validation can exhaust resources with an extreme exponent, high, published 4 December, fixed in 13.44.1). The backend lock now pins `laravel/framework` 13.44.1, the smallest release that fixes both. Its only runtime constraint change is a conflict with `laravel/horizon` below 5.47.0, which Wosool does not use. No other package changed.
- Laravel 13.43 disconnects every database connection when a test ends. `DataReadinessTest` replaced the whole database manager with a mock, so teardown failed. The test now uses a partial mock and still checks that database errors are not returned. Dependency and test change only: no UI, API, schema or hosting change. The patched framework reaches production only after a release.

## Arabic source lines on news pages — 2026-12-03

- Arabic news cards, story pages and weekly briefing cards no longer show English attribution text such as "Sooner press release via Zawya (25 November 2026)". They now read "بيان صحفي من Sooner عبر Zawya (25 نوفمبر 2026)". Publisher and company names stay as published, and English pages are unchanged. The wording is applied when the page renders (`frontend/src/lib/news-source.ts`), so catalog and API records need no new fields, import or migration. Arabic search also matches the Arabic wording. Tests cover every catalog source line. See the [newsroom guide](docs/WEEKLY-NEWSROOM.md). Frontend only; CI, merge and deployment are pending.
- Fixed an intermittent hosted-CI failure in the newsletter browser check (`frontend/scripts/check-newsletter.mjs`), seen on `main` at `5319853` and on this branch. The homepage hero video downloads gradually while it plays, so under 4x CPU throttling the homepage took about 20.5 seconds to reach network idle, close to the 30-second navigation timeout. The check now skips video requests and shows the poster image. Under the same throttling the homepage reaches network idle in about 2 seconds. `check-home-hero` still checks the video. Test-only change.
## Founder and startup news refresh — 2026-12-05

- Added Salma Tammam (Reme-D) and three bilingual news briefs covering Saudi licensing, Qatar investment cooperation and the Africa's Business Heroes prize. Candidate totals: 481 founders, 260 companies, 174 news. [Editorial evidence](docs/research/CONTENT-REFRESH-2026-12-05.md). Source integrity checks performed; hosted CI, independent review and production release remain separate.

## Frontend artifact OpenAPI gate — 2026-12-05

- Extended the standalone Hostinger runtime smoke check to require `/api/openapi.json`, exact JSON media type, OpenAPI 3.1.0, contract 1.9.0 and all ten documented public GET operation IDs from the built Next.js artifact. The live pre-change production check reproduced HTTP 404 for the contract and a separate same-origin founder lookup timeout, passing 17/19 probes. Source verification does not deploy or identify either serving revision. [Verification evidence](docs/verification/OPENAPI-ARTIFACT-GATE-2026-12-05.md).

## Laravel validation security patch — 2026-12-04

- Updated the backend lock from `laravel/framework` 13.42.0 to the immutable 13.44.1 release, the first Laravel 13 version that clears both `GHSA-cq3g-fj94-c8p3` (empty array-key wildcard validation bypass) and high-severity `GHSA-c25c-x5r7-2v5m` (resource exhaustion from extreme numeric exponents). No other installed package changes.
- Historical base `348139b` run 957 emitted the wildcard advisory. Base `e183d20` run 964 emitted 14 Laravel advisories, including both validation findings. Historical candidate head `a6b63e6` / tree `79f987a` passed all six run-962 jobs, with clean install, strict validation, a zero-advisory audit and 423 tests / 3,985 assertions on each hosted PHP 8.3, 8.4 and 8.5 job. Final-head PR Checks, independent approval and the project evaluation gates remain required before merge. Source dependency update only: no application code, API/schema, database data, privilege, deployment or hosting change beyond the base. [Dependency evidence](docs/DEPENDENCY_AUDIT.md).

## Founder and startup news refresh — 2026-12-04

- Added Khalid Shah (Nitx) and Louai Djaffer (Talenteo), refreshed the existing Nitx CEO profile and published two bilingual funding briefs to the candidate catalogs. Corrected public Ziina copy in both mirrors. Candidate totals: 480 founders, 259 companies, 171 news. [Editorial evidence](docs/research/CONTENT-REFRESH-2026-12-04.md). Hosted CI and independent review pending; no production import or deployment.

## Founder directory — 2026-12-03

- Added bilingual profiles for Quant co-founder Ahmed Bukhamseen and Floward co-founder Taiba Al-Humaidhi to the catalog and importer. See the [directory guide](docs/PUBLIC-FOUNDER-DIRECTORY.md).

## EO Riyadh board profiles — 2026-12-03

- Updated company links for three members on both board surfaces. See the [board link register](docs/research/EO-BOARD-LINKS-2026-11-12.md).

## More Saudi and UAE founders and balanced newsroom cards — 2026-12-02

- Added 11 bilingual founder profiles across eight companies, including Tameed, Nqoodlet, Edama Organic Solutions and Takalam. The research catalog now covers 476 founders across 257 companies. The [research record](docs/research/SAUDI-FOUNDER-DIRECTORY-2026-12-02.md) lists the people, sources and production import steps.
- Balanced the closing rows of the Arabic and English [newsroom](docs/WEEKLY-NEWSROOM.md). A full page of 12 stories has four rows of three on desktop and six rows of two on tablets. Search results and additional pages keep every story visible.

## Saudi technology founders — 2026-12-02

- Added 16 sourced, bilingual profiles across nine Saudi technology companies and nine official company logos. The founder catalog now contains 465 founders and 249 companies. See the [founding sources and import notes](docs/research/SAUDI-FOUNDER-DIRECTORY-2026-12-02.md).

## Newsroom presentation — 2026-12-02

- Reorganized the news page around direct navigation to the weekly briefing and daily feed. Added a Riyadh skyline masthead, color-coded bilingual briefing cards, publisher marks and a featured-story layout. The [newsroom guide](docs/WEEKLY-NEWSROOM.md) describes the weekly edition and daily search.

## Weekly newsroom briefing — 2026-12-02

- Published the inaugural Arabic and English briefing to the frontend catalog with three sourced stories and a practical takeaway for each. The weekly section on `/news` supports an edition archive. The existing daily news task prepares subsequent editions on Sundays in Riyadh. See the [newsroom publication guide](docs/WEEKLY-NEWSROOM.md).

## Event imagery and Wosool brand colors — 2026-12-02

- Redesigned the bilingual events index with the EO Riyadh golf-sunset invitation, illustrated agenda cards and community event covers. Conference cards use event or organizer artwork and host-city photographs. Calendar markers and activity labels share the Wosool brand palette. See the [calendar guide](docs/FOUNDER-CALENDAR-2026-10-12.md).
- Existing event records can use cover, legacy and gallery images through the public API. The public RSVP and approval flows continue to use the existing event routes. This frontend change requires a rebuild and has no schema migration.

## Main CI repair — 2026-12-02

- Repaired the failing regional-metrics Feature Map gate on exact `main` baseline `6b908de361a6d272a08bdc1dfc210c9592542f6b`. The validator now accepts documented state expectations, requires at least two non-empty string steps and Arabic/English role-name selectors for every web journey independently of optional locale metadata, and has negative regressions for empty steps, missing localized names and empty expectations. Preserved the pending hosted-client-test trust boundary.
- Pinned transitive production `ws` to patched 8.23.1 after `GHSA-37g9-w4hg-h9qr` made the next audit step fail; synchronized npm and both pnpm workspaces/lockfiles without changing the Hostinger runtime baseline. [Verification evidence](docs/verification/FEATURE-MAP-CI-2026-12-02.md). No public UI, API, database, hosting or production data changed.
- After those gates cleared, hosted CI exposed a streamed-page synchronization defect in the event partner-strip test. It now waits for the single visible strip instead of counting React's hidden duplicate. The next WebKit check found that the Arabic 320px EOA directory checkbox could shrink below a reliable tap target; it is now fixed at 18px, and the layout check revisits any still-pending lazy logo while preserving the loaded-artwork-or-name-fallback requirement.

## EO Riyadh leadership portrait — 2026-12-02

- Updated [Abdulaziz Alothaim’s leadership portrait](docs/EOA-LEADERSHIP-2026-10-12.md) with the owner-supplied photograph.

## Founder and startup news refresh — 2026-12-02

- Added GlassPoint founder Rod MacGregor, refreshed three existing Ziina founder profiles, and added two bilingual funding briefs with original source dates. Candidate totals: 449 founders, 240 companies, 169 news briefs. Preserved existing artwork and identity keys; see [editorial evidence](docs/research/CONTENT-REFRESH-2026-12-02.md). No migration, import, hosting or membership change. Hosted CI and independent review pending.

## EO Riyadh at a Glance — Arabic programme times — 2026-12-02

- **Found (nightly loop, Arabic page at 390px):** the programme on `/events/eo-riyadh-wow-2026` showed English times ("3:00 PM", "9:00–11:00 PM") on the Arabic page, left-aligned against right-aligned Arabic labels, while the hero above already used Arabic times.
- **Changed:** the agenda moved unchanged into `frontend/src/lib/glance-agenda.ts`, and each slot now has an Arabic time in the hero's format (for example "٣:٠٠ عصراً", "٩:٠٠–١١:٠٠ مساءً"). These times are marked as Arabic and run right to left on Arabic pages. English times, slot order, labels, colours and the event data are unchanged. Frontend only.
- **Tests:** `glance-agenda.test.ts` checks that each Arabic time has the same clock values as the English time, uses no Latin letters or digits, and that slots stay in order within 3:00–11:00 PM.

## Public copy cleanup — 2026-12-01

- Shortened Arabic and English copy in the FAQ, public API introduction, accelerator mentoring and example directory. The sitewide browser crawl now flags visible AI notes, standalone pause text and anti-scraping labels. Accessibility names and directory access controls are preserved. See [testing](TESTING.md).

## Accelerator partners and ecosystem directory — 2026-12-01

- Displayed featured logos in full color after the accelerator homepage hero and at the top of the partners page, with bilingual relationship labels. Consolidated overlapping directories into one expandable, filterable list and retained program-published listings, official websites and partnership enquiries. Frontend only. See the [EOA guide](docs/EOA.md).

## Wosool board company labels — 2026-12-01

- Simplified the shared board cards on the homepage and About pages to display each company brand once in both languages: CIPHER, RABEH, SEQUENCIVE, Torood, Salesfine and Core Vision. Removed redundant descriptions from the local board-card data and rendering. Existing member names, photos, order, links and layouts remain unchanged. No backend or deployment configuration changes.

## EO Riyadh at a Glance — continuous partner logo strip

- Reused the existing rightward looping carousel engine for the event only, with eight approved logo assets, equal-sized one-row slots, original colors, compact icon-only pause control, touch/keyboard access and a static scrollable row for reduced-motion visitors. Removed the partnership enquiries and view-all text from this event section. Retained the existing API/fallback and administrator publication rules. Added a Chromium, Firefox and WebKit browser gate for Arabic/English at 320, 390, 768 and 1440px. No backend, migration, dependency or hosting configuration changes. Source changes only; CI, merge and live deployment require verification.

## EO Riyadh at a Glance — reliable partner visibility — 2026-12-01

- The event’s `#partners` section now renders the eight organizer-requested local logos immediately, including during API failure or an unconfigured legacy response. Configured administrator rosters (including deliberate empty lists) and successful nonempty published lists take precedence. Fallback is scoped to the public event page only; no new relationship claims, registration changes, or database migration. Added frontend roster tests and backend configured-roster regression coverage. Production endpoints could not be inspected; CI and live release verification remain outstanding. See [event release guide](docs/WOW-EVENT-ARTWORK.md).

## EO Riyadh at a Glance — eight aligned partner logos

- Added PICNIC, AXN Events and Riyadh Golf Club from the organizer-supplied original JPEGs as cropped transparent, antialiased PNGs. The eight requested partner logos share a single responsive row with equal-width tracks, centered contain sizing, consistent height and gaps, original proportions and contrast-aware surfaces. Narrow screens scroll horizontally without wrapping; desktop fits all eight when space permits. Retained existing administrator publication controls and added a separate additive migration for the three logos. Updated regression tests and documentation. Source changes verified; CI, database migration, merge and live rendering remain pending.

## EO Riyadh at a Glance — partner logos — 2026-12-01

- Added the organizer-requested LAMARKA, Misk Foundation, CODE by MCIT, The Garage and Monsha’at event partner roster using existing reviewed local artwork and organization websites. A guarded, additive migration preserves existing partners and administrator publication choices; the public strip continues to use published API records only. Reused BrandLogo framing, original colors and navy contrast for the white LAMARKA wordmark. Added migration and public-visibility regression coverage. No new sponsorship terms or relationship evidence are asserted. CI, migration and production rendering remain to be verified.

## EO Riyadh at a Glance — date change to 18 December 2026

- Rescheduled the event from Friday 11 December to Friday 18 December 2026. Retained Riyadh Golf Club, 3:00–11:00 PM Riyadh time, the official programme and agenda, existing event identity, Luma link and participant/approval records. Updated the public listing and hero, metadata, email sharing and future RSVP mail, Google/ICS calendar and registration cutoff. A guarded migration moves the existing canonical record's former start/end together. Updated the weather section with a preliminary long-range outlook (approximately 20°C high and 9°C low), and added warm evening clothing advice to the weather, dress code and future RSVP emails. Added registration boundary and canonical-date regression tests. External Luma schedule, previous attendee notifications, local prayer slots, CI and production migration/deployment require separate verification.

## EO Riyadh at a Glance — 2026-12-01

- Renamed EO Riyadh WOW Event to **EO Riyadh at a Glance** across public event pages, event listing, metadata, sharing links, calendar invitations, future RSVP emails and the canonical event database record. Preserved the existing URL, event date, venue, registration, ticket link and calendar UID. External Luma title and live deployment require separate verification.

## Events show Arabic descriptions and venues on Arabic pages — 2026-12-01

- **Found (QA crawl plus an Arabic-text scan at 390px):** on the Arabic homepage and `/events`, every event card printed its English description and location (for example the EO Riyadh WOW card: "Golf, entrepreneurial conversations, networking and dinner…" and "Riyadh Golf Club, Riyadh"). Events had no field for Arabic text, so administrators could not fix it.
- **Changed:** events gain a nullable `translations` column holding `ar.title`, `ar.description` and `ar.location`. The admin event editor has a new "Arabic text" section (right-to-left fields); empty fields fall back to the English text, and clearing all three removes the translation. The public API returns only filled Arabic fields (or `[]`), and `q` also searches the Arabic title and description. Event cards on the homepage, `/events` and `/dashboard/events`, the `/events` search box and the event detail page (including its server-rendered first view) use the Arabic text on Arabic pages. English pages, calendar downloads, metadata and RSVP emails are unchanged.
- **WOW event:** the migration adds the Arabic description and venue (نادي الرياض للقولف، الرياض) already used on `/events/eo-riyadh-wow-2026`, only when the record still has the current venue and no translation. The event name falls back to its canonical title, now "EO Riyadh at a Glance".
- **Tests:** `EventArabicTextTest` (6 cases: WOW record, admin save/trim, clearing, rejected keys and lengths, Arabic search, and saving/searching before the migration runs), `frontend/src/lib/event-text.test.ts` (4) and one new `admin-events.test.ts` case.
- **Feature map:** added the public event display/search/detail journey with Arabic and English role/name selectors, repeatable steps and state coverage. The drift gate now rejects web journeys without those selectors or steps; the remaining public product is still unmapped.
- **Verified locally:** `npm run verify` passes (frontend 478 tests, backend 423, content checks, lint, type-check, production build). QA crawl (every route, Arabic and English, 1366px and 390px, visitor and admin): 422 visits, 0 problems before and after the change. Local PHP is Ubuntu 8.3.6, below the repository's runtime floor, so Composer ran with the PHP platform check ignored; hosted CI on PHP 8.3–8.5 is the authoritative backend result.
- **Needs a production migration** (`2026_12_01_120000_add_event_arabic_text`, additive) before the Arabic WOW text appears on wosool.org. Until it runs, the API omits Arabic text, admin saves skip the Arabic fields and search uses English only, so nothing breaks. No deployment, hosting or data change was made by this loop.
## PR #312 merge reconciliation — 2026-12-01

- Reconciled the November 30 candidate with latest main, which already contains its founder and news records. Retained the consolidated 448-founder / 239-company / 167-story catalog without duplicates. [Validation and limitations](docs/research/CONTENT-REFRESH-2026-11-30.md#merge-reconciliation--1-december-2026). No production import or deployment.

## Regional metric source refresh — 2026-12-01

- Updated GCC/MENA tracked counts and their observation dates; unchanged growth periods remain intact. Restored unavailable worldwide founder count instead of substituting ecosystems. Retained sourced MENA top-100 listed-company sales scope. Updated contract and isolated browser regressions. No deployment or automatic-merge promotion. [Evidence and data gaps](docs/research/REGIONAL-METRICS-2026-12-01.md).
## Consolidated founder and startup news refresh — 2026-12-01

- Reconciled the unmerged 29–30 November Democrance, NJD Games, Iliad and Trella additions against current main, refreshed the existing Nour Al Hassan / Arabic.AI (Tarjama) profile, and re-verified Dr. Mohammed Alhussein's Mozn role and active company website from current official English and Arabic pages without changing either identity key. Added the bilingual FedAI brief. Candidate: 448 founders, 239 companies and 167 news records; zero integrity problems and 293 founder reviews due. See [consolidated evidence](docs/research/CONTENT-REFRESH-2026-12-01.md) and [Mozn review](docs/research/FOUNDER-REVIEW-2026-12-01.md). Existing database records, membership, hosting and artwork files untouched; fresh exact-head CI and independent review required.

## EO Riyadh WOW venue change — 2026-11-30

- Changed the organizer-designated venue to Riyadh Golf Club (نادي الرياض للقولف) and renamed the 3–5 PM activity to Experience RGC / تجربة قولف, following the club's official spelling. Updated the event labels, maps and QR code, event listing, SEO/social metadata, weather section, calendar exports and future RSVP emails. Added a guarded database migration; existing registrations, approvals, date and hours remain unchanged. The existing sunset artwork is decorative, not a venue photograph. Previously delivered messages and the external Luma listing require separate organizer updates. CI, migration and production checks remain pending.

## Contact page leads with Wosool topics; EOA browser gate explains logo failures — 2026-11-30

- **Found (390px, Arabic and English):** the main `/contact` form opened with three EO Riyadh Accelerator topics ("EOA privacy", "EOA fees", "EOA coaching"), each with the same description ("Contact the Accelerator team"), above "General question". Visitors who are not applicants met an unexplained acronym first, and the three options could not be told apart without knowing the program.
- **Changed:** Wosool topics now come first (General question stays the default) and the Accelerator topics are grouped last with their own descriptions that name the program in both languages (fees and payment, coaching sessions, application data). Category values and labels are unchanged, so the API, admin inbox filters, `/eoa/contact` and `?category=` links are unaffected. New test in `frontend/src/lib/contact-inbox.test.ts`; it fails on the old order.
- **CI gate:** the last `main` run (#293 merge) failed in `check-eoa-public-layout.mjs` at `webkit/ar/1440px` partners: after the planned fresh-page recovery, a directory `<img>` disappeared when `BrandLogo` moved through its fallbacks, but the gate kept indexing the changing `<img>` collection until it timed out. The gate now scrolls the nine stable logo spaces and waits for each to settle as loaded artwork, framed reviewed artwork or a named text fallback. Pending, broken and empty spaces remain failures. Failure output retains page, image-request and server-log diagnostics.
- **Regression fixture:** one Chromium English 390px case deliberately rejects The Garage's local artwork and requires the exact `The Garage` fallback. The settling helper's unit tests fail pending, broken and missing results and are part of `test:hosting`.
- **Verified locally:** 12 hosting tests, 473 frontend tests, lint and type-check pass. The production build passes with 99 static pages. The Playwright CDN returned HTTP 403, so the full Chromium/Firefox/WebKit run remains required in hosted CI. No API, schema, data, dependency, production record, deployment or hosting setting changed.

## Footer no longer repeats the page's own task; EOA WebKit prefetch race — 2026-11-29

- **Found (390px, Arabic and English):** the footer's "Join Wosool" invitation, which links to `/apply`, appeared on the signup and sign-in pages themselves (`/register`, `/login`, password recovery, email verification, onboarding, founder activation). On `/newsletter`, where a subscriber confirms or unsubscribes, a second "subscribe" box sat directly under the unsubscribe button.
- **Changed:** a new `footerPromotions(pathname)` helper in `frontend/src/lib/navigation.ts` hides the invitation on those account-entry routes (EOA pages already hid it) and hides the footer newsletter box on `/newsletter` only. Every other page, and the newsletter box on the account pages, is unchanged. Two new tests in `navigation.test.ts`; the wiring test fails on the old footer.
- `check-newsletter.mjs` took its footer preview screenshot on `/newsletter`; it now asserts that page has no footer signup and takes the preview on `/`.
- **CI gate:** PR #293's last `frontend` run failed once at `webkit/en/320px` with `Fetch API cannot load …/eoa/eligibility?_rsc=… due to access control checks`: WebKit reports an RSC prefetch cancelled by the next scripted `page.goto` as an uncaught page error. `check-eoa-public-layout.mjs` now lets in-flight `_rsc` requests finish (up to 5 s) before each navigation. The script-error assertion is unchanged.
- **Verified locally:** `npm run verify` passes; full QA crawl 422 visits / 0 problems before the change and a focused 40-visit crawl after it. WebKit is not installed in this sandbox, so the browser gate itself is a CI result. No API, data, dependency, deployment or hosting change.

## Company stage shows as words in Arabic and English — 2026-11-28

- **Found:** founder cards, founder profiles, the `/founders` stage filter and the member profile/company stage pickers printed the stored stage as-is. The profile form saves codes (`seed`, `series-a`) and the company form saves English labels (`Seed`, `Series A`), so Arabic pages showed English and English pages could show lowercase codes such as `seed`.
- **Changed:** these views now use the existing `programStageLabel` helper (already used for programs and member matches), with `exited` added. Stored values, filter values, API and data are unchanged; Arabic text a member typed is shown as written. Moved the partner-logo `eslint-disable` comment onto its own line so lint is warning-free.
- **Verified locally:** new label and wiring tests in `frontend/src/lib/program-labels.test.ts`; `npm run verify` and the QA crawl results are recorded in the PR. No API, schema, migration, dependency, deployment or hosting change.

## Transactional email plain-text part is readable and links to wosool.org — 2026-11-27

- **Found:** rendering the `text/plain` part of the shared bilingual email (`mail/bilingual.blade.php`, used by every `WosoolMail` and notification) showed four problems. It opened with `Wosool: https://api.wosool.org` (Laravel's default text header prints `APP_URL`, the API host). Detail rows ran together (`QuestionHow do I price…`). The copy-the-link fallback had no space before the URL and the action label had no link next to it. The footer was Laravel's `© Wosool. All rights reserved.` instead of the HTML footer.
- **Fixed:** the button, detail rows and link fallback are now `mail::wosool-*` components with `html/` and `text/` versions. Plain text shows `Label: value` rows and the action label followed by its URL, and drops the "if the button does not work" line. New text header and footer mirror the HTML ones: brand, `FRONTEND_URL`, the sender address and the bilingual "if you did not request this" line. The HTML part is byte-for-byte unchanged (compared before and after for a detail-row email and a code email). The newsletter has its own text template and is not affected.
- **Test:** `TransactionalEmailTest::test_plain_text_part_is_readable_and_links_to_the_public_site` sends a `WosoolMail` and a notification through the array mailer with `APP_URL=https://api.wosool.org`. It checks the text part for the public-site header, no API host, `Label: value` rows, labelled links, the footer and no HTML entities, and that the HTML part keeps its button, fallback and detail table. It fails on the old templates.
- No API, schema, data, dependency, deployment or hosting change.

## Newsletter plain-text part matches each email and no longer shows HTML entities — 2026-11-26

- **Found:** the plain-text part of newsletter emails (`mail/newsletter-text.blade.php`), which text-only clients and some previews show, escaped values as HTML, so a story such as "Founders & funds: Ali's raise" arrived as `Founders &amp; funds: Ali&#039;s raise`. The monthly digest also opened with the welcome line ("Welcome to Wosool: monthly news…"), and the main link had no label.
- **Fixed:** the text part now uses the same heading and intro as the HTML part for confirm, welcome and digest emails in Arabic and English, prints values without HTML escaping (it is sent as `text/plain`), labels the main link ("Confirm subscription:" / "Explore the Wosool community:") and adds the "Key updates" heading. HTML part, subjects, headers, unsubscribe handling and sending logic are unchanged.
- **Tests:** new `NewsletterTest::test_plain_text_part_matches_each_kind_and_does_not_contain_html_entities` (fails on the old template) checks all six kind/language combinations for raw `&`, apostrophes and quotes, the correct heading only, the labelled action link and the unsubscribe link outside confirmation emails.

## Email header logo shows in Gmail and Outlook — 2026-11-25

- **Found:** the shared transactional email header used the official horizontal logo as an SVG. Gmail and Outlook do not display SVG images, so recipients saw alt text instead of the logo.
- **Changed:** the same artwork is served as `frontend/public/wosool-logo-eo.png` (480×108, transparent, 2× the 240px display width) and used by the shared header. New test: the header image is a PNG/JPEG that exists in `frontend/public`, at least 2× display width, with proportional `width`/`height` (fails on the SVG header). Rendered at 390px and 1366px: logo at 240px, no horizontal overflow. No API, data, deployment or hosting change.

## Database assurance and scoped fixture corrections — 2026-11-28

- Added the first deterministic database feature map and drift gate, covering the existing named-admin readiness probe and a new disabled-by-default, expiring project-scoped Agent command for one-row corrections to unclaimed non-production founder fixtures.
- Added an additive, indexed audit schema and a transaction-bound correction service. Only three bounded public URL fields are permitted; preview is the default, values are represented by hashes in the audit, and project/identity/expiry/optimistic-lock/claimed-profile boundaries fail closed.
- Added synthetic Laravel coverage for preview, one-row apply, separate audit, adjacent-project and identity denial, sensitive/export/grant/destructive denial, expiry, stale data, claimed-founder denial and rollback when audit persistence fails. PHP is unavailable locally, so hosted CI remains required before this evidence can advance.
- Recorded the database architecture, recovery, MFA, engine/version and production-access evidence gaps in [the assurance record](docs/verification/DATABASE-ASSURANCE-2026-11-28.md). No account, privilege, live migration, production row, import, deployment or hosting setting changed.

## Founder and startup news refresh — 2026-11-28

- Continued PR #305 on the latest main, retaining the Symfony security update and existing editorial changes; added two XEBO.ai bilingual founder profiles and Saudi Mawj / UAE XEBO.ai funding briefs. [Editorial evidence and source-inspected feature map](docs/research/CONTENT-REFRESH-2026-11-28.md). Candidate only; fresh hosted CI and independent review required, no production import or deployment.

## Founder and ecosystem news refresh — 2026-11-27

- Added three bilingual Inovat founder scorecards and two GCC ecosystem briefs, mirrors, importer registration, logo audit and regression assertions. [Editorial evidence](docs/research/CONTENT-REFRESH-2026-11-27.md). Prior CI failed Composer audit; fresh validation required.

## Symfony 7.4.24 security release — 2026-11-27

- Current `main` CI failed the unsuppressed Composer audit on PHP 8.3, 8.4 and 8.5 after five Symfony advisories were published on 25 November. Frontend, production guardrails and the standalone pnpm/Hostinger build remained green.
- Updated only the backend lock entries for `symfony/http-foundation`, `symfony/http-kernel`, `symfony/mailer` and `symfony/routing` to the coordinated 7.4.24 security release. HTTP Kernel's lock metadata now carries its upstream `^7.4.24|^8.1.12` HTTP Foundation floor.
- The four signed upstream tags, commit references and component manifests were checked against Symfony's release. This environment has no PHP or Composer binary, so install, `composer validate --strict`, unsuppressed audit and the Laravel suite remain required hosted CI gates.
- No application code, API/schema, migration, frontend dependency, Hostinger baseline, founder/editorial record or production data changed. A source merge does not activate the backend patch; deployment and serving-revision verification remain separate.

## EOA WebKit release-gate recovery — 2026-11-26

- Replaced the EOA browser check's retry on a stalled WebKit document with a fresh page in the same fixture-backed context. The replacement page repeats locale, font, directory, image, layout, overflow and accessibility assertions; no product assertion is removed.
- Added a 90-second labelled viewport watchdog and switched fixture navigation to `DOMContentLoaded`, while retaining explicit waits for every datum and image used by the checks. A deterministic Arabic 1440px WebKit fixture exercises the fresh-page recovery in required CI.
- Scoped the leadership-card assertion to the visible responsive tree. The first PR run exposed that Next.js can briefly retain a hidden outgoing tree at Chromium 768px; the gate still requires exactly three rendered cards with the same names, links, dimensions and touch targets.
- `node --check`, the 99-page one-worker local frontend build and content integrity checks pass. Browser binaries could not be downloaded locally because the Playwright CDN returned HTTP 403, so the complete Chromium/Firefox/WebKit result remains a required PR CI gate.
- This change does not alter API behavior, founder/editorial records, hosting configuration, production data or either serving revision. Production smoke remains 18/19: the canonical OpenAPI route is still HTTP 404.

## Founder and startup news refresh — 2026-11-26

- Added five bilingual founder profiles for 009 and Sooner, two funding briefs, catalog mirrors, importer registration, logo audit and regression assertions. See [editorial evidence](docs/research/CONTENT-REFRESH-2026-11-26.md). Production import and deployment not performed; CI pending.

## EO Riyadh WOW final hours — 2026-11-25

- Preserved the approved 3 PM after-Asr start, with no separate pre-event prayer slot, and corrected the event end to 11 PM Riyadh time across the agenda, hero, calendar exports, promotional listing and registration closure. Guarded migration updates the former midnight database value only. Luma and production release still require verification.

## EO Riyadh WOW event — after-Asr start — 2026-11-25

- Reception and golf now begin at 3 PM Riyadh time; removed the earlier 2 PM reception slot and separate 2:45 PM Asr prayer entry. Formal opening, remaining prayer breaks, dinner and midnight end are unchanged.
- Synchronized the hero hours, Google Calendar link, downloadable ICS and canonical event start via a guarded migration. Existing registrations and approval states are preserved. Luma is an independent provider and its published schedule must be checked separately. CI, migration and live deployment remain to be verified.

## EO Riyadh WOW agenda — remove winners announcement

- Removed the 4:30 PM winners announcement in both languages and its unused style. All remaining schedule items, highlights and registration flows are unchanged.

## EO Riyadh WOW golf wording — 2026-11-25

- Updated the Arabic golf agenda label as requested, retaining the first-come-first-served note, green styling and existing time. Retained the requested English formal-opening wording. No registration or hosting changes.

## EO Riyadh WOW learning event — 2026-11-25

- Renamed the 7 PM session to Learning event with special guests in English and Arabic. Retained its bold purple styling and the requested rose dinner highlight. The 5:30 PM formal opening now introduces EO and includes a panel discussion, in both languages. Event timing and registration remain unchanged.

## EO Riyadh WOW agenda update — 2026-11-25

- Updated the bilingual event schedule: reception at 2 PM, Asr at 2:45 PM, golf tournament 3–5 PM (first come, first served), winners at 4:30 PM, formal opening at 5:30 PM and main session with special guests at 7 PM. Existing Maghrib, Isha, dinner and open networking times remain unchanged.
- Added distinct high-contrast colors for prayer breaks and golf, and prominent bold styles for winners and formal sessions. The responsive ordered list preserves the existing event, RSVP and hosting behavior. Times follow the organizer's requested agenda; independent prayer-time verification and live release checks remain pending. See [event QA](docs/WOW-EVENT-ARTWORK.md).

## EO Riyadh WOW direct RSVP handoff — 2026-11-25

- New event-specific signup saves the account and participant in one transaction, then returns the official Luma RSVP link without waiting for OTP or ticket emails. Existing accounts retain authenticated registration.
- OTP and ticket messages use separate queued jobs, with retries and delivery guards. Membership remains subject to verified email and administrator approval; regular signup is unchanged. No ticket approval is inferred from Wosool registration.
- Production requires a running queue worker, shared cache and real SMTP delivery. Tests cover mail outage, privilege injection, duplicate registration and queued delivery; CI and production verification remain separate. See [registration QA](docs/REGISTRATION-QA.md).

## Founder and news editorial refresh — 2026-11-25

- Added four invoiceQ and two Cynoia bilingual external founder profiles, plus three dated briefs covering Saudi OORI–Oumla, invoiceQ Series A and Cynoia's expanded workplace AI. Candidate totals: 435 founders, 233 companies, 156 news stories.
- Synchronized source mirrors, importer/coverage registration, logo audit and test assertions. No accounts, invitations, existing editorial changes, API schema, hosting configuration or version changes. See [internal source evidence](docs/research/CONTENT-REFRESH-2026-11-25.md). CI and production imports/deployment are separate.

## Public fallback and accessibility polish — 2026-11-25

- Replaced raw event and program API failures with concise bilingual visitor copy and preserved distinct not-found states.
- Increased leadership step-number contrast and extended the public browser gate to reject common network-error leakage.

## Database-backed founder discovery and public copy — 2026-11-24

- The homepage, founder directory, profiles and news links now use published Laravel records. Visiting again rotates the homepage sample; a database outage never restores an offline founder. Added a reversible lookup index and shared visibility rules. [Architecture and release order](docs/PUBLIC-FOUNDER-DIRECTORY.md).
- Shortened bilingual public copy, including accelerator and directory guidance, without removing eligibility rules, financial evidence, image credits or sources. Fixed the WOW event’s date/venue semantics and accessible shortcut names.
- Added moderation, rollover, company-match and browser regression coverage; aligned isolated mail/calendar fixtures with the existing release. OpenAPI document 1.9.0. No hosted release, production migration, founder import or account changes are asserted by this entry.
- Browser checks target the visible hydrated homepage and use immediate scrolling for the animated Accelerator directory, preventing hidden locale trees and WebKit frame stability from producing false CI failures.

## EO Riyadh WOW public experience refinement — 2026-11-24

- Streamlined Arabic and English event copy, compact hero and venue card, accessible horizontal submenu, agenda, registration and weather cards, preserving required approval, consent and historical climate information.
- Removed duplicate registration card and nested main landmark; retained the existing hero artwork, avatars, partners, QR and ticket workflow. See [event artwork and QA](docs/WOW-EVENT-ARTWORK.md). No API, dependency or hosting configuration changes. CI and live release verification pending.

## EO Riyadh WOW event artwork — 2026-11-24

- Added the user-supplied golf sunset hero and the generated full-body dress-code guide as locally served JPEG assets. The hero uses an accessible decorative image, contrast overlays and the existing official EO Riyadh logo component.
- Six compact dress-code avatars use bounded crop regions from the shared artwork and separate accessible bilingual captions. Golf attire includes full-length trousers for both men and women.
- Existing authentication, Luma handoff, RSVP, calendar and weather logic is unchanged. No dependency, database, hosting or lockfile changes.
- Verification: asset and source checks are performed before release; CI and production deployment are separately tracked. See [event artwork documentation](docs/WOW-EVENT-ARTWORK.md).

## Syarah founder roles and Arabic identity re-verified — 2026-11-24

- Re-verified Salah Sharef and Fayez Alanazi against Syarah's active official site and RAED Ventures' current English and Arabic portfolio pages. Salah remains co-founder and CEO; Fayez remains co-founder.
- Corrected Salah's Arabic name from `صلاح شرف` to the investor-published `صلاح الشارف`, refreshed his short bilingual biography, and added RAED's Arabic evidence page to both mirrored records.
- Retained Syarah's September 2024 report of more than 12,000 cars sold annually as operating-volume evidence, explicitly not revenue, ARR or GMV. Funding was not substituted for earned income, and no startup-directory eligibility changed.
- Advanced only these two review dates. Mirrored catalogs remain 429 founders / 231 companies / 153 briefs with zero integrity problems; the due queue falls from 139 to 137. Existing LinkedIn links were not marked freshly verified because direct requests returned an access-restriction response.
- Added focused mirrored-data regression coverage. No account, membership, moderation state, production import, hosting setting or deployment changed. See [the evidence record](docs/research/FOUNDER-REVIEW-SYARAH-2026-11-24.md).

## Sign-up and email-change codes use the shared bilingual email; Arabic code box fixed — 2026-11-24

- **Found (email):** the six-digit verification code sent at sign-up and after an email change was the only transactional email with its own hand-built HTML and text templates, outside the shared layout in `mail/bilingual.blade.php`. Its 10-minute lifetime was written separately in the email copy and in `RegistrationOtp`. **Changed:** `RegistrationOtpMail` now extends `WosoolMail` and renders through `BilingualEmail` (Arabic right-to-left first, English second, shared header and footer, `info@wosool.org` reply-to). Subjects, tags (`registration-otp` / `email-change-otp`), the class name and its public `code` / `emailChange` properties are unchanged. The code box is labelled "رمز التحقق / Verification code"; `BilingualEmail::data()` takes an optional `codeLabel`, so founder activation emails keep "رمز التفعيل / Activation code". The stored expiry and both language blocks now read `RegistrationOtpMail::EXPIRES_MINUTES`. The two bespoke templates are removed.
- **Found (every email with a code or notes):** in the Arabic block the theme rule `.lang-ar p` (16px Cairo) outranked `.code`, `.note`, `.fallback` and `.code-label`, so the Arabic activation code rendered at body-text size in a proportional font while the English one was 26px monospace, and Arabic small print was larger than the English. **Fixed** in `themes/wosool.css` with Arabic-specific rules; checked rendered at 390px and 1366px with no horizontal overflow.
- **Tests:** the code email uses the shared view, both language blocks, the verification label (not "Activation code"), the 10-minute wording in both languages, subject, tag and reply-to; both inlined code boxes end at 26px monospace (fails on the old theme); other codes keep the activation label; the stored code expires at `EXPIRES_MINUTES`; the email-change version contains neither "registration" nor "التسجيل".
- **Not changed:** no API, data, founder or news record, deployment or hosting setting. Production monitoring still fails only on `https://wosool.org/api/openapi.json` (404); the other 18 checks pass. The route is on `main`, so production needs a Hostinger rebuild from `main` by the owner.

## Jahez issuer evidence replaces a secondary revenue summary — 2026-11-23

- Re-verified Ghassab Bin Mandeel as Jahez co-founder, CEO and executive board member through Jahez governance/investor-relations pages and Impact46's founder attribution.
- Replaced the secondary revenue summary with Jahez's direct FY2025 consolidated financial statements: revenue SAR 2,323.6M and net profit attributable to parent shareholders SAR 73.0M. The fiscal period and statement type are explicit; no audit claim, forecast, funding, GMV or customer-count substitution was added.
- Kept Rasan's Moayad Alfallaj unchanged and due after the official homepage, governance page, IPO page and financial-statement PDF each returned HTTP 500 during direct verification.
- Advanced only the Jahez profile review date. Mirrored catalogs remain 426 founders / 229 companies / 152 briefs; the due queue falls from 136 to 135. No account, moderation state, startup-directory eligibility, production import or hosting change. See [the evidence record](docs/research/FOUNDER-REVIEW-LISTED-COMPANIES-2026-11-23.md).
- Added a regression for the current governance role, exact issuer sources, mirrored financial-statement evidence and unclaimed status.

## Rewaa founder roles and source provenance refreshed — 2026-11-23

- Re-verified two overdue Saudi profiles against Rewaa's active official site plus current Sadu Capital and Graphene Ventures portfolio pages. Mohammed Alqasir remains co-founder and CEO; Abdullah Aljadhai is corrected from the less precise “Co-founder” to “Co-founder & COO” in Arabic and English.
- Rewrote both short biographies from the verified roles and product scope, added current investor provenance, and attached Mohammed Alqasir's existing LinkedIn link to its source list. Rewaa's company-reported 23,000-plus merchant count remains explicitly activity evidence—not revenue, ARR, GMV or audited financial information.
- Advanced only these two source-review dates to 23 November 2026. Mirrored frontend/Laravel catalogs remain at 426 founders / 229 companies / 152 briefs with zero integrity problems; the due queue falls from 138 to 136. No account, membership, moderation state, startup-revenue eligibility, database import, deployment or hosting setting changed.
- Added a focused regression for exact current roles, mirrored evidence, first-party activity attribution and unclaimed status. See [the review evidence](docs/research/FOUNDER-REVIEW-2026-11-23.md).
- **CI reliability:** the first required run passed the install, guardrail and PHP 8.3–8.5 jobs, then WebKit failed to render the fixture-backed EOA partners directory only at Arabic 2560px after every Chromium/Firefox viewport and the preceding WebKit viewports passed. The browser check now retries that document once with a bounded 30-second wait; all image, row, overflow and link assertions remain unchanged.
- **Checks:** focused founder-source tests 19/19, complete frontend tests 455/455, content tests 12/12, content integrity, lint and TypeScript all pass. The Laravel runtime is unavailable in this workspace; required PHP 8.3–8.5 CI remains the merge gate.

## Contract tests follow the catalog size; email-change code no longer says "registration" — 2026-11-23

- **Found (CI on `main`, run for #269):** all three backend jobs (PHP 8.3.36, 8.4.27, 8.5.12) failed in `PublicFounderContractTest`: "Failed asserting that 424 is identical to 422". #269 added two verified founders and updated the count in `FounderActivationTest` but not in the founder contract test, which also hard-coded the last page size. #271 (merged at 02:00 UTC while this run was in progress) set the counts to 426 and turned `main` green again (CI run for #271), but this is the third time in a week an editorial PR has broken or had to edit the same totals in several tests (see 21 November). **Fixed so it does not recur:** the founder and company contract tests now take the total from the import, page through every result in both locales, check `meta.total` and the last page against it, and check that every imported founder/company is listed exactly once. The catalog size itself stays pinned in one place each (`FounderActivationTest` and `content-review.test.mjs`). The company test now also starts the second locale in a new rate-limit window, as the founder test does, and both stop with a clear message if the catalog outgrows 29 pages.
- **Found (verification email):** when a member changes their email address in settings, the code sent to the new address said "Enter this code to continue your Wosool registration" and "If you did not register, you can ignore this email" (Arabic: "لإكمال التسجيل" / "إذا لم تطلب التسجيل"), which is wrong for an existing member. **Changed:** `RegistrationOtpMail` takes an `emailChange` flag; `RegistrationOtp` sets it when the unverified account already has a founder profile or a submitted application (both require a verified email first, so this only happens after an address change). That email now has the subject "أكّد بريدك الجديد في وصول | Confirm your new Wosool email", explains that the address on the account changed, and says to ignore it if the reader did not ask to use this address. HTML and plain-text versions, Arabic and English. Wording for new registrations is unchanged.
- **Tests:** a render test for the email-change version (HTML, text and subject; no "registration" wording); `MemberSettingsTest` checks the first code is a registration code and the code after an address change is an email-change code; `MembershipRegistrationTest` checks new sign-ups get the registration wording. Rendered the email-change version at 390px and 1366px: no horizontal overflow.
- **Checks:** this sandbox has PHP 8.3.6 (below the project floor), so backend dependencies were installed with the runtime gate bypassed locally for testing only; CI keeps the gate. `npm run verify` on `main` before #271 failed only on the founder contract test above; with the fix it passes (production-ops, hosting and content checks, lint, type-check, 452 frontend tests, 394 Laravel tests with 3,667 assertions; after rebasing on #271: 454 frontend tests, 395 Laravel tests with 3,680 assertions, content check 426 founders / 229 companies / 152 stories with 0 integrity problems, entrepreneur validation, both builds). Full QA crawl as visitor and admin: 418 page visits, 0 problems. This sandbox cannot reach wosool.org.
- **Needs the owner:** production monitoring has failed every hour since 20 November only on `https://wosool.org/api/openapi.json` (404); the other 18 checks pass. The route is on `main`, so production is running an older frontend build and needs a Hostinger rebuild from `main`. After this merges, editorial PRs only need to update the totals in `FounderActivationTest` and `content-review.test.mjs`.
- **Not changed:** no API response, data, founder or news record, migration, deployment or hosting setting.

## Admin users page: says why a member cannot be approved yet, reloads changed matches — 2026-11-22

- **Health check (no failures found on `main`):** `npm run verify` passes (production-ops, hosting and content checks with 422 founders / 227 companies / 149 stories and 0 integrity problems, lint, type-check, 446 frontend tests, 394 Laravel tests with 3,658 assertions, entrepreneur validation, both builds). Full QA crawl as visitor and admin: 418 page visits, 0 problems. CI on `main` is green (run 764).
- **Found (`/admin/users`, member identity review):** the "Approve profile & verify" button was disabled for any of four reasons (account email not confirmed, registration details missing, no matching profile or "new profile" chosen, confirmation not ticked) and only the missing-details case was explained, so an administrator saw a greyed-out button with no reason. A refusal in the dialog was also written to the page behind it and a failed list load appeared inside the dialog; reopening the review cleared the message. When the matching profiles changed after the dialog opened, the API answered 409 "Refresh the review" but the dialog had no way to refresh. The member name was a second `h2` under the dialog title.
- **Changed:** copy, rules and helpers are in the new `src/lib/admin-users.ts`, mirroring `Admin\UserController@verify` and `FounderIdentityService`. The dialog lists what is still needed under "Before approving" (linked to the button with `aria-describedby`), in the page language; the button is enabled exactly when the list is empty. Dialog errors stay in the dialog; a 409 while choosing among matches reloads the candidates and says why. The request sends only a candidate that is still listed and never asks to create a new profile for an account that already has one. Matching signals and the invitation messages use the shared copy.
- **Tests:** `admin-users` (6, frontend): copy parity, signals checked against the identity service, refusals checked against the controller and service, every blocker combination, the request body, the reload rule, and page checks (the previous page fails them). Browser check of `/admin/users?user=8` against the local API in Arabic and English at 390px and 1366px: the reasons are listed, the confirmation item disappears when ticked, no horizontal overflow and no page errors.
- **Not changed:** no API, data, founder or news record, deployment or hosting setting. Production monitoring still fails only on `https://wosool.org/api/openapi.json` (404), which needs a Hostinger rebuild from `main` by the owner.

## Main CI green again; program sessions saved at the time typed, program management page in both languages — 2026-11-21

- **Found (CI on `main`, run 761):** the frontend job failed in `content:test`. PR #264 and PR #267 each raised the catalog totals, and after both merged the CLI test still expected `421 founders, 226 companies, 147 stories` while the catalogs (and the other test in the same file) were at 422 / 227 / 149. **Fixed:** the CLI test now compares the command's output with the in-process report, so the totals are pinned once and the next content batch changes one line, not two.
- **Found (`/admin/programs/[id]`, Sessions):** the start time from the `datetime-local` field was sent without a zone. The API parses it with the application zone (UTC), so a session typed as 10:00 was stored as 10:00 UTC and listed as 13:00 Riyadh time. The cohort form kept a start date in its state but had no field for it. Statuses, session types and cohort statuses were shown as raw codes (`pending_review`, `office_hour`); fields used placeholders as labels; nothing was checked before sending; failures showed raw English API text in the Arabic admin; the five application buttons did not say which applicant they act on and stayed active while a change was saving; a failed load looked like an empty list.
- **Page:** copy, lists, rules and helpers are in the new `src/lib/admin-program-manage.ts`, mirroring `Admin\ProgramManagementController` (cohort name ≤255, code ≤80, capacity a whole number ≥1, listed status, valid date; session title ≤255, listed type, required valid start, duration a whole number ≥15). The typed session time is labelled and sent as Riyadh time (`+03:00`); the list shows it in Riyadh time. Cohorts get a start-date field and show capacity, start date and application count. Every field has a visible label with required/optional marker and hint; problems appear under their field in the page language and focus moves to the first one; API 422 errors land on their field; the 409 refusal for accelerator/EOA programs gets its own message. Localized status badges, Riyadh-time submission dates, named action groups, disabled controls while saving, loading/"Try again"/empty states, stale responses ignored, card headings below the page heading. No API change.
- **Tests:** `admin-program-manage` (6, frontend): copy parity, labels for every code, lists and limits checked against the controller, the Riyadh offset round trip, validation, payloads, refusal mapping, and page checks (the previous page fails them). Laravel: `test_session_start_sent_as_riyadh_time_is_stored_and_returned_as_the_same_instant` pins the instant the page relies on, plus the capacity and duration refusals.
- **Production monitoring (not fixed here, needs the owner):** the hourly production check has failed since 20 November only on the OpenAPI probe (`https://wosool.org/api/openapi.json` returns 404); the other 18 checks pass, and frontend/API revisions are still unreported. The route is on `main`, so production is running an older frontend build. A Hostinger rebuild from `main` is needed; this loop does not deploy.

## Admin matches page: founder picker loads again, both languages, problems explained under each field — 2026-11-20

- **Found (`/admin/matches`):** the "Suggest a match" dialog lists founders through `GET /api/v1/admin/founders?status=active&activation=active`, which returned 500 locally and in CI-like strict mode whenever a listed founder had a scorecard: `ScorecardResource` reads the scorecard's founder (`founder_uid`) and `Admin\FounderController@index` did not load it, so Eloquent refused the lazy load. The picker showed only "Select founder", so no match could be suggested. Production runs Eloquent non-strict, so there the list loaded with one extra query per founder. The full QA crawl did not catch it because `/admin/founders` without a filter lists newest directory profiles, which have no scorecard.
- **Fixed (API):** the admin founder list loads scorecards with `chaperone('founderProfile')`, so each scorecard gets its founder from the parent row (no extra queries, no lazy load). New `AdminMatchWorkflowTest` case lists two active founders with scorecards through the picker's query and checks each `scorecard.founder_uid`; it fails before the change with the lazy-loading error.
- **Found (page):** errors were raw API text (English in the Arabic admin, e.g. "Both founders must activate…" or "An active match already exists…") or fixed English fallbacks ("Unable to load founders"); the save button was silently disabled until both founders were chosen and the reason reached 10 characters, with no message saying why; the second list still offered the founder already chosen in the first; the 10–2000-character rule had no hint or counter; match cards used a second `h2`; dates followed the device time zone; a failed load showed raw text with an unstyled retry.
- **Page:** copy, rules and helpers are in the new `src/lib/admin-matches.ts`, mirroring `Admin\MatchController@store` (two different active founders, reason 10–2000 characters counted as the API counts them, after trimming). Every field is labelled and marked required, with a hint; the reason has a live character count. Problems are shown under their field in the page language and focus moves to the first one; nothing is sent until the form is valid. The 409 duplicate and the 422 "not activated yet" refusals get their own messages; field errors from the API land on their field; raw API text is never shown. Each list leaves out the founder chosen in the other; the picker says when it is searching, failed or found nobody. A successful save shows a confirmation. Status badges, Riyadh-time dates in the page language, `h3` card headings, `dir="auto"` reasons, and styled loading/error/empty states. Search now matches every word.
- **Tests:** `admin-matches` (6, frontend; 437 frontend tests in all): copy parity, rules and statuses checked against the admin and member controllers, validation, payload trimming, API refusal mapping, filtering and dates, and page checks (the previous page fails them). Laravel: the new picker regression above (393 tests, 3,648 assertions). `npm run verify` passes again after the change.
- **Checks:** this sandbox has PHP 8.3.6 (below the project floor), so backend dependencies were installed with the runtime gate bypassed locally for testing only; CI keeps the gate. `npm run verify` on `main`: production-ops, hosting and content checks (416 founders / 224 companies / 145 stories, 0 integrity problems, 126 founder reviews due), lint, type-check, 431 frontend tests, 392 Laravel tests (3,644 assertions), entrepreneur validation and the production build pass. Full QA crawl on `main` as visitor and admin: 418 page visits, 0 problems. After the change: browser check of `/admin/matches` against the local API in a New York-time browser, Arabic and English at 390px and 1366px: correct direction, no horizontal overflow, no serious/critical axe findings with the dialog open and errors shown, an empty submit shows three field messages with focus on the first founder and sends nothing, the second list excludes the first founder, a padded nine-character reason is caught, a valid save returns 201 and shows the new card, and the same pair again shows the Arabic duplicate message; `/admin/matches` and `/admin/founders` QA re-check as admin: 0 problems. This sandbox cannot reach wosool.org (the proxy refuses the connection); production health monitoring (run 485) is green. No data, migration, deployment or hosting change.

## Production monitoring now requires the public OpenAPI contract — 2026-11-20

- **Observed:** the existing production monitor passed all 18 read-only/empty-payload checks on 20 November 2026, including registration OTP routes, current consent validation, newsletter validation and exact founder filtering through both origins. However, `https://wosool.org/api/openapi.json` still returned HTTP 404 and the frontend/API health responses still did not report a Git revision, so the green result overstated public API release readiness.
- **Changed:** production smoke monitoring now includes a nineteenth read-only probe for the canonical frontend OpenAPI download. It requires JSON, OpenAPI 3.1.0, contract version 1.8.0 and all nine documented GET operation IDs. HTML/404 responses, stale versions and missing operations fail with bounded diagnostics that never print response bodies.
- **Tests:** production-operations coverage now exercises the valid contract, a stale version, missing operations and the observed 404 boundary. No API write, founder/news record, review date, membership, moderation state, database, hosting configuration or deployment changed.

## Admin partners page: says whether a partner is really listed, checks the publishing rules before saving — 2026-11-19

- **Found (`/admin/partners`):** each card said "Ready for display" when the partner was shown and its three checks were ticked, but the public partners API (`Api\PartnerController::index`) also requires the relationship to be "Confirmed" and a logo to be set, so a prospective or logo-less partner was labelled ready while the public page left it out. The organization type could not be chosen (every new partner was saved as "ecosystem"); the English name was the only required field, so a record stored with just a base name could not be saved without inventing one; the API's publishing gate for a confirmed, shown partner (all checks, logo, logo source, website and approval basis) and its logo pattern were not checked before sending, and a rejection came back as one sentence at the top of the page; the whole API record (including the localized `name`) was posted back; opening the editor from a card lower down left focus and the view on that card; there was no loading, retry or empty state; cards showed neither type nor relationship status and the display order as a bare number.
- **Fixed:** copy, rules and helpers are in the new `src/lib/admin-partners.ts`, mirroring `Api\Admin\PartnerController::validated` (name in either language, 255/100/2048/2000-character limits, http(s) website, https logo source, the API's logo pattern with a hint, whole-number order 0–100000, known status and type, and the publishing gate field by field). Each card shows type, relationship status, "Listed / Not listed on the partners page" and what is missing, using the same conditions as the public query. Every field has a label with required/optional markers and hints; problems appear under their field in the page language and focus moves to the first one; API 422 errors land on their field. Only editable fields are sent, so the localized name is never written into a language column. Opening the editor moves focus to its heading; saving disables the form; loading, "Try again" and empty states are shown. No backend change.
- **Tests:** `admin-partners` (8, frontend): copy parity in both languages, page checks (the old page fails them), rules, statuses, logo pattern and publishing gate checked against the admin controller, the visibility rule checked against the public query, validation, payload and 422 mapping.
- **CI (found on this PR):** two frontend runs were cancelled at the job ceiling while the EOA responsive check was on WebKit, Arabic, 1440px and the partners page; every preceding application and browser step passed. The first correction bounded unresolved font/image promises but the rerun still stalled during full-page preview capture. All Chromium, Firefox and WebKit assertions and viewport coverage remain; preview artifacts are captured once in Chromium with animations disabled and a 15-second timeout. Navigation/actions now have explicit budgets, each path is logged, the script has an independent 18-minute watchdog and the step retains a 20-minute ceiling, so a future problem fails at the responsible check instead of cancelling the release job.
- **CI (third run):** with every wait bounded, the next run failed fast and named the stall: on WebKit at 1440px with motion enabled, the trusted click on the partners rail's "view all" button stayed in "performing click action" until the 15-second timeout. The check now calls the button's click handler after the existing visibility, size and in-viewport assertions, and waits for `aria-expanded="true"` before asserting the expanded rows.
- **CI (fourth run):** the next WebKit failure was at 1440px on the partners page again, this time in the very first wait (`html[lang]`), 15 seconds after navigation completed. Playwright's `waitForFunction` polls on `requestAnimationFrame` by default, which never runs while WebKit produces no frames, the same condition that kept the click and full-page screenshot pending. Every wait in the check now polls every 100 ms instead. Assertions and coverage are unchanged; the 16 Chromium viewports pass locally.
- **CI (fifth run):** interval polling allowed every WebKit Arabic width through 1024px to pass, then activating the JavaScript motion loop at 1440px stopped WebKit frames until the independent 18-minute watchdog ended the process. The EOA layout suite now leaves only this redundant WebKit/1440 motion activation in reduced-motion mode: WebKit still tests the toggle at 390px and the complete 1440px layout, Chromium and Firefox still test the toggle at 390px and 1440px, and the separate continuous-motion browser check is unchanged.
- **Checks:** this sandbox has PHP 8.3.6 (below the project floor), so backend dependencies were installed with the runtime gate bypassed locally for testing only; CI keeps the gate. `npm run verify` on `main`: production-ops, hosting and content checks, lint, type-check, 421 frontend tests, 392 Laravel tests (3,638 assertions), entrepreneur validation and the production build pass. Full QA crawl on `main` as visitor and admin: 418 page visits, 0 problems. After the change: `npm run verify` passes again (429 frontend tests); browser check of `/admin/partners` against the local API in Arabic and English at 390px and 1366px: correct direction, no horizontal overflow (also with errors shown), no unlabelled controls and no serious/critical axe findings with the editor open, focus on the editor heading, a confirmed and shown partner with a `.jpg` logo path and no checks is stopped with six field messages and no request sent, and a valid save returns 200 with only the editable fields; `/admin/partners` QA re-check 0 problems. CI on `main` (run 738) and production health (run 461) are green; this sandbox cannot reach wosool.org (the proxy refuses the connection). No data, deployment or hosting change.

## Backend build audit restored without suppressing the advisory — 2026-11-18

- Required backend CI was blocked on PHP 8.3–8.5 after `GHSA-fc5q-39xc-vjpf` began flagging every published `picomatch` version through 4.0.7. The affected packages are development/build tooling; no public request is passed to their glob parsers.
- Added a repository-contained MIT-licensed package based on upstream 4.0.7 plus the focused repeated-extglob guard proposed in `micromatch/picomatch#238`. All backend build consumers now resolve that package, including the older range requested by `vite-plugin-full-reload`; the local `4.0.8-wosool.1` identifier is not presented as an upstream release.
- Added a dependency-path and adversarial-input regression test to every backend CI matrix job. `npm audit --audit-level=high` remains enabled without an exception. Local `npm ci`, the security regression, npm audit (zero vulnerabilities) and the Vite production build pass.
- No application runtime code, Laravel/Composer dependency, frontend dependency, content record, review date, moderation state, production database, hosting setting or deployment changed. [Provenance, verification and removal trigger](docs/security/PICOMATCH-2026-11-18.md).

## Next.js 16.4.6 security patch; admin ecosystem review editor that keeps new source lines and checks values before saving — 2026-11-18

- **Found (build):** `npm run build:local` on `main` stopped after the route table with Next's `SecurityFatalError` ("Your version of Next.js is affected by a known security vulnerability"). `npm audit --omit=dev` reports two moderate advisories for the locked `next` 16.4.2: GHSA-mfr8-8qww-v76h (information disclosure across root params when a `'use cache'` function is called through `unstable_cache()`, 16.3.0–16.4.4) and GHSA-vc7v-qv4w-wrv8 (cache leak across root param values in nested `'use cache'` functions, 16.2.0–16.4.4). CI's `--audit-level=high` gate does not fail on moderate findings.
- **Fixed:** `next` 16.4.2 → 16.4.6 (patch release published 9 November 2026) in `frontend/package.json`, the npm lock and both pnpm locks (pnpm 11.24.0). Only `next` and its `@next/env` / `@next/swc-*` packages changed. `npm audit --omit=dev` now reports 0 vulnerabilities. The Hostinger baseline is unchanged: `node-linker=hoisted`, `outputFileTracingIncludes` for `@swc/helpers`/`react`/`react-dom`, `@swc/helpers` 0.5.23, webpack build wrapper and one-worker limits. `DEPLOYMENT.md` and `docs/DEPENDENCY_AUDIT.md` now name 16.4.6. **Rollback:** the previous lockfiles are on `main` at `5bb1931`; reverting this commit restores 16.4.2. Production needs a Hostinger rebuild to pick this up.
- **Found (`/admin/opportunities`):** the source list removed empty lines on every keystroke, so pressing Enter at the end of the last link did nothing and a new source could only be pasted. Nothing was checked before sending: an `http://` link, a future verification date or an empty reason went to the API, and its 422 came back as one English sentence. The editor opened at the top of the page without moving focus, so after "Review sources" on a card lower down, keyboard and screen-reader users stayed on the list. There was no loading, error or empty state (a failed load showed nothing), and an untouched deadline was resent as its full stored date-time.
- **Page:** copy and rules now live in `src/lib/admin-ecosystem.ts` and mirror `Gateway\EcosystemController::adminUpdate` (required names and descriptions with 255/4000-character limits, https website and optional https application link, 1–15 https sources, a valid deadline, a verification date no later than today in UTC, a reason up to 2000 characters). Sources are kept as typed and trimmed only when sent. Every field has a label tied to it, marked required or optional, with hints; problems appear under their field in the page language and focus moves to the first one; API 422 errors (including `source_urls.N`) land on their field. Opening a record moves focus to the editor heading; the form is disabled while saving; loading, "Try again" and empty states are shown; card buttons name the record; Arabic and English text fields use their own writing direction. The deadline is sent only when changed or cleared. No backend change.
- **Tests:** `admin-ecosystem` (9, frontend): copy parity in both languages, rules and lists checked against the controller, validation and messages, source lines, payload trimming and the untouched deadline, 422 mapping, and page checks (the old filter-on-keystroke is gone).
- **Checks:** this sandbox has PHP 8.3.6 (below the project floor), so backend dependencies were installed with the runtime gate bypassed locally for testing only; CI keeps the gate. `npm run verify` on `main`: production-ops, hosting and content checks (411 founders / 222 companies / 142 stories, 0 integrity problems, 126 founder reviews due), lint, type-check, 412 frontend tests, 392 Laravel tests (3,638 assertions) and entrepreneur validation pass. With 16.4.6: `pnpm install --frozen-lockfile` passes for the workspace and a clean frontend-only copy; that copy passes `test:hosting`, `pnpm run build` with the production values (`Next.js 16.4.6 (webpack)`, 1 worker for page data and static pages) and `smoke:hosting` (`/health`, `/` and `/eoa`, 58 script/stylesheet references). Full QA crawl as visitor and admin: 418 page visits, 0 problems. After the page change: 421 frontend tests, lint and type-check pass; `/admin/opportunities` QA re-check 0 problems; browser check in Arabic and English at 390px and 1366px with the editor open: correct direction, no horizontal overflow, no serious/critical axe findings, focus on the editor heading, Enter in the sources box keeps the new line, an `http://` source and a missing reason are caught with no request sent, and a valid save through the local API returns 200. This sandbox cannot reach wosool.org; production health monitoring (run 437) is green. No data, deployment or hosting change.

## Verified GCC and MENA founder profiles and source-dated news — 2026-11-17

- Added three bilingual, source-linked and unclaimed founder profiles: Paul Farhi of Vision Makers in the UAE, plus Ibrahim Anwar and Mohammed Darwish of Sabika in Egypt. Current executive titles are not inferred where the latest source names a different CEO.
- Added two original bilingual briefs using the sources' 16 November 2026 publication date. Vision Makers' US$4m is cumulative financing across pre-seed and seed rounds, with the latest individual round amount undisclosed; Sabika did not disclose the values, investors, stages or exact number of its new rounds. Company-reported registrations, marketplace transactions and users are explicitly not earned or audited revenue.
- Mirrored frontend/backend catalogs, importer registration, content guards and page-count contracts now cover **411 founders / 222 company groups / 142 stories** with zero integrity problems. Both new company identities retain accessible name fallbacks because verified artwork reuse rights were not established. No member account, invitation, moderation state, database import, deployment or hosting setting changed.

## Admin events page: both languages, labelled fields, times in the event's zone; admin companies list no longer fails — 2026-11-17

- **Found (QA crawl):** `GET /api/v1/admin/companies` returned 500 locally and in CI-like strict mode for any company with a linked founder account. Since 15 November `FounderResource` reports `admin_verification.email_verified` to admins, but the admin company endpoints loaded founder users with only `id,name[,email]`, so `email_verified_at` was never read. Production runs Eloquent non-strict, so there the list loaded but reported every linked founder as unverified.
- **Fixed:** `Admin\CompanyController` loads founder users with one column list that includes `email` and `email_verified_at` for the list, create and update responses. New `AdminEndpointsTest` case covers a verified and an unverified linked founder in both the list and the update response.
- **Found (`/admin/events`):** the page was Arabic-only, used placeholders as its only labels (the three date-time inputs had no label at all), showed list times in the administrator's device time zone while the editor used the event's zone, sent a request on every keystroke in the search box, passed raw `JSON.parse` and API errors to toasts, showed the raw `virtual`/`in-person` code, used physical left/right spacing, and opened events stored with the early short type codes (`wosool`, `partner`) on a value the API rejects, so saving them failed.
- **Page:** follows the admin's language with copy in `src/lib/admin-events.ts`; every field has a visible label, grouped into sections, with required markers and hints; validates against `Admin\EventController` before sending (required fields, end not before start, registration deadline not after start, time zone, links, attendee counts, short-description length, JSON settings), moves focus to the first problem and maps 422 errors to fields; searches on submit and ignores stale responses; shows loading, error and empty states; list dates and times use the event's own time zone and name it when it is not Riyadh; early type codes open on the matching current type; 44px action targets and logical spacing for RTL. The delete confirmation no longer implies a permanent delete (events are soft-deleted). Times are still sent as typed with their zone and converted by the API, so saved times do not shift.
- **Checks:** `npm run verify` green after the change (411 frontend tests, 392 Laravel tests / 3,638 assertions, lint, type-check, data validation, both builds). Full QA crawl on `main` before the change as visitor and admin: 418 visits, 2 problems (the `/admin/companies` 500 above, Arabic and English). After: `/admin/events` and `/admin/companies` re-crawled as admin, 0 problems. Browser check of the events editor in a New York-time browser, Arabic and English at 390px and 1366px: correct direction, no horizontal overflow, no unlabelled controls, no serious/critical axe findings with the editor open, list and editor both show 13:00 for an event at 10:00 UTC, an empty title moves focus to the title with its message, invalid JSON is reported on its field, an unchanged save returns 200 with the time unchanged, and a taken slug shows the API message under the slug field. This sandbox has PHP 8.3.6 (below the project floor), so backend dependencies were installed with the runtime gate bypassed locally for testing only; CI keeps the gate. No migration, data, deployment or hosting change.

## Admin companies page: both languages, English and Arabic text kept apart — 2026-11-16

- **Found:** `/admin/companies` loaded companies through the public `CompanyResource`, which swaps in the Arabic name, description, sector and location when the request is in Arabic (the admin's default language). Saving a company from the Arabic admin wrote that Arabic text into the English columns, so English readers of the public directory would then see Arabic. The page was also fixed English, used placeholders as its only labels, sent a request on every keystroke in the search box, showed raw API errors and gave no sign of which companies are hidden from the public directory.
- **Fixed:** the admin company endpoints now return a new `AdminCompanyResource` with the stored English columns and the Arabic directory text (`ar`) side by side, and accept optional `name_ar`, `description_ar`, `sector_ar` and `location_ar`, which update only those keys in `translations.ar` (a blank field removes that Arabic text; a request without them leaves translations unchanged). Admin search also matches Arabic names, sectors and locations.
- **Page:** follows the admin's language, labels every field with its language, shows English and Arabic fields side by side with the matching writing direction, validates against `Admin\CompanyController` before sending, maps 422 errors to fields in the page language, searches on submit, ignores stale responses, shows loading/error/empty states and marks each company as listed or not listed in the public directory. Uses logical spacing for RTL.
- **Tests:** Laravel `test_admin_company_editor_keeps_english_and_arabic_text_apart`; frontend `admin-companies` (6); browser check `check-admin-companies.mjs` in both languages at 390px and 1366px against a mocked API (added to CI). No data import, deployment or hosting change.

## Saudi founder freshness corrections — 2026-11-15

- Re-verified three overdue Saudi profiles against active first-party, government and investor pages: Abdullah Asiri at Lucidya, Hisham Al-Falih at Lean Technologies and Ahmed Alenazi at Barq.
- Corrected Ahmed Alenazi's bilingual role from founder to founder and CEO and recorded Barq's sourced 2023 founding year. Updated Lucidya's attributed company-reported reach from 11 to 13 countries while retaining the 75M-plus customers-through-clients wording.
- Preserved funding, valuation, processed-volume and customer-activity claims as non-revenue evidence. No earned-revenue, financial-statement, audit, membership, portrait, logo, moderation or partnership claim was added.
- Synchronized frontend/Laravel catalogs. The 12 content tests pass; integrity remains clean at **398 founders / 215 companies / 139 stories**, and the source-review queue falls from 129 to **126** after only the three verified dates advance. Source publication is not a production import or Hostinger deployment.

## Saudi founder discovery and gaming news — 2026-11-15

- Added unclaimed bilingual founder scorecards for Lambda Studios' co-founders Sari and Firas AlSaedi, grounded in the official company, investor and dated media evidence. Personal profiles and executive titles beyond co-founder were not assumed.
- Added bilingual 12 November 2026 brief for the Merak-led US$1.3m funding round, preserving actual source publication date, canonical URL and distinction between reported audience reach and audited revenue. No unlicensed imagery was copied.
- Synchronized frontend/Laravel catalogs; registered the ninth founder batch with read models, importer, content integrity and count/pagination tests for **398 founders / 215 companies / 139 news items**.
- Marked Lambda Studios logo unresolved and retained the readable company-name fallback. Existing artwork, member/approval state, editorial edits and deletion tombstones remain untouched. No production import or live Hostinger deployment is implied.

# Changelog

## Admin news page: both languages, labelled fields, publish times in Riyadh time — 2026-11-15

- **Problem:** `/admin/news` was fixed English ("News & Content", "New Article", raw `draft`/`published` badges), while its edit and delete buttons had fixed Arabic labels, so neither an Arabic nor an English administrator got one language. The editor used placeholders as its only labels (status and publish time had none), showed an internal development note ("Seeded editorial content is now manageable…") as its description, and gave no hint of when a story actually reaches the public newsroom. Every keystroke in the search box sent a request whose late answer could replace a newer one; a failed load, save or delete showed the raw English API message (or nothing); a 422 such as a source link already used by another story was not tied to its field; the dialog could be submitted twice; the list had no loading, error or empty state; and the publish time was shown and edited as UTC wall-clock time with no zone, while the newsroom and the other admin pages use Riyadh time. The table used physical `text-left`/`left-3`/`pl-10`/`mr-2`.
- **Fix:** new `lib/admin-news` holds the Arabic and English copy, status and region labels, Riyadh-time conversion and validation that mirrors `Admin\NewsController::validated` (required title, summary, category and author; 255/1000/100-character limits; https-only source URL; http(s) image URL; up to 50 distinct companies; 50-character tags; up to 8 key facts of 300 characters). The page follows the administrator's language; every field has a visible label tied to it, with hints for lists, key facts, the source link and publish time; a note states the newsroom rule from `Api\NewsController::index` (Published + Public + publish time reached) and that the Arabic title and summary are kept when saving here (the form never sends `translations`). Publish times are entered and shown in Riyadh time and sent in UTC; a published story with a future time is badged "Scheduled", and non-public stories are badged. A company or tag list left untouched is saved exactly as stored, so a stored name or tag containing a comma (Latin or Arabic) is never split by an unrelated edit. Submitting the current search again reloads the list. Invalid values are caught before sending with focus on the first one; API 422 errors land under their field in the page language, including "Another story already uses this link". Saving disables the form; deletes are confirmed by title; search runs on submit and ignores stale responses; loading, "Try again" and empty states are shown; the list is a card list with 44px edit/delete targets and logical spacing. No backend change.
- **Tests:** `admin-news` (7, frontend; the page check fails on the previous page, and the rules, limits, statuses, regions and newsroom visibility rule are checked against the two controllers). New CI step `scripts/check-admin-news.mjs` runs Arabic and English at 390px and 1366px against a mocked API in a non-Riyadh browser time zone: direction, horizontal overflow, serious/critical axe violations with the editor open, search on submit, a stored 06:00 UTC time shown as 09:00 and saved back unchanged, an `http://` source caught with nothing sent, lists and untouched values kept with no `translations` sent, a stored tag containing an Arabic comma kept intact by an unrelated edit, resubmitting the same search reloading the list, a taken source link explained under its field with no raw API text, and delete reloading the list.
- **Checks:** PHP 8.5.12 from conda-forge (no GD) was used for the backend. `npm run verify` on `main`: production-ops, hosting and content checks (396 founders / 214 companies / 138 stories, 0 integrity problems, **129 founder reviews due**), lint, type-check, 388 frontend tests, entrepreneur validation and the production build pass; Laravel 360 pass and the same 14 GD-only image tests fail as in previous runs (CI has GD). QA crawl on `main` against the local API as visitor and admin: 412 page visits, 0 problems. After the change: 395 frontend tests, lint, type-check, both builds and the new browser check pass; `/admin/news` QA re-check as admin: 0 problems; saving a published story with an Arabic translation through the real local API left its publish time and translations unchanged. CI on `main` (run 689) and production health (run 365) are green; this sandbox cannot reach wosool.org. No data, deployment or hosting change.

## Full-collection bilingual newsroom search — 2026-11-14

- **Problem:** `/news` sent no search filter to the API. It filtered only the pages already loaded in the browser, so a story deeper in the database could be reported as missing until the visitor repeatedly loaded more pages. The page also exposed one local “Show more” step and a second API pagination control. Backend search covered only English title, excerpt and publisher text, accepted unbounded input and treated SQL wildcard characters as patterns.
- **Fix:** public collection requests now accept stable filter parameters while retaining the existing resource/locale isolation and withdrawal-safe snapshot rules. The newsroom sends a deferred, URL-shareable query to `GET /api/v1/news`, uses the API's 12-record pagination as its single load-more path, and still applies local bilingual filtering to the returned or outage-snapshot records. Backend search validates a 120-character maximum, requires every literal text term across title, excerpt or publisher, includes Arabic title/excerpt translations, matches exact company names or tags, and prevents `%`/`_` from expanding the result set. OpenAPI 1.8.0 and the Arabic/English API reference describe the behavior.
- **Checks:** 388 frontend tests, lint, TypeScript, the local production-equivalent webpack build, 12 content tests and content integrity pass at **396 founders / 214 companies / 138 stories**, with zero integrity problems and 32 founder reviews due. The browser fixture now exercises true 12-record API pagination, full-collection search and stable already-rendered cards. This workspace has no PHP or Composer; the new Laravel feature test and full PHP 8.3–8.5 matrix remain required CI gates. No editorial record, review date, moderation state, account, deployment or production database was changed.

## Laravel 13.42 security update unblocks CI — 2026-11-14

- **Problem:** every backend CI job on `main` (PHP 8.3.36, 8.4.27 and 8.5.12) has failed at `composer audit` since advisory GHSA-63hm-g96r-2m2q (CVE-2026-128083, "Task Output Injection – Concurrency Process", low severity) was published on 13 November 2026 against `laravel/framework` `>=13.0.0,<13.40.0`. The lock file pinned v13.35.0, so the Laravel tests, cache-compile check and backend build were skipped for the merge of #238, and every new pull request would fail the same step.
- **Fix:** update the locked `laravel/framework` from v13.35.0 to v13.42.0 (the newest 13.x release, tagged 10 November 2026). `composer.json` is unchanged (`^13.0`), so the content hash is the same. The framework's new runtime requirements (`laravel/prompts ^0.3.25`, `league/uri ^7.6`) are already satisfied by the locked v0.3.25 and 7.8.1, so no other package changes. No application code, deployment configuration, Hostinger runtime packaging or frontend dependency changes.
- **Checks:** PHP 8.5.12 from conda-forge (no GD). On `main` before the change: `npm run verify` passes production-ops, hosting and content checks (396 founders / 214 companies / 138 stories, 0 integrity problems, 32 founder reviews due), lint, type-check and 386 frontend tests; Laravel 359 pass and the same 14 GD-only image tests fail as in previous runs (CI has GD); entrepreneur validation and the production build pass. After the change: `composer validate --strict`, `composer install` from the lock (Laravel Framework 13.42.0), Laravel 359 pass with the same 14 GD-only failures, and `config:cache`, `route:cache` and `view:cache` compile with `APP_ENV=production`. This sandbox cannot reach Packagist, so `composer audit` itself runs only in CI. Production health monitoring (run 341) is green; this sandbox cannot reach wosool.org.

## Verified Saudi founder and dated private-credit brief — 2026-11-13

- Add an externally sourced, unclaimed profile for Solidrange co-founder and CEO Jamal M. Labani, with bilingual role, founder/company summaries, the active official company website and an identity-matched professional profile. No account, membership, invitation, moderation state, logo or portrait was created or changed.
- Add an original bilingual brief for SVC's 11 November 2026 investment in Jadwa Investment's private-credit fund. The copy keeps SVC's undisclosed contribution separate from the fund's reported SAR 400m-plus commitments and from company revenue. Solidrange's US$2.4m seed round and company-reported 50-plus enterprise customers are likewise labelled as funding and customer activity, not earned revenue.
- Register both mirrored catalog updates and retain all editor-owned records. `content:check` reports **391 founders / 212 companies / 136 stories**, zero integrity problems and **32 founder reviews due**; the 12 content-review tests and required PR CI passed. Repository publication does not prove a production database import or live Hostinger release.

## Admin scorecards page: both languages, overrides that apply what was typed — 2026-11-13

- **Problem:** `/admin/scorecards` was fixed English, so an Arabic administrator got English headings, buttons and notices in an RTL workspace. The override inputs had placeholders as their only labels and no validation: a score such as `7a` became `NaN`, which JSON sends as `null`, and the API ignores a `null` score while still saving the override note in the audit log, so an override looked applied when nothing changed. `0` for a 1–100 score and an empty reason were only rejected by the API, whose English message was shown raw, as were mail-transport errors when sending a verification email or activation invitation. Override had no busy state and could be sent twice; the list had no loading, error or empty state; readiness and support gap were not shown at all; the fallback name used the scorecard id in the panel but the founder id in the list; "Next" assumed 20 per page; and the list button used physical `text-left`.
- **Fix:** new `lib/admin-scorecards` holds the Arabic and English copy and the rules that mirror `Admin\ScorecardController::override` (whole numbers 1–100, support gap 0–100, reason required up to 1200 characters) and `Admin\FounderController::invite` (email, 10–2000 characters of evidence, confirmation). At least one new score is required. Only entered scores are sent, as integers. The page follows the administrator's language; every field has a visible label tied to it, with the current value shown in the field and all five current scores listed; invalid values are caught before sending with the message under the field and focus moved to it; API 422 errors land on their field in the page language, and mail errors are explained instead of shown raw: a recipient who already owns another founder profile, an invitation revoked while sending, a resend within a minute, an already verified or inactive account, and missing mail configuration each get their own message. Forms are disabled while sending; the list shows loading, "Try again" and empty states, the last update date in Riyadh time, which card is selected, and pages from the API's `per_page`. Pending or suspended profiles say why no email can be sent; a verified account keeps its address and status visible. The founder cannot be switched while a request is in flight, so a result is never shown against another founder. No backend change.
- **Tests:** `admin-scorecards` (11, frontend; the page check fails on the previous page, and the ranges, note limit and invitation rules are checked against the two controllers). New CI step `scripts/check-admin-scorecards.mjs` runs Arabic and English at 390px and 1366px against a mocked API: direction, horizontal overflow, serious/critical axe violations with the panel open, `7a` caught with nothing sent, a valid override sends `{ growth: 80, support_delta: 0, override_note }` and the shown value updates, a 422 lands under its field with no raw API text, an invitation needs the confirmation, a 409 for a recipient who owns another profile and a 503 are explained in the page language, a verified account shows its address, and a pending profile offers no email action.
- **Checks:** PHP 8.5.12 from conda-forge (no GD) was used for the backend. `npm run verify` on `main`: production-ops, hosting and content checks, lint, type-check, 375 frontend tests, entrepreneur validation and the production build pass; Laravel 359 pass and the same 14 GD-only image tests fail as in previous runs (CI has GD). QA crawl on `main` plus this page against the local API as visitor and admin: 412 page visits, the only problems were on the new page's first draft (list buttons whose accessible name did not match their text), fixed and re-crawled with 0 problems. After the change: 386 frontend tests, lint, type-check, both builds and the new browser check pass. CI on `main` (run 671) and production health (run 317) are green; this sandbox cannot reach wosool.org. No data, deployment or hosting change.

## Reviewed company-logo coverage and readable contrast — 2026-11-12

- Review all **209 catalog companies** and add 34 verified original logo assignments from official company or identified investor sources. Local artwork now covers **197 companies and 364 of 385 founder cards**; 12 companies retain name or website-icon fallbacks where artwork could not be verified or downloaded.
- Keep logo provenance in `docs/COMPANY-LOGO-AUDIT-2026-11-12.json`, synchronize approved logo paths across the mirrored frontend/backend founder catalogs and preserve editor-uploaded artwork as authoritative. Wafr's source website is corrected to the WafrChain domain cited by its corporate announcement; applying an existing production-field correction still requires authorized admin review.
- Preserve original logo colors and proportions. Reviewed pale marks use dark panels; same-origin transparent images can be classified after load without requesting cross-origin access, while opaque or unreadable images retain their reviewed surface. Add focused unit coverage and retain the browser, accessibility, production-guardrail, standalone pnpm/Hostinger and PHP 8.3–8.5 gates.
- Reconcile the checked-in catalogs at **385 founders / 209 company groups / 132 stories**, with zero integrity problems and 15 founder reviews due. No review date, claimed account, moderation record, Hostinger release or production database import changes in this source slice.

## Admin sponsors page: both languages, labelled fields, hide a sponsor without deleting it — 2026-11-12

- **Problem:** `/admin/sponsors` was fixed English, so an Arabic administrator got English headings, buttons, badges and toasts in an RTL workspace. The editor used placeholders as its only labels (the contract start and end dates had no label at all), took the tier as free text, and had no input for "active" or display order. Because the public `/sponsors` page lists every active sponsor in display order, each sponsor created here went public immediately and could only be hidden by deleting it. A failed save or delete threw an unhandled error with no message, the dialog could be submitted twice, each keystroke in the search box sent a request whose late answer could replace a newer one, and the list had no loading, error or empty state.
- **Fix:** new `lib/admin-sponsors` holds the Arabic and English copy, tier names, form conversion and validation that mirrors `Admin\SponsorController` (required name, tier from the five allowed values, http(s) URLs, email, 255-character limits, display order 0–100000, contract end not before start). The page follows the administrator's language; every field has a visible label; tier is a list; an "Active (listed on the public sponsors page)" checkbox and display order are editable, and a note explains what "active" does. Invalid values are caught before sending, API validation errors appear under their field in the page language, and focus moves to the first one once the form is enabled again. The form is disabled while saving; deletes are confirmed by name and report failures; search runs on submit and ignores stale responses; loading, "Try again" and empty states are shown; contract dates appear on each card; edit/delete are 44px targets and spacing is logical (`start-`, `ps-`, `me-`). No backend change.
- **Tests:** `admin-sponsors` (6, frontend; the page check fails on the previous page, and the tiers and limits are checked against the controller). New CI step `scripts/check-admin-sponsors.mjs` runs Arabic and English at 390px and 1366px against a mocked API: direction, horizontal overflow, serious/critical axe violations with the editor open, search on submit, an end date before the start caught with nothing sent, hiding a sponsor sends `is_active: false` with the new order and keeps unedited fields, a 422 lands under its field with no raw API text, and deleting reloads the list.
- **Checks:** PHP 8.5.12 from conda-forge (no GD) was used for the backend. `npm run verify` on the rebased loop branch: production-ops, hosting and content checks, lint, type-check, 359 frontend tests, entrepreneur validation and the production build pass; Laravel 359 pass and the same 14 GD-only image tests fail as in previous runs (CI has GD). After the change: 365 frontend tests, lint and type-check pass. CI on `main` (run for #223) and hourly production health are green; this sandbox cannot reach wosool.org. No data, deployment or hosting change.

## Admin settings page: both languages, honest about what it changes, saves that report errors — 2026-11-11

- **Problem:** `/admin/settings` was fixed English, so an Arabic administrator got English headings, labels and toasts in an RTL workspace. Saving had no error handling: a rejected or failed `PUT /admin/settings` threw an unhandled promise with no message, and clearing a number field silently sent `0`. The button could be pressed again mid-save, a failed load left "Loading settings…" on screen forever, and required fields were not marked. The page also said it "manages" email configuration and security defaults, but `Admin\SettingsController` only stores these values and logs the change; nothing else in the application reads them (sessions, rate limits, password rules and mail delivery come from the server configuration).
- **Fix:** new `lib/admin-settings` holds the Arabic and English copy, form conversion and validation that mirrors the API rules (required fields, 255-character limit, full http(s) URL, email format, session timeout 5–1440, rate limit 1–100000). The page follows the administrator's language; every field has a label tied to it and required ones are marked; URL and email fields are left-to-right and free-text fields use `dir="auto"`. Bad values are caught before sending with the message under the field and focus on the first one; API 422 errors land on their field in the page language instead of the raw English message; other failures say to try again. Saving disables the form and button, and settings the page does not edit (timezone, language, toggles, notification flags) are sent back unchanged. A failed load shows "Try again". A notice states that the values are recorded but do not yet change platform behaviour. No backend change.
- **Tests:** `admin-settings` (6, frontend; the page check fails on the previous page, and the rules are checked against `Admin\SettingsController` validation). New CI browser check `scripts/check-admin-settings.mjs`: Arabic and English at 390px and 1366px against a mocked API — direction, no horizontal overflow, no serious/critical axe violations, an out-of-range timeout is caught locally with nothing sent, a valid save sends an integer and returns untouched values, and a 422 appears under its field.
- **Checks:** this sandbox has only PHP 8.3.6, below the project's security floor, and could not install a patched PHP, so `composer install`, the Laravel suite and the QA crawl (which needs the API) were not run here; CI runs the Laravel suite. On `main` before the change: production-ops, hosting, content, lint, type-check, 350 frontend tests, entrepreneur validation and the production build passed, and the API-blocked accessibility check passed (132 page visits, 0 serious/critical). After the change: 356 frontend tests, lint, type-check, build and the new browser check pass. CI on `main` (run 631) and production health (run 280) are green; this sandbox cannot reach wosool.org. No data, deployment or hosting change.

## Stable footer navigation checks in WebKit — 2026-11-11

- Stop footer links from starting automatic Next.js route prefetches when the footer scrolls into view. Direct navigation is unchanged, while the public and EOA footers avoid dozens of speculative RSC requests that are unnecessary for low-priority footer destinations.
- Add a regression test requiring every internal footer link to retain the no-prefetch contract. This addresses the latest `main` CI failure, where all layout assertions passed but WebKit emitted a transient access-control exception from a background `/eoa/privacy` prefetch.
- Confirm the checked-in catalogs at **370 founders / 201 company groups / 128 stories**, with zero integrity problems and 15 founder reviews due. This reliability slice does not advance those review dates, change content, import production data or deploy either service.

## Verifiable frontend and backend release identity — 2026-11-10

- Add a nullable, sanitized Git revision to frontend `/health` and Laravel `/api/health` plus `/api/ready`. Frontend reads `WOSOOL_BUILD_REVISION` (with `GITHUB_SHA` as a CI fallback); Laravel reads `APP_REVISION`. Only 7–40 hexadecimal characters can be returned, so unrelated environment text is not reflected.
- Extend OpenAPI to 1.7.1 and the production smoke monitor to report each service revision, reject malformed/conflicting answers and optionally enforce `WOSOOL_EXPECTED_FRONTEND_REVISION` and `WOSOOL_EXPECTED_BACKEND_REVISION` repository variables. The monitor remains compatible with unconfigured releases by reporting `unreported` until an expected value is pinned.
- Raise the frontend CI timeout from 25 to 40 minutes after the complete browser matrix reached its final axe accessibility crawl and was cancelled by the old ceiling with no failed step. The required checks are unchanged; the longer ceiling lets them finish.
- Add focused frontend, smoke and Laravel coverage plus deployment instructions. This repository change does not configure Hostinger, deploy either service, import production data or resolve issue #166 until the active public revisions and controlled journeys are verified.

## Founder freshness review and Kitopi role correction — 2026-11-10

- Re-verify the 12 founder profiles that reached their 30-day deadline across Unifonic, Foodics, Salla, Tamara and Kitopi, using current official company or investor evidence and active official websites.
- Correct Saman Darkan's bilingual Kitopi title and biography from the less precise CTO wording to **Co-founder & Chief Product and Technology Officer / شريك مؤسس ورئيس المنتجات والتقنية**. Keep the backend and frontend catalogs identical and advance review dates only for the verified records.
- Preserve the catalog totals at **356 founders / 193 company groups / 126 stories**. No startup revenue decision, claimed account, member record, moderation state, production database, deployment or hosting configuration changes in this source review.

## Admin introductions page: both languages, status filters, every request reachable — 2026-11-08

- **Problem:** `/admin/intros` was fixed English ("Intros", "Route Ledger", "Approve"), so an Arabic administrator got English copy in an RTL workspace, and each card showed the raw status code (`INTRO_PENDING`, `ROUTE_EXPIRED`). Only the first 20 requests were loaded, with no way to reach older ones, and the status filter the API supports was not offered. Every card had Approve, Decline and Expire whatever its state, so an administrator could mark a declined or expired request approved, and nothing said that an administrator approval only changes the status: the message thread, intro email and requester credit are created only when the requested founder accepts from their dashboard. Buttons could be pressed twice while a change was saving, there was no loading or empty state, a failed load showed the raw error text, and the request date, expiry and admin note were not shown.
- **Fix:** new `lib/admin-intros` holds the Arabic and English copy, status labels, allowed actions, filter counts and Riyadh-time dates. The page follows the administrator's language; filters for all / awaiting reply / approved / expired / declined show the per-status counts from the API and request one status; "Show more" loads further pages; a reload after a change keeps the filter shown now and ignores slower earlier responses. A pending request can be marked approved, declined or closed; an approved one can be closed; declined and expired requests have no actions. Each change is confirmed by name, the row's buttons are disabled while it saves, and success/failure toasts use page copy. "Mark approved" carries a note explaining what it does not do. Sent and expiry dates, the request message and any admin note are shown; buttons are 44px targets. No backend change.
- **Tests:** `admin-intros` (6, frontend); the page check fails on the previous page. The test also checks the status codes against `Admin\IntroductionController` validation.
- **Checks:** PHP 8.5.12 from conda-forge (no GD) was used for the backend. `npm run verify` on `main`: 335 frontend tests pass; Laravel 352 pass and the same 14 GD-only image tests fail as in previous runs (CI has GD); the production build passes with the required `NEXT_PUBLIC_*` values. QA crawl on `main` as visitor and admin: 412 page visits, 0 problems. After the change, `/admin/intros` QA re-check as admin: 0 problems; a browser check with 24 local requests in English at 390px and Arabic at 1366px: correct direction, no horizontal overflow, counts per status, "Show more" reaches all 24, declined requests show no actions, and declining one moves it between counts. This sandbox cannot reach wosool.org; CI on `main` and the scheduled production health run are green. No data, deployment or hosting change.

## Admin programs page: both languages, labelled fields, start and end times — 2026-11-07

- **Problem:** `/admin/programs` was fixed Arabic, so an English administrator got Arabic headings, buttons, option labels and toasts inside an LTR workspace. The create/edit dialog used placeholders as its only labels (the deadline date field had no label at all), so screen readers announced unnamed fields and the hint vanished once a field had text. Program start and end times could not be set: they were in the form state but had no inputs. Required name and category were not marked, a failed save showed the first raw API message in a toast with nothing on the field, and every keystroke in the search box sent a new request whose late answer could replace a newer one. The list had no loading, error or empty state, and the search icon and button spacing used physical left/right positioning.
- **Fix:** new `lib/admin-programs` holds the Arabic and English copy, option labels, form conversion and validation. The page follows the administrator's language; every field has a visible label tied to its input; name and category are marked required; start and end are entered in Riyadh time (the time members see) and sent to the API in UTC; missing name/category, a non-whole seat count and an end before the start are caught before sending, and API validation errors (for example a taken slug) appear under their field with focus moved to the first one; other save failures say to try again. The date-only deadline keeps the UTC date the API stores, so an unrelated edit never moves it. Search runs on submit, ignores stale responses, and a refresh after a save or delete loads the search shown now. The list shows loading, "Try again" and empty states; edit/delete buttons are 44px targets; positioning is logical (`start-`, `ps-`, `me-`). The option codes match `Admin\ProgramController` validation (checked by a test). No backend change.
- **Tests:** `admin-programs` (6, frontend). The page check fails on the previous page.
- **Checks:** this sandbox has only PHP 8.3.6, below the project's security floor (8.3.36/8.4.27/8.5.12), and could not install a patched PHP, so `composer install`, the Laravel suite and the QA crawl (which needs the API) were not run here; CI runs them. Everything else in `npm run verify` passed on `main` before the change (329 frontend tests) and on this branch after it (335), including the production build with the required `NEXT_PUBLIC_*` values. The API-blocked accessibility browser check passed on `main` (132 page visits, 0 serious/critical). A browser check of `/admin/programs` against a mocked API in Arabic and English at 390px and 1366px: correct direction, no horizontal overflow, no serious/critical axe violations with the editor open, a program starting 06:00 UTC shows 09:00 Riyadh time and is sent back unchanged, an empty name moves focus to that field, and a 422 slug error appears under the slug field. CI on `main` (run 586) and production health (run 265) are green; this sandbox cannot reach wosool.org. No data, deployment or hosting change.

## Member programs page: both languages, each program listed once — 2026-11-06

- **Problem:** `/dashboard/programs` was fixed Arabic, so an English member got Arabic tabs, statuses, empty states and Arabic-formatted dates. The API listed every participation under "enrolled", so a completed program appeared in both the enrolled and completed tabs, and a dropped one still read as current. "Recommended" was simply the six newest open programs, including programs the member had already applied to or joined and the EO Riyadh Accelerator, which only accepts applications through `/eoa`. Completed programs ignored `completed_at`; every application badge was yellow, including rejected ones; unknown status codes and raw API error text were shown as-is.
- **Fix:** new `lib/member-programs` holds the Arabic and English copy and helpers. The page follows the member's language and direction (including tab keyboard order), shows dates and session times in that language in Riyadh time, labels every known application and participation status, shows the cohort and completion date when present, colours rejected/withdrawn/accepted applications differently, offers "Try again" when loading fails, and links to `/programs` when no other program is open. The tab is now "Open programs"/"برامج مفتوحة" instead of "Recommended", because nothing is personalised. `myPrograms` leaves completed and dropped participations out of `enrolled_programs` leaves out of `applied_programs` an application that already became a current participation, and leaves out of `recommended_programs` the programs the member already applied to or joined and the accelerator. EO Riyadh Accelerator application states (draft, under review, more information requested, shortlisted, declined, onboarding complete) have their own labels. New `programName` reuses the accelerator's Arabic name from `program-labels`.
- **Tests:** `member-programs` (5, frontend); `test_my_programs_lists_each_participation_once_and_recommends_only_new_programs` (Laravel). Both fail on the previous code.
- **Checks:** `npm run verify` on `main` before the change (322 frontend, 365 Laravel tests) and on this branch after it. QA crawl on `main` as visitor and admin: 412 page visits, 0 problems; after the change `/dashboard/programs` and `/programs` as visitor, member and admin: 16 visits, 0 problems. A browser check as a member with one active, one completed and one pending program, in English at 390px and Arabic at 1366px: each program in one tab, statuses and dates in the page language, no horizontal overflow. This sandbox cannot reach wosool.org; hourly production health run 261 is green. No data, deployment or hosting change.

## Interactive bilingual FAQ experience — 2026-11-05

- Center the Wosool help page, EO FAQ page and embedded Accelerator FAQ headings and content. Use readable answer panels, compact mobile topic selection and desktop topic filters.
- Open matching answers during search; support keyboard accordion navigation, expand/collapse all, safe deep links and contextual follow-up links with prefilled contact subjects.
- Add 10 Wosool questions and 8 EO Accelerator questions. Administrators can import missing suggested EO questions into a draft without replacing existing answers or hidden entries.
- Verify both languages at phone and desktop sizes, along with search, filtering, contact handoff, URL anchors and accessibility.

## EO network expansion and fresh visit order — 2026-11-05

- Expand the public EO network from 36 to 56 profiles, with official EO references, local portraits and bilingual professional summaries.
- Shuffle cards on each new visit while retaining the same order across search, filters, language changes and carousel/grid views.
- Add focused browser coverage for portrait loading, fresh reload/navigation order, stable controls and accessibility.

## Daily admin workflows and relationship queues — 2026-11-05

- Replace the long mobile navigation select with the searchable service menu used on desktop, including keyboard focus restoration; add work-area filters and daily shortcuts to the service directory.
- Add CRM/PR Open, Due and Unassigned queues, priority filters and stable sorting. Preserve filters, pagination and record links in the URL; show next steps and localized follow-up urgency. Keep private notes, version-conflict protection and server authorization intact.
- Make Accelerator sections directly linkable and history-aware, with capability-limited fallback to Overview. Preserve the requested admin destination when an expired session returns to sign-in.
- Extend unit, backend and browser regression coverage. Deploy the matching API query support before the frontend; no additional migration or hosting configuration change is required.

## Partners, public copy and administration navigation — 2026-11-05

- Add logo frames and bilingual service search to EOA organization cards, with exact-host fallbacks for legacy records and official NTDP artwork. Improve the partners introduction and links to organizations and partnership inquiries.
- Remove public source-collection/review notes from EOA, mentor, founder, startup and wiki surfaces. Preserve functional eligibility guidance, source links and accurate active-member states.
- Add a searchable administration service directory and sidebar, grouped EOA service navigation, readable controls and CRM/PR filter reset. Preserve all API permissions, publication state and existing records.
- Extend browser regression checks for partner logo loading, service discovery, EOA capability boundaries and CRM workflows; add unit coverage for navigation, artwork resolution and public copy.

## Three-card EOA program leadership — 2026-11-05

- Add owner-requested Program Operation Partner Fouad Alnazawi and EOA Riyadh PMO Leader Bashaier Abdullah alongside Program Lead Mohammed Alsolami at `/eoa/leadership#program-lead`, with Arabic/English names, roles and profile links.
- Use the supplied Fouad portrait and Bashaier monogram, retain Mohammed's existing portrait, and share card dimensions, image frames, bottom-aligned links and keyboard focus treatment. Three cards share a desktop row and stack below 761px.
- Extend the existing Chromium, Firefox and WebKit responsive checks to cover all three cards, equal dimensions, image loading, external profile links, touch targets and horizontal overflow. Update the README and EOA maintenance guide.
- This frontend change does not alter the board roster, account permissions, backend or hosting configuration. GitHub merge and Hostinger deployment are verified separately.

## Content check totals after the 5 November content merge — 2026-11-05

- CI on `main` (run 530) failed after #189 because `scripts/content-review.test.mjs` still expected 334 founders / 181 companies / 109 stories. The catalogs now hold **338 founders / 184 company groups / 112 stories** (the 29 October founder cohort has 132 entries) with zero integrity problems and zero founder reviews due. The test's expected totals are updated; no content changed.
- With 338 founders, `PublicFounderContractTest` needs 15 list pages and one detail request per locale (32 in all), which exceeds the deliberate 30-per-minute limit on `/api/v1/founders` and returned 429. The test now starts the second locale in a new one-minute window; the limit is unchanged.

## Symfony security patch: http-foundation, http-kernel, routing 7.4.23 — 2026-11-05

- `composer audit` in CI started failing on every branch after Symfony published six advisories on 4 November (CVE-2026-118514 and CVE-2026-118516, plus four GHSA advisories on trusted proxies, generated URL hosts, path rules and inline fragments). Wosool locked 7.4.20; the fixed release is 7.4.23.
- `backend/composer.lock` now locks `symfony/http-foundation`, `symfony/http-kernel` and `symfony/routing` at v7.4.23. Their requirements are unchanged from 7.4.20, so no other package moves and `composer.json` is untouched. Laravel suite on PHP 8.5.12: 350 pass, the same as before the bump (the 14 GD-dependent image tests cannot run in this sandbox and are covered by CI).
- Production still needs a deploy of the backend with this lock to receive the fix; nothing was deployed.

## Member events page: both languages, honest registration state — 2026-11-05

- **Problem:** `/dashboard/events` was fixed Arabic: an English member got Arabic tabs, buttons, dates and empty states. Every card showed "70% صلة" and the English line "Recommended by member visibility and your activity context.", because the member catalog API stamped the same score and sentence on every event; nothing was computed from the member. The registrations list includes cancelled, rejected and no-show RSVPs, and the page counted all of them, so after a reload a cancelled event showed "مسجل" with a "cancel" button again, and a waitlisted or pending RSVP was labelled registered. Online events were registered as in-person attendance, the raw type code ("wosool") appeared as a chip, and RSVP success and error toasts showed the API's English text in the Arabic page.
- **Fix:** new `lib/member-events` holds the Arabic and English copy and the helpers. The page follows the member's language and direction, writes dates and times in that language (Riyadh time), counts only active registrations, labels "Waiting list"/"قائمة الانتظار" and "Awaiting confirmation"/"بانتظار التأكيد" separately, sends `online` attendance for online events (decided by the required `format` field; the optional `mode` only adds "hybrid" or fills in when `format` is missing), does not show a place when the API returns a rejected or no-show registration unchanged, shows "Hosted by Wosool"/"Partner event" instead of codes, and keeps the filters on screen while a period loads; a slower response for an earlier period no longer replaces the current one. The member catalog no longer sends the fixed score or sentence (the resource returns `0`/`null`), and the RSVP API messages come from `lang/{ar,en}/messages.php` (`events.*`), so they follow `X-Locale`.
- **Tests:** `member-events` (9, frontend); `test_rsvp_messages_follow_the_request_language` and `test_member_catalog_does_not_invent_a_relevance_score_or_reason` (Laravel). The page-source checks and both Laravel tests fail on the previous code.
- **Checks:** `npm run verify` on `main` before the change and on this branch after it: 298 → 307 frontend tests, 348 → 350 Laravel tests passing; the production build passes with the required `NEXT_PUBLIC_*` values. The only failures, the same 14 on both, are image-upload tests that need PHP GD, which the patched PHP 8.5.12 available in this sandbox lacks; CI runs them with GD. QA crawl on `main` as visitor and admin: 406 page visits, 0 problems; after the change `/dashboard/events` and `/events` as visitor, member and admin: 16 visits, 0 problems. A browser check as a member in English at 390px and Arabic at 1366px: registering for an online event stores `online` attendance and shows "Registered"/"مسجّل"; after cancelling and reloading, the event is no longer marked registered; no "70%" or recommendation line; no horizontal overflow.
- **Not changed:** the admin registrations table still shows a fixed `relevance_score` of 70 for every attendee (`Admin/EventRegistrationController`); left for an owner decision on whether to remove the column or compute a real value.

## 4 November content and release reconciliation — 2026-11-04

- Add two source-only Aya founder profiles and three bilingual news briefs after checking the official investor identity, role and dated funding evidence. The funding and reported usage figures are not treated as revenue, audited results, Wosool membership or programme approval.
- Reconcile repository snapshots to **334 founders / 181 company groups / 109 stories**. `content:check`, `content:review` and all 12 content tests pass with zero integrity problems and zero founder reviews due.
- Record required CI run 519 passing on merged source `2d708c9`, including the preceding opportunities-directory correction. Scheduled production health run 254 is also green against repository source `9057be5`; neither result identifies the revisions currently served by Hostinger or establishes a production database import.

## Opportunities directory: English reads left to right, search finds what visitors type — 2026-11-04

- **Problem:** on `/opportunities` the card rail was always `dir="rtl"`, so in English the first card sat at the right edge, the rail auto-scrolled leftwards and Tab moved through cards right to left. The search box needed the whole query as one exact lower-cased substring: "stv ai" found nothing (the words come from the provider name and the title), "مول" did not find "موّل مستقبل الألعاب", "waed" did not find "Wa’ed Ventures", and typing a group name such as "VC" matched nothing.
- **Fix:** the rail follows the page direction, and the auto-scroll step (new `nextRailPosition`) moves in reading direction and returns to the start in both. New `lib/opportunity-filters` reuses the Arabic-aware `normalizeSearch` from founder, company and FAQ search: every word must appear in the provider name, either title, either description or the group name in either language; apostrophes are optional.
- **Tests:** `opportunity-filters` (6, frontend). The page-source check fails on the previous component; the helpers did not exist.
- **Checks:** `npm run verify` green on `main` before the change (292 frontend, 362 Laravel tests) and on this branch after it (298, 362). QA crawl on `main` as visitor and admin: 406 page visits, 0 problems; after the change `/opportunities` and a detail page: 8 visits, 0 problems. A browser check at 390px and 1366px in both languages showed the rail running in reading direction, no horizontal overflow, and the four searches above returning 1, 2, 1 and 9 cards. CI on `main` is green at `f155960` (run 517); hourly production health run 254 is green. This sandbox cannot reach wosool.org directly, and its CLI PHP (8.3.6) is below the required patched runtime, so backend dependencies were installed locally with the PHP platform check skipped; CI runs the patched PHP 8.3/8.4/8.5 matrix. No data, deployment or hosting change.

## 3 November release and content reconciliation — 2026-11-03

- Merge the bilingual membership-application and member-matching corrections after required CI run 510 passed frontend/browser/accessibility checks, production guardrails, standalone Node 22 / pnpm 11.24 installation and Laravel on PHP 8.3, 8.4 and 8.5.
- Reconcile repository snapshots to **332 founders / 180 company groups / 106 stories** after the separate consolidated Saudi/Gulf source review. `content:check`, `content:review` and all 12 content tests pass with zero integrity problems and zero founder reviews due.
- Record that hourly production health run 251 passes the public website/API probes at repository revision `bf19927`. This does not identify the serving frontend/backend SHA, prove authenticated admin/member behavior or establish a production founder/news import.
- No account, membership decision, review date, moderation flag, startup revenue decision, production database or hosting setting changed in this reconciliation.

## Member matches page: both languages, real founder details, working "Not now" — 2026-11-03

- **Problem:** `/dashboard/matches` was fixed Arabic with a hard-coded `dir="rtl"`, so an English member got an Arabic, right-to-left page. Several lines were not true for the founder shown: every suggestion said "available for operational advice this week" and "looking for strategic collaborations", a missing company read "startup" and the location always read "Saudi Arabia" — the page read `city`, which the API never sends (it sends `location`), so even a founder in Dubai was shown as in Saudi Arabia. The founder's real `offers` and `needs` were never shown. Only the first requested introduction was listed although the counter counted all of them, and every one, including completed ones, was labelled "waiting for the other side's approval" next to the raw status (`connected`). The API's decline endpoint had no button, so a member could not skip a suggestion. When loading failed, the credit badge still showed 3; a member without a founder profile saw an empty page with no explanation. The header read "direct algorithmic matching system", buttons were 32px tall and the score used physical `text-left`.
- **Fix:** new `lib/member-matches` holds the Arabic and English copy and the helpers. The page follows the member's language and direction, shows sector, stage (readable label) and location only when the founder filled them in, shows "Offers"/"يقدّم" and "Needs"/"يحتاج إلى" from the profile, lists every requested introduction as "Waiting for their reply" or "Introduced", and adds "Not now"/"ليس الآن", which calls `POST /member/matches/{id}/decline`. Credits are shown only when the API returns them; `profile_required` links to `/dashboard/profile`; a failed load offers "Try again". Mixed Arabic and Latin names, companies and meta parts are isolated with `<bdi>`, private profiles are not linked, buttons are 44px, and only the newest load may update the page.
- **Tests:** `member-matches` (7, frontend). The page-source checks fail on the previous code.
- **Checks:** `npm run verify` green on this branch with current `main` (291 frontend, 362 Laravel tests; production build with the required `NEXT_PUBLIC_*` values). Full QA crawl as visitor, member and admin on a local build: 488 page visits, 0 problems; `/dashboard/matches` re-crawled after the last change: 8 visits, 0 problems. A browser check as a seeded member with four local matches at 390px and 1366px in both languages showed both requested introductions with the right status, the founder's own offers and needs, no horizontal overflow, no control under 44px and one `<main>`; "Not now" removed the suggestion. CI on `main` is green at `bf19927` (run 41557173533) and hourly production health is green at 01:35 UTC; this sandbox cannot reach wosool.org directly. No data, deployment or hosting change.

## Membership applications: every page reachable, both languages; hero check follows monthly data — 2026-11-02

- **Problem:** `/admin/members` asked the API for applications without a page number. The API returns 20 per page, so once there were more than 20 applications, older ones could not be opened, reviewed or invited from the admin panel. The "All applications" tile showed the filtered total, so choosing "Approved" changed it. Typing in the search box sent a request on every keystroke and a slower earlier reply could replace newer results. The page was fixed Arabic with a hard-coded `dir="rtl"` and `text-right` headers, so an English admin saw Arabic, right-aligned tables. The three review fields (status, invitation link, notes) had `<label>`s not tied to their controls, and a missing founded year or team size showed the word "undefined". `per_page` was not capped.
- **Fix:** the API caps `per_page` at 1–100 and adds `meta.last_page` and `meta.all` (all applications, unaffected by filters). The page sends the page number, shows "21–31 of 31" / "21–31 من 31" with Previous/Next, resets to page 1 when the search or status filter changes, runs the search on submit, and ignores replies to superseded requests. If a review moves the last application on a page out of the current filter, the list moves to the last page that still exists instead of showing an empty table. New `lib/admin-applications` holds the Arabic and English copy and status names; the layout follows the page direction with logical `text-start`; labels use `htmlFor`; emails, phone numbers and links are isolated left-to-right inside the right-aligned Arabic text; an empty list says so.
- **Main CI repair:** CI on `main` failed from the 1 November regional-metrics refresh (#175, run 487) because `check-home-hero.mjs` still expected the October GCC figures and a source link on every MENA and World card, and then the `frontend` job hit its 15-minute limit. This branch first carried the fix; the identical hero-check and 25-minute timeout change reached `main` separately in `87824f2` (#184, CI green), so after `main` was merged into this branch on 3 November this PR no longer changes either file.
- **Tests:** `admin-applications` (6, frontend) and `test_application_list_pages_past_the_first_twenty_and_caps_page_size` (Laravel). The Laravel test and the page-source checks fail on the previous code.
- **Checks:** `npm run verify` green on `main` before the change (273 frontend, 361 Laravel tests) and on this branch after it (279, 362). QA crawl on `main`: 406 page visits, 0 problems; after the change, admin routes as admin and visitor: 138 visits, 0 problems. A browser check with 31 local applications at 390px and 1366px in both languages paged 1–20 then 21–31, kept the total tile at 31 under the "Approved" filter, showed no horizontal overflow and opened the review dialog with every field labelled. `check-home-hero.mjs` passes locally. Hourly production health run 248 is green at `b7ce9c8`; this sandbox cannot reach wosool.org directly. No data, deployment or hosting change.

## Member community feed in both languages, with honest tab counts — 2026-11-01

- **Problem:** on `/dashboard/society` an English-speaking member saw an almost entirely Arabic page: the heading "مجتمع البُناة المشترك (Society Feed)", the tabs, sector filter, composer, post badges, pagination, empty state and delete confirmation were fixed Arabic, and a comment prompt and the "I can help" offer were always sent in Arabic. The tab badges counted only the posts on the current page, so on the "Asks" tab the offers badge read 0 and on a 15-post page "All" never went above 15. A post with no company showed the badge "Wosool", implying an affiliation the author never claimed, and stored sector values appeared as raw keys ("fintech"). The composer and delete confirmation were plain overlays with no dialog role, title, focus handling or Escape, the composer fields had placeholders but no visible labels, the submit button read "نشر ومزامنة الـ Scorecard", and the page added a second `<main>` inside the dashboard layout (also on `/dashboard/matches`).
- **Fix:** new `lib/society-feed` holds the Arabic and English copy, readable sector names and tab-count logic. The feed, filter bar, composer and post card follow the member's language, with plainer copy ("Asks and offers" / "طلبات الدعم وعروض الخبرة", "Publish" / "نشر"). The API's feed list now returns `meta.counts` (`all`, `asks`, `offers`) for every published post under the sector filter; with an older API only the selected tab's total is shown. Cards drop the invented company and "General" fallbacks. The composer and delete confirmation use the shared Radix dialog (title, description, focus trap, Escape, close button) with labelled fields and 44px controls; spacing uses logical `ms-1`. After publishing, the feed reloads so posts, totals and badges agree. The nested `<main>` is now a `<div>` on both pages.
- **Review follow-up:** only the newest feed request may update the page, so a refresh started before a tab or sector change can no longer overwrite the new results. Closing either dialog returns focus to the button that opened it, or to "New post" when a deleted card's button is gone. Sector names are looked up only among the dictionary's own keys, so a stored value such as `__proto__` stays plain text instead of crashing the card.
- **Tests:** `society-feed` (8, frontend) and `test_feed_tab_counts_cover_every_page_and_follow_the_sector_filter` (Laravel). Four frontend tests and the Laravel test fail on the previous code.
- **Checks and release boundary:** `npm run verify` green on `main` before the change (265 frontend, 360 Laravel tests) and on this branch after it. QA crawl on `main`: 406 page visits, 0 problems; after the change, `/dashboard` routes as member and admin: 112 visits, 0 problems. A browser check as a seeded member at 390px and 1366px in both languages posted an ask and an offer, showed badges 4/2/2 on every tab, no horizontal overflow, one `<main>`, and a delete dialog that took focus and closed on Escape. All seven jobs in required CI run 478 passed before merge `ba439f5`; the latest checked-in catalogs contain 323 founders, 177 company groups and 99 stories with zero integrity problems or reviews due. Hourly production health run 229 is green at source revision `62bdaae`. No Hostinger production release or database import was performed, and serving revisions plus authenticated behavior remain unverified.

## 31 October release and content reconciliation — 2026-10-31

- Merge the bilingual founder-profile validation and company-directory search corrections after required CI run 469 passed frontend/browser/accessibility checks, production guardrails, standalone Node 22 / pnpm 11.24 installation and Laravel on PHP 8.3, 8.4 and 8.5.
- Reconcile repository snapshots to **320 founders / 175 companies / 97 stories** after the separate reviewed RIME and Serval content update. `content:check`, `content:review` and all 12 content tests pass with zero integrity problems and zero founder reviews due.
- Record that hourly production health run 205 passes the public website/API probes that failed on 30 October. This recovery does not identify the serving frontend/backend SHA, prove authenticated OTP or membership behavior, or establish a production founder/news import.
- Close superseded PR #162: current `main` already contains stricter linked-founder identity matching, stale-request isolation, exact-card filtering for older APIs and regression coverage. No account, moderation flag, review date, startup revenue decision, production database or hosting setting changed in this reconciliation.

## Company directory search and filters — 2026-10-31

- **Problem:** on `/founders/companies` the search box said "Search by company or sector" / "ابحث باسم الشركة أو القطاع", but it only looked in the name, description and location, so typing a sector found nothing. It also needed the whole query as one exact substring: "pay riyadh" or an Arabic name typed with ا instead of إ matched nothing, unlike the `/founders` search. Both dropdowns reused the search box's accessible name, so screen readers announced three controls as "Search companies". In Arabic the search icon and its padding sat on the left, at the end of the field.
- **Fix:** new `lib/company-filters` uses the same Arabic-aware `normalizeSearch` as founder and FAQ search: every word must appear somewhere in the name, sector, stage, location, description or founder names. The sector and stage dropdowns get their own labels ("القطاع"/"Sector", "المرحلة"/"Stage"), list trimmed values sorted for the visitor's language, and are 44px tall. The icon and padding use logical `start-3`/`ps-10`/`pe-4`.
- **Tests:** `company-filters` (7). The label and direction guards fail on the previous page; the search helper did not exist.
- **Checks:** `npm run verify` green on `main` before the change (251 frontend, 358 Laravel tests) and on this branch after it. GitHub Actions on `main` (`83e17ce`): CI run 468 green. The hourly production smoke check is green again: 18/18 at 01:20 UTC, including the registration and newsletter routes that returned 404 on 29–30 October. This sandbox cannot reach wosool.org directly, so the live status comes from that job. No data, deployment or hosting change.

## Founder profile form shows every validation error — 2026-10-30

- **Problem:** on `/dashboard/profile`, a skill longer than 100 characters, or a need or offer longer than 255, was rejected by the API as `skills.1` / `needs.0` / `offers.0`. The page only looked up `errors.skills`, so the member saw "Please correct the highlighted fields." with nothing highlighted and could not tell what to change. The API text itself read "The skills.1 field must not be greater than 100 characters." (Arabic: "حقل skills.1"). The photo-link error was English only in both languages. Display name, position, photo link, country code, skills, location, sector, stage, needs and offers never set `aria-invalid`, so they showed no red border. No error message was linked to its input, focus stayed on the save button, and the small error text used `red-500` (below 4.5:1 contrast).
- **Fix:** new `lib/profile-form-errors` puts list-item errors on their field and gives each message an id. Every validated field sets `aria-invalid` and `aria-describedby`. After a rejected save, focus moves to the first invalid field. Needs and offers show their errors, have real labels, and cap input at the API's 255 characters. Error text uses `red-600`. The API now words list-item and photo-link errors in the request language ("Keep each skill to 100 characters or fewer." / "اجعل كل مهارة في حدود 100 حرفًا أو أقل.").
- **Tests:** `profile-form-errors` (frontend) and `FounderProfileValidationLocaleTest` (Laravel). Both fail on the previous code. A browser check at 390px (Arabic) and 1366px (English) as a seeded member showed focus on the first invalid field, each message linked to its input, and no horizontal overflow.
- No data, deployment or hosting change. (When this entry was written, the hourly production smoke check got 404 from the registration and newsletter API routes; by 31 October 01:20 UTC it passed 18/18, see the 31 October entry.)

## Founder suspension remains authoritative during membership approval — 2026-10-30

- Reject an administrator's membership approval with HTTP 409 when the linked founder profile is suspended. The check runs inside the locked application transaction before status changes, publication, audit logging or approval email handling.
- Preserve the founder's immutable identity, account ownership, nonpublic state and existing private scorecard. Moderation must be resolved independently; approval never silently lifts a suspension.
- Add a database-backed regression test. Required CI run 458 passed the frontend/browser/accessibility suite, production guardrails, standalone Node 22 / pnpm 11.24 hosting build and Laravel on PHP 8.3, 8.4 and 8.5.
- Repository snapshots contain **316 founders / 173 companies / 95 stories** with zero integrity problems and zero founder reviews due. No source record, review date, account, moderation decision, production database or hosting configuration changed in this cycle.

## Registration QA and privileged account safeguards — 2026-10-30

- Fix the admin dashboard crashing before the first member role exists; display zero members on a new installation.
- Require verified email for platform admin API access; public registration ignores privilege and verification fields.
- Add private/no-store and noindex protection for onboarding pages and registration API responses.
- Add a server-only admin inspection/grant command that refuses missing or unverified accounts, requires an explicit change reference, preserves credentials and records committed grants.
- Reorganize README around setup, account lifecycle, operations and documentation; add the live registration QA runbook and unresolved hosting/mailbox gates. No production account creation, OTP verification or administrator grant is claimed.

## Founder starting engagement, more events and newsletter recovery — 2026-10-29

- Give founder cards a stable seeded starting percentage between 65% and 92%, replaced by a valid live participation score after activation. Remove the explanatory tooltip; membership and verification remain unchanged.
- Add 37 bilingual organizer-sourced calendar entries and withdraw two obsolete FII10 entries after its postponement: 96 dated external entries in total.
- Keep newsletter validation guidance while replacing raw route/server errors with localized retry guidance on every footer and confirmation page. Preserve failed input and never display success for a failed request.
- Add canonical/mounted Laravel newsletter regression tests and no-delivery production route probes. Document the required backend release and route-cache repair separately from the frontend change.

## Shuffled newsroom and expanded illustrated coverage — 2026-10-29

- Remove public region/topic filter rows and the chronological selector from `/news`; search remains available in both languages and older filter URLs no longer silently restrict results.
- Generate a fresh browser-side discovery order per visit, stable across search, locale updates and pagination. Label the mixed lead card as a featured story.
- Center full artwork in consistent card frames without cropping logos, text or faces. Add 24 sourced bilingual briefs and 17 missing images to existing stories: 89 briefs, 74 with artwork.
- Extend the additive news importer to fill missing images and compatible credits while preserving editor-selected artwork and deleted records. Include regression coverage for import safety and newsroom browsing.
- Preserve the established Hostinger packaging configuration. Source publication, deployment and the production `wosool:import-news` operation remain separately verified release steps.

## Reconcile 29 October founder catalogs and release evidence — 2026-10-29

- Reconcile README, roadmap and continuous-development status with the four registered founder catalogs: **308 founders / 168 companies / 65 stories**. `content:check`, `content:review` and `content:test` pass; no review date, source record, account, membership, moderation flag or revenue-eligibility decision changed in this documentation cycle.
- Replace the superseded 169-profile parity claim with time-bounded public evidence. An initial 29 October check still showed 174 profiles and numeric region labels; a later same-day fetch shows count-free founder-region controls consistent with current source. Neither observation identifies the active hosting SHA or proves the complete catalog or a production import.
- Keep repository publication, Hostinger activation and production founder/news imports as separate acceptance gates. No production database write or hosting change is claimed.

## Sign-up and newsletter messages in one language; /newsletter heading before JavaScript — 2026-10-29

- **Problem:** the email-code sign-up and newsletter endpoints answered every visitor with one sentence in both languages, and the onboarding page, the newsletter page and the footer signup box show that text as written. An Arabic visitor who typed a wrong code read "الرمز غير صحيح أو انتهت صلاحيته. Invalid or expired code."; an English visitor read the Arabic first. The same applied to "wait a minute before resending", "email already verified", "mail unavailable", the registration and image-upload refusals on `/onboarding`, and invalid newsletter confirm/unsubscribe links. Two messages put English first and Arabic second, and one ("Use profile settings after approval") did not say why the upload was refused.
- **Fix:** 18 messages move to `lang/{ar,en}/messages.php` (`messages.registration.*`, `messages.newsletter.*`) and follow `X-Locale`, like the validation messages fixed on 26 October. The copy now says what to do next ("Request a new code and try again", "Sign in instead, or reset your password"). Status codes, rate limits, OTP rules and email content are unchanged; the EO Accelerator notices and the member-access middleware are not touched.
- **Tests:** `RegistrationMessageLocaleTest` (Arabic/English key parity with no mixed-language copy, a guard against Arabic+English strings in the five changed files, sign-up, wrong code, resend wait, email verified, newsletter subscribe and invalid-link replies in both languages). All six fail on the previous code.
- **`/newsletter` server HTML:** the nightly QA crawl found that the page sent no layout and no `<h1>` before JavaScript, only "…". The whole page sat inside the `Suspense` boundary that `useSearchParams()` needs, so Next.js prerendered only its fallback. The header, footer, heading and explanation now render on the server; only the confirm/unsubscribe button waits for the link's query string, with a "Loading…" fallback in the visitor's language. The `newsletter-page` tests fail on the previous code.
- No data, deployment or hosting change.

## Protected public-directory contract reconciliation — 2026-10-28

- Correct the company contract regression introduced with the founder-data safeguards: bilingual imported-company checks once again fetch a real detail response, and company-nested founders omit `scorecard` while standalone founder responses retain the documented redacted `scorecard: null` shape.
- Align the Arabic `/api` founder and company notes with the enforced 24-record page limit; add a regression test so the reference page cannot silently drift back to 100.
- Reconcile current documentation with the checked-in **169 founders / 95 companies / 56 stories**, OpenAPI 1.5.0, public API throttling/redaction and the remaining Hostinger edge/deployment work. No review dates, moderation flags, accounts or production records changed.
- CI run 296 passed frontend production/browser/accessibility checks, the standalone Node 22 / pnpm 11.24.0 hosting build, production guardrails and 277 Laravel tests on PHP 8.3, 8.4 and 8.5. This proves the merged source, not a Hostinger deployment or database import.
- A post-merge public read reached `/` and `/eoa`; the homepage displayed all 169 editorial profiles. This confirms visible bundled-content parity only, not the active hosting SHA, backend/OpenAPI release or a production database import.

## 404, error and loading screens in both languages — 2026-10-28

- **Problem:** the app-wide screens ignored the visitor's language. The 404 page was Arabic-only, so English visitors got "الصفحة غير موجودة" inside an English header and footer, and its icons used `ml-2`, which puts the gap on the wrong side in English. The unexpected-error screen was English-only ("Something went wrong", "Try Again", "Go Home"), had no `lang`/`dir`, used `mr-2` icon spacing in Arabic, and said "Our team has been notified", although no error reporting is wired up. Its "Try Again" button called `reset()`, which in Next.js 16.4 only re-renders the same failed result; `retry()` re-fetches the segment. The loading screen read "Loading…" in Arabic, and the toast region and close button were announced as "Notifications" and "Dismiss notification" to Arabic screen readers.
- **Fix:** new `lib/system-screens` holds the copy for these screens in Arabic and English. The 404, error and loading screens and the toast labels follow the selected language. The error screen uses `retry()`, sets `lang`/`dir`, uses RTL-safe `me-2` spacing, drops the "team has been notified" claim, adds a contact link, and shows the error ID left-to-right only when the server supplies one.
- **Tests:** `system-screens` tests (copy parity, Arabic copy in Arabic, no "notified" claim, error ID handling, no fixed English or Arabic text in the four components, `retry()` instead of `reset()`, no physical icon margins). Two of the five fail on the previous code.
- **Checks:** `npm run verify` green before and after (202 frontend, 275 backend tests). Full QA crawl before the change: 386 visits, 0 problems; after it, with a missing URL added: 390 visits, 0 problems. In a browser at 390px and 1366px the 404 page shows Arabic RTL or English LTR copy to match the selected language, with no horizontal overflow or page errors.
- No API, data, deployment or hosting change.

## Member settings in Arabic — 2026-10-27

- **Problem:** `/dashboard/settings` was English-only in both languages: "Account Settings", "Display Name", "Save Settings", and every preference toggle showed its API key with spaces ("new match suggestions", "show email to matches", "discoverable for matching"). The page had no `<h1>`. The API answered a wrong current password with English text in Arabic, and Arabic field errors named the request key ("حقل account.name مطلوب."); in English they read "The account.name field is required.". Elsewhere in the dashboard, the sidebar and the accelerator workspace header showed "EO Riyadh Accelerator" in Arabic, the loader logo alt text was English, and the tag "remove" buttons on the profile page were announced as "Remove …" to Arabic screen readers.
- **Fix:** new `lib/member-settings` holds the page copy and a written Arabic and English label for each of the 13 stored preferences. The page now has an `<h1>`, `<h2>` section titles, a note that the password fields can stay empty, `autocomplete` hints and `dir="ltr"` on the email field, and an RTL-safe icon margin. The settings API takes field names and the wrong-password message from `lang/{ar,en}/messages.php` (`messages.validation.settings.*`). The dashboard sidebar marks the current page with `aria-current`, and its accelerator link closes the mobile menu like the other links. Labels describe each stored preference only; no new behaviour was added.
- **Tests:** `member-settings` tests (the label list matches `UserSetting::defaults()`, every preference has Arabic and English labels, copy parity, no raw keys or English literals in the settings page or accelerator link). `MemberSettingsLocaleTest` checks the wrong-password message and field names in both languages; both tests fail on the previous code.
- **Checks:** `npm run verify` green (197 frontend, 275 backend tests). The full QA crawl before the change found 0 problems in 386 visits. After the change, the dashboard re-crawl found 0 problems in 56 member and admin visits. In a browser, as a seeded member, Arabic and English at 390px and 1366px: translated labels, no horizontal overflow, no page errors, and the wrong-password error shown in the page language.
- **Owner decision:** of the 13 preferences on this page, only "Program application updates" (`program_updates`) changes anything. The other 12 are saved but not read by the API: directory, matching and email visibility, and the other notification types. Decide whether to apply them or hide them until they work.

## Verified Ghanem content and live-count reconciliation — 2026-10-26

- Add sourced bilingual editorial profiles for Ghanem co-founders Saleh Waheed Al-Ghamdi and Amr Essam, plus one original bilingual brief on the 24 October pre-seed extension. The company release identifies the founders, the $1.5 million extension and the $8.6 million combined round; funding and company-reported operational metrics are not treated as earned revenue.
- Repository totals are **165 founders, 92 company groups and 53 news briefs**, with matched frontend/backend snapshots and no changes to startup revenue eligibility, accounts, memberships or moderation state.
- Independent public checks now show 163 homepage profiles, two fewer than repository source. Production revision parity, backend deployment and founder/news database imports remain separate release work; no live deployment or import is claimed here.

## Arabic API validation messages — 2026-10-26

- **Problem:** the frontend sends `X-Locale: ar` and shows the API's field errors as written (`/apply`, `/contact`, dashboard profile, company and settings, password recovery). The backend had no `lang/ar/validation.php`, so Arabic visitors got Laravel's English defaults, e.g. "The message field must not be greater than 3000 characters." or "The company website field must be a valid URL." next to Arabic labels. The custom messages in the application, contact and introduction requests were hard-coded English, and the program application request was hard-coded Arabic, so English members applying to a program were told "يرجى كتابة 20 حرفًا على الأقل…".
- **Fix:** add `backend/lang/ar/validation.php` with Arabic messages for every framework rule and Arabic names for the fields used by public, member and account forms ("حقل الرسالة", "حقل موقع الشركة"). Move the four requests' custom messages into `lang/{ar,en}/messages.php` (`messages.validation.*`) so each follows the request language; the introduction messages now read as product copy instead of internal route wording. English generic messages are unchanged.
- **Tests:** `ValidationLocaleTest` (every English framework rule has an Arabic message; generic and form-specific messages in Arabic and English for contact and membership applications; program application motivation in both languages). All four tests fail on the previous code.
- No frontend, data, deployment or hosting change.

## Search and social metadata — 2026-10-25

- Replace SVG social preview references with a branded 1200×630 PNG generated at build time. Open Graph and X cards share the same crawlable image for Meta, WhatsApp, LinkedIn and other consumers.
- Add Organization/WebSite JSON-LD with stable identifiers and the existing public brand identity; do not invent reviews, contact data, memberships or partnerships.
- Add public company profile URLs to the live-data sitemap using the same bounded pagination and safe slug checks as founders/news.
- Support optional Google, Bing and Meta ownership verification tags through build environment settings and document post-release submission/preview checks. Preserve private-route noindex rules and the Hostinger deployment baseline.

## 2026-10-25 — Search visibility

- Give opportunity and EOA detail pages distinct metadata and canonical social URLs; align news metadata with default-language article content.
- Render anonymous public event/program content before JavaScript, handle missing records, and suppress indexing during API failures or for nonpublic programs.
- Expand sitemap coverage to companies, public events/programs and ecosystem records; filter publication/visibility state and use source modification dates.
- Add website/organization/breadcrumb structured data, a branded PNG sharing card, optional webmaster verification tokens and crawlable noindex auth pages.
- Add regression tests and CI checks against production HTML while preserving Hostinger runtime packaging. See `docs/SEO.md` for verification and release requirements.


## Verified SDM/CNTXT content and live-count reconciliation — 2026-10-25

- Add four sourced bilingual editorial profiles: Selwa Al-Hazzaa and Naif Al-Obaidallah of SDM, plus Mohammad Abu Sheikh and Hassan Abu Sheikh of CNTXT AI. Stable founder roles are used where current executive-title sources conflict; no membership, patient-outcome, approval or revenue claim is inferred.
- Add three original bilingual briefs on CNTXT AI's US office, the Saudi industrial-ideas programme and SDM's LBS MENA competition placement. Prize-pool and prospective hiring figures remain qualified. Repository totals are **163 founders, 91 company groups and 52 news briefs**, with matched frontend/backend snapshots.
- Production monitoring is green, but the public homepage still renders 159 editorial profiles. The active frontend revision, four-profile deployment delta and production database imports remain separate release work; no live import or deployment is claimed here.

## Arabic dates: Gregorian calendar and Western digits everywhere — 2026-10-25

- **Problem:** Arabic dates were formatted with five different locale tags. More than 20 places used a bare `ar-SA`. Where no calendar option was passed (member events, programs and messages, the admin pages, the accelerator workspaces, founder activation), that leaves the calendar to the browser: Safari and older engines default `ar-SA` to the Umm al-Qura (Hijri) calendar, so the same date could read as Hijri on an iPhone and Gregorian on Chrome. Other places pinned the calendar but printed Arabic-Indic digits, so `/news` showed "24" and "13" stories next to "٢٢ أكتوبر ٢٠٢٦", and `/events` showed "الأسبوع 3 من ٢٦". On the member events page the date badge took its day number from the browser's own time zone and its month from `ar-SA`, so a visitor outside Saudi Arabia (or in Safari) could see a day and month that do not belong together; event and session times there were also shown in the browser's time zone with no label.
- **Fix:** new `lib/date-locale` with one Arabic tag, `ar-SA-u-ca-gregory-nu-latn` (Gregorian, Western digits, the form `/programs/[slug]` and event registration already used). News, event cards, the founder calendar, the member dashboard (home, events, programs, messages, introductions), opportunities, the accelerator application and review workspaces, founder activation and the admin pages now use it. Member event dates and times, and program session times, are shown in Riyadh time like the rest of the site, labelled "بتوقيت الرياض". The founder calendar's own Arabic copy ("26 أسبوعًا", "13 ورشة", "90 يومًا") now uses Western digits to match its dates. The EO Riyadh Accelerator pages keep Arabic-Indic digits, because their Arabic copy is written that way ("٦ أشهر"), but their calendar is now pinned to Gregorian too (the date on the applicant's application page used bare `ar-SA`).
- **QA crawl:** the full crawl flagged `/news` in English because the headline "…launches two-week programme…" wraps at its hyphen. That is a normal line break, not a squeezed button; the crawl's word-break check now measures the parts on either side of a hyphen, dash or slash separately and still catches a word split letter by letter.
- **Tests:** `date-locale` tests (the Arabic tag resolves to Gregorian with Latin digits, news and calendar dates in Arabic, EO Accelerator dates stay Gregorian with Arabic-Indic digits and use Riyadh time, and a guard that fails if any source file formats dates with a bare `ar-SA` tag again).
- **Checks:** see the pull request for `npm run verify`, crawl and browser results. No API, data, deployment or hosting change.

## Reconcile repository content and production recovery status — 2026-10-24

- Update the current source totals to **159 founder profiles, 89 company groups and 49 news briefs**, matching the synchronized catalogs and content-review output. This is repository content, not a production import or a membership claim.
- Record that the scheduled production monitor passes all six probes again and that the public homepage and Accelerator page are reachable. Keep the active Hostinger revision and production database imports explicitly unverified; healthy routes do not prove that the latest `main` or catalog is deployed.
- Replace incident-era next actions with revision-parity, environment and import verification. No application behavior, hosting configuration, moderation flag, account or production record changes in this documentation update.

## Opportunities: say why "Connect & apply" did not open — 2026-10-24

- **Problem:** on `/opportunities/{slug}`, every refusal from the connect API showed the same text: "Complete registration, activate your membership and finish your profile", with links to the profile and the membership application. A member whose email was not verified was sent to apply for membership again; a member whose profile was still under review was told to complete it; a throttled request (429) and an unknown slug (404) said "Unable to connect. Please try again." On API-directory records (`LegacyOpportunityDetails`), any refusal, including a closed intake (409), replaced the whole record with "Complete registration…" and a "Retry" button that only reloaded the list. A pending profile that already had its bio, sector and location got 422 "complete your profile" instead of being told it was under review.
- **Fix:** the connect endpoint now returns a `reason` with its own refusals (`profile_pending`, `profile_inactive`, `profile_incomplete`) and checks profile status before profile details; the member-access middleware adds the same `reason` to its existing "profile must be active" refusal, so a claimed directory profile under review is not told to ask for reactivation. New `opportunity-connect` helper turns the status and reason into one next step in Arabic and English: confirm your email, apply for membership, add bio/sector/location, profile under review, profile inactive (contact us), intake closed, no longer available, too many attempts, or try again. Both opportunity pages use it; the message follows a language switch. On API-directory records the message sits under the apply button, the record stays visible, and the button is disabled while connecting. Access rules are unchanged: the same accounts are allowed and refused.
- **Tests:** `opportunity-connect` tests (each status/reason, the three middleware 403s told apart (also before the signed-in user has loaded), both languages, internal links only, unverified members are not sent to `/apply`); `OpportunityAccessTest` checks the `reason` codes and that a pending profile is reported as pending, with and without an approved application (fails on the previous controller). The QA crawl now also visits `/opportunities/stv-ai-fund`.
- **Checks:** `npm run verify` green; full QA crawl before the change 382 visits as visitor and admin, 0 problems; after it `/opportunities` with visitor, member and admin, 0 problems. Browser check signed in as a verified member with a pending profile, a member with an incomplete profile and an unverified member, Arabic and English at 390px and 1366px: each sees its own message and link, no horizontal overflow, no page errors.
- **Not done (owner's call):** members have no way to request a new verification email with Wosool wording. The only resend endpoint sends the EO Accelerator email ("before you start your EO Riyadh Accelerator application"), so the unverified-member message points to the contact page instead.

## Public copy cleanup and verified content refresh — 2026-10-23

- Remove public source-collection, review-process and repeated editorial notes in Arabic and English, including the requested founder/news phrases. Preserve useful company facts, source links, credits and actual membership states. Add the public-copy rule to AGENTS.md.
- Add INVE founder Abdulrahman Alabdulkarim and theQA co-founders Ahmad Al Ebrahim and Hussain Al-Nashabah, plus bilingual news briefs on INVE, Ziina and theQA published on 21–22 October. Keep frontend/backend catalog parity and update import-contract counts.
- Expand the existing weekly founder automation to daily news and founder research. Repository data totals: 153 founders, 85 companies, 45 briefs. Hostinger runtime packaging and build configuration remain unchanged.
- Source evidence and production import requirements: [content refresh](docs/CONTENT-REFRESH-2026-10-23.md).

## Enforce Hostinger release configuration and asset delivery — 2026-10-23

- The default frontend build previously skipped the production preflight, allowing a successful artifact with localhost API rewrites. Release builds now load Next.js production environment files and require separate non-loopback HTTPS origins and explicitly disabled demo data before webpack starts. Local previews use the explicit `build:local` command with separate loopback origins.
- Pin pnpm 11.24.0 in the root and frontend package manifests, matching the standalone Hostinger CI job. Preserve native build approvals, webpack and one-worker limits.
- Extend runtime smoke checks beyond HTTP 200: require actual Wosool/Accelerator content and fetch all linked Next.js JavaScript/CSS, rejecting missing, redirected, empty or incorrectly typed assets.
- Add environment/asset regressions, check the real build entry point fails on missing configuration, and compile Laravel deployment caches in the PHP CI matrix. Update production environment examples, exact hPanel settings and local setup instructions; remove production-ambiguous demo account instructions.
- Hostinger account tools and local PHP are unavailable in this review session; local npm downloads are denied by network policy. Frontend checks use an existing installation with the identical lockfile; clean installs, backend tests, audits and caches are covered by GitHub CI. Live runtime logs, deployed revision, mail/queue checks and production recovery remain host-side verification steps.

## Diagnose hosted frontend HTTP 500 responses — 2026-10-23

- Production monitoring confirmed a frontend-only runtime incident: `wosool.org/health`, `/` and `/eoa` return HTTP 500 while direct Laravel liveness/readiness and the same-origin API proxy pass. This does not establish the active frontend revision or the runtime exception.
- The standalone Node 22 / pnpm hosting gate now starts the built archive through its real `pnpm run start` command and requires `/health`, `/` and `/eoa` to respond successfully. This closes the gap between a completed build and a bootable Next.js artifact.
- Failed public probes now include validated Hostinger CDN request/cache identifiers when supplied, without logging response bodies. These IDs can be matched to provider runtime logs; malformed header values are discarded to prevent log injection.
- **Checks:** repository content review reports 150 founders, 83 companies and 42 stories, with zero integrity problems and zero reviews due. Live hosting recovery remains blocked on the current deployment's Hostinger runtime log and redeploy controls; no frontend deployment or production import is claimed.

## Next.js security patch and bilingual program pages — 2026-10-23

- **Security:** `npm audit` reported a critical advisory range for `next` 16.0.0–16.4.0 (GHSA-2464-fhr4-w9xw image-optimizer RCE with SVGs, GHSA-673q-mjm6-r5xr `use cache` RCE, GHSA-p3m5-59mp-jv5r Server Actions DoS). Bumped `next` to the 16.4.2 patch release in `frontend/package.json`, the npm lock and both pnpm locks (pnpm 11.24.0, `--frozen-lockfile` checked for the workspace and a standalone frontend copy). `npm audit --omit=dev` now reports 0 vulnerabilities. No other dependency changed. Production needs a Hostinger rebuild to pick this up.
- **Problem (`/programs/[slug]`):** the program page was Arabic-only. In English every heading, button, status and message stayed Arabic, dates used `ar-SA` (Hijri calendar), and badges showed stored codes ("growth", "cohort-based", "workshop"). Visitors got an enabled "قدّم الآن" button that opened the form and then failed, because applying needs a member account. Members who had withdrawn or been rejected were offered the form again though the API refuses a second application, and a passed deadline was not checked. The EO Riyadh Accelerator page offered the generic form, which the API rejects with 409.
- **Fix:** new `program-detail` helper with Arabic and English page copy, words for lifecycle, format, session type and language codes (admin free text is shown as written), and Gregorian Riyadh-time dates with Western digits. The join card follows the API's rules: visitors go to sign in and come back to the program, a member with any application sees its status (same wording as the dashboard), closed/finished/past-deadline programs say so, and the accelerator points to `/eoa/apply` (or to `/dashboard/eoa` for a member who has already applied). Added an "All programs" link, a real heading for "not found", `dir="auto"` on admin-entered text so English descriptions read correctly in the Arabic layout, names for the form fields, and a 20-character check on the required answer to match the API. The sticky join card is sticky only on desktop. Admin-entered program text is still shown in the language it was entered in; programs have no Arabic columns.
- **Tests:** `program-detail` tests (copy parity, code labels in both languages, dates, visitor sign-in link, one-application/closed/deadline/invite rules, accelerator link). The QA crawl now also visits `/programs/founder-circles`.
- **Checks:** `npm run verify` green (frontend 171, backend 263 / 2,208 assertions); QA crawl before the change 378 visits as visitor and admin, 0 problems; full crawl after it as visitor, member and admin 460 visits, 0 problems; browser check at 390px and 1366px in Arabic and English with no horizontal overflow; signed-out "Apply now" → sign in → back on the program → form (no serious axe findings) → application sent and shown as "Under review".
- **Local setup note:** this sandbox has PHP 8.3.6, below the new `check-php-runtime.php` floor, so backend dependencies were installed locally with `--no-scripts --ignore-platform-req=php` for testing only. CI and hosting keep the gate.

## Bound shared-host build concurrency — 2026-10-22

- The next hosting attempt at `b7ad796` passed installation, webpack and TypeScript, but aborted while collecting page data with 63 workers: Tokio could not spawn threads (`EAGAIN` / `SIGABRT`).
- Cap Next.js page workers at one and run both build entry points through a Node launcher with one Tokio worker and one Rayon worker per native pool, set before Next/SWC initializes. Retain webpack, route-cache cleanup and normal runtime startup.
- Extend standalone pnpm CI to exercise a simulated 63-worker default and require one-worker page collection/generation. Node 22, pnpm, dependencies, lockfiles and production data are unchanged. Hostinger publish/activation still requires verification.

## Default hosting build uses webpack — 2026-10-22

- The reported Hostinger build at `82a6496` installed dependencies successfully but ran the default `next build`, then timed out during Turbopack compilation. The existing `build:webpack` alias was not being used by hosting.
- Set the default frontend build to `next build --webpack`, so the host's existing `pnpm run build` command selects webpack. Keep the route-cache cleanup and explicit webpack alias.
- Match the hosting install CI job to Node 22 / pnpm 11.24.0 and test the exact default build command in an isolated frontend archive. Dependency versions, lockfiles and application data are unchanged. Live hosting rebuild verification is a separate release step.

## Standalone frontend pnpm install — 2026-10-22

- Reproduced `ERR_PNPM_IGNORED_BUILDS` when installing a frontend-only copy: the repository-root approval file is absent from that build input.
- Ran `pnpm approve-builds esbuild unrs-resolver` locally and committed the resulting `frontend/pnpm-workspace.yaml`, plus a standalone pnpm lockfile imported from the frontend npm lock. Both deployment layouts use `allowBuilds`; Node 22 and pnpm are unchanged.
- Added a CI gate that installs an isolated frontend archive with a fresh store and checks the native TypeScript loader and lint resolver. Hosting redeployment and live verification remain separate operations.

## Homepage founder discovery and pnpm install approvals — 2026-10-22

- The homepage's editorial founder spotlight is now a permanent, labeled collection rather than an outage fallback. It draws a fresh Saudi-first 36-card mix on each mount and offers a shuffle button. Search, regional/sector filters and the complete paginated grid remain available; directory ordering stays stable. Current live public profiles use the community-only API filter, appear separately, and matching slugs are excluded from the spotlight. Language changes clear translated sector selections and reset grid pagination while retaining the visit mix.
- Homepage founder requests now retrieve every page (100 per page, bounded to 20 pages), deduplicate slugs and reject partial pagination failures. Authoritative client errors clear previously loaded live founders. Founder scorecards now display available sourced company traction alongside biographies, role, company, sector, location, website and evidence.
- Added six bilingual sourced profiles: Hassan Albalawi (WakeCap), Jad Antoun (Huspy), Mohamed Al Fayed (grubtech), Brian Chesky, Nathan Blecharczyk and Joe Gebbia (Airbnb). Five portraits come from official company or investor pages. All three founder catalogs enter integrity checks and additive imports: 150 founders / 83 company groups. No revenue qualification or membership is inferred.
- Added `pnpm-workspace.yaml` with only `esbuild` and `unrs-resolver` approved to run install scripts, plus the imported pnpm lockfile. Frozen installs pass with Node 22; existing npm locks support the established CI pipeline. Added pnpm install/native-tool and bilingual/mobile homepage browser gates. [Sources and release boundaries](docs/research/HOME-FOUNDER-DISCOVERY-2026-10-22.md).

## Programs page in Arabic — 2026-10-22

- **Company API reference:** after #80 and #70 merged, `main` CI failed because the `listCompanies` and `getCompany` operations had no Arabic copy on `/api`. This branch added it; `main` has since fixed it separately (c5fa704), and the merge keeps that wording.
- **Problem:** on `/programs` in Arabic, the filter chips showed stored codes ("circles", "onboarding", "growth"), stage tags showed "seed", "pre-seed", "series-a", and durations read "weeks 2" because the English text flipped in right-to-left layout. The EO Riyadh Accelerator card showed its English name and tagline. The Arabic overlay for programs was keyed by old demo ids (`p1`…) that never match API records, so it never applied. In English, chips and tags were lower-case codes, and the category icons never matched (the icon table used "Onboarding", the API sends "onboarding"), so every card had the generic icon.
- **Fix:** new `program-labels` helper: category and stage codes become words in both languages (stages use the application form's wording), durations like "6 weeks" / "12 months" become "6 أسابيع" / "12 شهرًا" with correct Arabic number agreement, and anything an admin typed in another form is shown as written. The accelerator installed by `eoa:install` gets its Arabic name, "مسرّعة EO الرياض", and a one-line description based on the `/eoa` page, only while its name and description are still the installer's English defaults; an administrator's edit is always shown. No Arabic is made up for admin-created program names, descriptions or benefits; those stay as entered until programs have Arabic fields. Filtering now uses the stored code, chips have `aria-pressed`, and the card icons match their category.
- **Tests:** new `program-labels` tests (category and stage labels in both languages, Arabic text from the admin kept, duration agreement for 1, 2, 3–10 and 11+, free text unchanged, accelerator Arabic name, edited accelerator title and description shown as saved, admin text untouched, filter code kept).
- **Checks:** `npm run verify` green (frontend 155, backend 254 / 1,996 assertions); QA crawl before the change 378 visits as visitor and admin plus 78 as member, 0 problems; `/programs` after the change 4 visits, 0 problems; browser check at 390px and 1366px in Arabic and English, and the "النمو" chip narrows the list to the two growth programs. No migration or data change.
- **Not done (owner's call):** `/programs/[slug]` is Arabic-only (headings, labels and messages have no English), and programs have no Arabic columns, so admin-entered program text can only be in one language.

## Revenue-qualified startup API contract — 2026-10-22

- OpenAPI document 1.4.0 adds typed startup-directory responses: 40 record properties, compact pagination, bilingual sector facets, active-website verification, social/asset provenance, ecosystem relationships and revenue evidence with its exact period. Reported revenue/ARR remains distinct from financial-statement sources; neither classification promises an audit, program approval, partnership or Wosool membership.
- Added four frontend and four Laravel contract tests covering all eight eligible imports in both locales, filters, empty/out-of-range pages, 422 errors and deliberate eligibility/private-field drift. Existing controller behavior and all records, moderation flags, accounts and review dates are unchanged.
- Re-opened the available company, investor and program sources. No candidate qualified: Misk omits Swarm's reporting year; The Garage supplies only generic sales eligibility; Impact46 and Lamarka evidence concerns investment; CODE/GITEX failed and Monsha'at/Multiverse/Falak timed out without bypass attempts. [Checks, evidence boundaries and release steps](docs/API-STARTUP-CONTRACT-2026-10-22.md).

## Member dashboard shows your own events and applications — 2026-10-21

- **Problem:** the "Coming up" panel on `/dashboard` (Arabic heading "في جدولك القادم", "on your upcoming schedule") listed the next three public events for every member, whether or not they had registered, and never said whether a place was confirmed, awaiting approval or waitlisted. The programs panel only suggested programs, so a member could not see the status of an application from the home page, and was shown programs they had already applied to. The API already returned `upcoming_rsvps` and `program_applications`, but nothing used them, and `upcoming_rsvps` also included places the member had cancelled or been refused, and events that had already finished.
- **Fix:** `upcoming_rsvps` now lists only places the member still holds (not cancelled, refused or no-show) at events that have not ended, each with its `rsvp_status`. The dashboard shows those events first with a status label (Place confirmed, Awaiting approval, On the waitlist), then "Upcoming community events" without repeating ones the member already joined. The programs panel shows "Your applications" with their status (Submitted, Under review, More information needed, Accepted, Not accepted, Draft, not sent…) and suggests only programs the member has not applied to; an EO Riyadh Accelerator application links to `/dashboard/eoa`. The raw category code ("circles", "fundraising") above suggested programs is gone. Arabic and English throughout.
- **Accessibility (member pages):** running the QA crawl as a member (earlier runs covered visitors and admins) found serious axe findings on member pages, fixed here. The dashboard language button's name now includes its visible "AR"/"EN" text (every member page at desktop width). The community sector filter has a label; the post composer fields have names. Scorecard metric values and their notes (emerald/amber 3.2–3.7:1) and the "Strategic Control Panel" label (2.9:1) now meet 4.5:1, and both update boxes have names. The introductions credit badge on `/dashboard/matches` (3.8:1) is now readable.
- **Admin event registrations:** at 1366px the Approve / Reject / Waitlist buttons on `/admin/events/{id}` were squeezed to one letter per line once an event had a registration. The buttons now keep their width and the table scrolls sideways.
- **Tests:** three new `MemberDashboardTest` cases (only held places, in status order and with their status; an event in progress stays until it ends; applications are the member's own) — the first two fail on the previous controller. New `dashboard-home` tests (own events first, no duplicate suggestions, community events never shown as the member's, status labels in both languages, unknown states never shown as raw codes in Arabic, applied programs not re-suggested, accelerator link).
- **Checks:** `npm run verify` green (frontend 147, backend 248 / 1,931 assertions); QA crawl before the change 378 visits as visitor and admin, 0 problems; full crawl after the change as visitor, member and admin 456 visits, 2 problems (the admin buttons above), then `/dashboard` and `/admin/events` routes after the fixes 64 visits, 0 problems; browser check of the new panels at 390px and 1366px in Arabic and English, no horizontal overflow. No migration or data change.

## Accessibility pass and axe-core gate — 2026-10-20

- **Problem:** an axe-core audit (WCAG 2.1 A/AA) of every route, Arabic and English, 390px and 1366px, failed on all 378 crawl visits. Every page had a notifications container with an `aria-label` but no role. Small grey labels (`--text-subtle`, #85889b) on founder and company cards, the contact form and admin lists measured 3.2–3.5:1 against the required 4.5:1. Gold section labels and sponsor links (#C9A84C) measured 2.1–2.3:1 on white. Edit, delete and website icons in the admin tables (companies, events, news, programs, sponsors) had no accessible name. Calendar day buttons, the EOA password-recovery logo link and several labelled `<div>`s exposed names that screen readers ignore or that differed from the visible text. The `/api` code sample could not be scrolled with the keyboard, and EOA footer links were told apart from the text by colour alone.
- **Fix:** `--text-subtle` is now #6b6e82 (4.5:1 on `--surface-soft`, 5:1 on white). Gold text on light backgrounds uses #86691a (4.7–5.2:1); the gold on dark sections is unchanged. Icon buttons and links have names in the page's language; labelled groups, carousels and the toast area have roles; calendar days read their full date and activities from screen-reader text; the code sample is focusable; EOA footer links are underlined; admin metadata text moved from gray-400 to gray-500; admin sidebar headings from 45% to 70% white. No copy, data or layout changes.
- **Guard:** `npm run qa:crawl` now runs axe-core on every visit and fails on serious or critical WCAG 2.1 A/AA findings (`QA_AXE=0` skips it). New `npm run test:a11y:browser` runs the same check on all public pages against the built site with the API blocked, and is a required step in the frontend CI job. `axe-core` is now a direct dev dependency (it was already installed through the ESLint config).
- **Also:** merged `main` (#78, #79) into this branch; the only conflict was `CHANGELOG.md`, both sides kept.

## Standalone company field contract — 2026-10-21

- OpenAPI document 1.3.0 adds typed standalone company list/detail routes: 24 detail fields, 25 list fields, 33-field active-public founder relationships, pagination and JSON 404s. Existing filters and backend response fields remain unchanged.
- Fixed `founders_count` to apply the same active/public visibility rules as the returned `founders` array. Private, inactive and deleted founder relationships no longer affect the anonymous count. Added four frontend and six Laravel tests covering the 79-company import, both locales, visibility/deletion, filters, pagination, database year formats and deliberate nested contact leaks.
- All 22 live company responses passed the corrected contract locally. No content, moderation, account, source-review date or production database record changed. The Garage program page, Impact46's Jahez investment announcement and Monsha'at program reporting did not qualify a new revenue record. [Checks and release boundaries](docs/API-COMPANY-CONTRACT-2026-10-21.md).

## Anonymous founder field contract — 2026-10-19

- Follow-up document 1.2.1 corrects company `founded_year` compatibility: the uncast database value can serialize as a four-digit string in production or an integer in SQLite. The full live 29-founder check caught 13 string-year responses missed by the initial one-record sample. Added regression coverage accepting both observed representations without coercion, while rejecting arbitrary strings and invalid types. No backend runtime or data changes.
- OpenAPI document 1.2.0 adds schemas for the 35-field anonymous founder response, nested public company relationships, nullable account/scorecard data, pagination and JSON 404 errors. Existing routes and operation IDs remain unchanged. Removed the unsupported founder-query 422 promise; controller behavior is unchanged.
- Added four frontend tests and seven Laravel contract tests covering both imported catalogs in both locales, claimed versus unclaimed profiles, visibility/deletion, pagination limits, computed scorecard fields and deliberate field/contact leaks. Legacy scorecard log internals remain explicitly untyped, not privacy-certified.
- No content, review dates, moderation, accounts, invitations, runtime backend code or production imports changed. The Garage eligibility page and Amplifai funding announcement did not qualify additional revenue records. [Source checks, test scope and hosting blocker](docs/API-FOUNDER-CONTRACT-2026-10-19.md).

## Admin inbox for contact messages — 2026-10-19

- **Problem:** messages from `/contact` were saved and emailed to the team, but nothing in the admin showed them. The team alert's "Open in admin" button went to the overview page, and if the alert email was missed or failed to send, the message could only be found in the database. The `responded_at`/`responded_by` columns existed but nothing used them. The team alert also named categories differently from the form ("General enquiry", "Office hours" instead of "General question", "Time with the team"), and the FAQ sent people to an "Office hours" choice that the form doesn't offer.
- **Fix:** new **Contact messages** page at `/admin/messages` (Arabic and English): waiting/answered/all counts and filters, a category filter, the full message, a "Reply by email" link with `Re: <subject>`, and "Mark answered"/"Reopen", which record who answered and when. New admin-only endpoints `GET /api/v1/admin/contact-messages` and `PATCH /api/v1/admin/contact-messages/{id}`; the sender's IP address is never returned, and the audit log stores only the status change, not the message. Category labels now live in one place (`ContactMessage::CATEGORIES`), shared by validation, the team alert and the inbox. The team alert button opens the inbox. The FAQ uses the form's wording, and "Partnership" on the contact form no longer shares the "Founder support" icon.
- **Tests:** `AdminContactInboxTest` (admin-only access, IP hidden, filters, form labels and inbox link in the team alert, answer/reopen keeps the first answer time, audit log without the message body); `contact-inbox` tests (filter params, reply link encoding and header-injection guard, form/inbox/API category labels stay identical).
- **Also:** merged `main` into this branch; the conflicting startup-directory changes were combined, keeping both the Arabic reporting periods and the stricter revenue gates, with an Arabic period for Huspy's updated record.
- **Checks:** `npm run verify` green (frontend 135, backend 238 / 1,834 assertions); full QA crawl before the change 372 visits, 0 problems; admin + `/contact` + `/faq` crawl after it 42 visits, 0 problems; browser check of `/admin/messages` at 390px and 1366px in Arabic and English, including marking a message answered. No migration is needed.

## Founder region filter keeps its selection — 2026-10-18

- **Problem:** on `/founders`, choosing a region chip (Saudi Arabia, GCC, MENA…) and then typing in the search box or changing a dropdown silently put the region back to "All", because the founder list is rebuilt on every filter change and the region lived inside it. "Clear filters" on the home page did not reset the region either, the sector list offered sectors that do not exist in the chosen region (so a click could empty the list with no visible reason), and Arabic counts read "144 ملفات مؤسسين" / "من 5 ملفًا".
- **Fix:** `/founders` now keeps the region with its other filters, and "Clear filters" resets it. The sector list follows the selected region and a sector that is not in the new region is cleared. A region chip stays visible while selected even if the search leaves it empty. Arabic counts agree with the number (ملف واحد، ملفان، 3 ملفات، 144 ملفًا); English uses "1 profile". The empty message now mentions the region.
- **Tests:** new `founder-filters` tests (region mapping, combined filters, sector options per region, chip counts, Arabic number agreement, every spotlight region has sectors in both languages).
- **Checks:** `npm run verify` green (frontend 132, backend 232 / 1,743 assertions); QA crawl 372 visits as visitor and admin in Arabic and English at 390px and 1366px, 0 problems; browser check at 390px in Arabic and English: the GCC chip survives a search and is reset by "Clear filters".

## Revenue eligibility correction — 2026-10-18

- Retained Swarm Robotics and Huspy as pending research records after re-reading their primary evidence. Misk's annual revenue testimonial omits the year; Huspy's cited announcement does not give a specific revenue/ARR result and reporting period. Funding and GMV are not substitutes. Eight of 14 startup records remain eligible in a fresh import; the broader founder catalogs are unchanged.
- The startup API now excludes absent, null or empty revenue source URLs and periods before computing facets, counts and pagination. Human source review remains necessary for the meaning of a nonempty period. Added regression coverage for these gates and for pending records staying out of search/source filters without deleting records or changing moderation.
- Only the reviewed revenue evidence and Misk/Falak registry dates advance. Whole-profile, website, founder and image verification dates remain unchanged. Production corrections require the existing deployment/import workflow and review of newer editorial records. [Sources and release boundaries](docs/research/REVENUE-ELIGIBILITY-2026-10-18.md).

## Public news field contract — 2026-10-17

- OpenAPI document 1.1.0 adds named schemas for all 22 public news fields, translation variants, nullable editorial values, list/detail envelopes, Laravel pagination and JSON 404/422 errors. Existing paths, operation IDs, query parameters and backend behavior remain unchanged. Founder/startup record schemas remain explicitly incomplete; intermediary 429 bodies are not asserted.
- Added five frontend contract tests and seven Laravel feature tests validating real responses against the exported schemas with Ajv 2020-12 and format validation. Tests cover imported bilingual content, manual stories, empty pages, visibility/deletion/future-date rules, invalid filters, legacy associative fields and deliberate schema/privacy regressions.
- Required backend CI installs the shared test validator. No records, review dates, imports or production configuration change. [Checks, dependency finding and deployment boundary](docs/API-NEWS-CONTRACT-2026-10-17.md).

## Full founder content-review coverage — 2026-10-17

- Fixed `content:check` and `content:review` omitting the 100-profile expansion. Both now inspect the original and expansion pairs, report 144 founders / 79 company groups / 42 stories, and include catalog provenance in the review queue.
- Added cross-catalog duplicate detection, unregistered founder-file guards, strict calendar review dates, primary-evidence inclusion and bilingual company/role validation. Invalid data yields actionable failures instead of silently passing or crashing; stale valid records remain a review queue rather than a publication decision.
- Added `content:test` to `npm run verify` and required CI, with regression coverage for omissions, malformed records, parity drift and exact 30-day deadlines. No runtime page, importer, source record, review date or moderation changes. [Verification and source-review scope](docs/research/CONTENT-COVERAGE-2026-10-17.md).

## Newsroom heading in the first page load — 2026-10-17

- **Problem:** `/news` reads its filters from the URL, and the whole page sat inside that Suspense boundary, so the server HTML contained only an empty block: no heading, introduction or filters until JavaScript ran. Search engines and slow phones saw a blank newsroom (the live site's `/news` has no `<h1>` in its HTML).
- **Fix:** the prerendered fallback is now the unfiltered newsroom itself, so the heading, introduction, region chips, search and sort are in the first HTML; URL filters (`?region=`, `?q=`, `?sort=`) still apply after hydration. While the first response loads, counts show "—" instead of "0". Stories still come from the API, with bundled snapshots only after an outage, as before.
- **QA crawl:** now also fails when a static public page has no `<h1>` in its server HTML. Account/application forms (login, register, password reset, email verification, apply) and record pages are excluded because they read the URL or load the record in the browser. Against the previous build the check flagged only `/news`.
- **Checks:** `npm run verify` green (frontend 120, backend 225 / 1,696 assertions); QA crawl 372 visits, 0 problems; `/news?region=saudi&sort=oldest` checked in the browser in Arabic and English at 390px and 1366px (filters applied, no hydration errors).

## API reference in Arabic — 2026-10-16

- **Problem:** on `/api` in Arabic, every endpoint card showed its description in English ("Service liveness", "Discover public founders", "Parameters: …"), and the kicker read "WOSOOL / DEVELOPERS". The list endpoints' notes on what is included and the `per_page` limits were not shown on the page in either language, only in the downloadable specification.
- **Fix:** endpoint cards now take their wording from a small Arabic copy table keyed by OpenAPI `operationId`; English cards keep the specification's wording. Each list endpoint also shows its note (public records only, `per_page` limits, revenue-evidence requirement), and the "Parameters" label and kicker are translated. Parameter names stay as code, left-to-right. The OpenAPI contract at `/api/openapi.json` is unchanged.
- **Tests:** new `api-reference` tests: every endpoint has Arabic copy (with a note wherever the contract has one), Arabic and English rows select the right wording, and parameter names match the contract.
- **Checks:** `npm run verify` green (frontend 114, backend 225); QA crawl 372 visits as visitor and admin in Arabic and English at 390px and 1366px, 0 problems; `/api` checked in the browser in Arabic and English at 390px and 1366px.

## Startup directory: Arabic reporting periods and program names — 2026-10-15

- **Problem:** on `/startups` in Arabic, each card's "Published revenue evidence" box showed the reporting period in English (for example "الفترة: Year ended 31 December 2024", "Annual revenue; year not specified by Misk"), and the program or investor that links a company to the ecosystem was shown by its English name (Misk, Impact46, LEAP, GITEX) even though the filter above already uses the Arabic names.
- **Fix:** every revenue record now has an Arabic reporting period (`period_ar`) and every ecosystem source an Arabic name (`label_ar`), translated from the existing sourced wording; no figures, sources or dates changed. Arabic cards use them, English cards are unchanged, and records imported before this change fall back to English. `directory:import` now rejects records without the Arabic fields. The public API keeps `period` and `label` as they were and adds the two fields.
- **Deploy:** run `php artisan directory:import` after deploying so existing directory records pick up the Arabic fields (records with a newer review date are left alone, as before).
- **Tests:** new `startup-directory` frontend tests (Arabic/English selection, fallback for older records, every data row bilingual) and a backend test that every public record returns Arabic period and program names.
- **Checks:** `npm run verify` green (frontend 106, backend 225); QA crawl 448 visits as visitor, member and admin in Arabic and English at 390px and 1366px, 0 problems; `/startups` checked in the browser in Arabic at 390px and 1366px and English at 390px.

## Public collection withdrawal safeguards — 2026-10-16

- Founder/news lists and profile news now restore bundled records only after an initial network/server failure, never during loading, after a successful empty response, or after a client error (including 401/403/404/410/422/429).
- A client error on a later page clears prior records, counts and pagination; retry starts at page one. A later outage cannot undo an authoritative response within the mounted collection. Transient later-page failures retain loaded records and retry the failed page without mixing snapshots. Changing collection/language hides the previous resource immediately.
- Added six state-transition regression tests and an isolated production-browser CI gate covering Arabic/English, mobile/desktop and all three snapshot consumers. Local lint, types, 115 unit tests, content checks and production build passed; local Chromium installation failed, so browser acceptance is delegated to the required CI gate, not claimed locally.
- Source spot-checks retained Swarm's unspecified reporting year and Mohtwize's unresolved revenue/current-role evidence. No data, review dates, moderation or account records changed. [Evidence and release boundaries](docs/research/COLLECTION-WITHDRAWAL-2026-10-16.md).

## Public profile metadata — 2026-10-15

- Added founder/company-specific server metadata, using the site's default Arabic API locale, bilingual profile labels, and explicit canonical/Open Graph URLs. Public names and biography/description are the only record content exposed; no membership or verification claims are inferred.
- Metadata reads are anonymous, uncached, redirect-disabled and bounded by a five-second timeout. Non-public/inactive, mismatched, missing, malformed and unreachable records receive `noindex` (including Googlebot), never stale snapshot metadata. Existing client profile behavior and editorial data are unchanged.
- Validation: 109 frontend tests, lint, type-check, production build, entrepreneur validation, and 10 production-rendered crawler checks passed. `content:check`/`content:review`: 44 founders, 33 companies, 42 stories; zero integrity problems and zero reviews due. Backend tests require CI because this environment has no PHP/Composer.
- Spot-checked Unifonic and SiFi primary sources; no new revenue qualification, records or review-date changes. [Evidence and release boundaries](docs/research/PROFILE-SEO-2026-10-15.md). No production database import is required by this change.

## Knowledge, public API and verified content loop — 2026-10-14

- Added bilingual `/wiki` with four practical guides and `/api` with a downloadable OpenAPI 3.1 contract for seven public read endpoints. Existing Laravel proxy and session authorization are preserved.
- Added server-loaded news article metadata/JSON-LD and live public news/founder sitemap URLs. Explicit missing/private responses cannot restore story snapshots; outage snapshots are noindex. News lists respect successful empty responses. Founder activation pages now carry private/noindex headers.
- New RSS imports are private drafts, with existing deduplication, timeout, URL/XML safeguards and editor/deletion protection retained.
- Added Rami Panayoti (SiFi), corrected Ahmed Alhakbani's co-founder role and refreshed attributed SiFi traction; added two original bilingual news briefs from SiFi and Penny. Snapshots now contain 44 founders, 33 companies and 42 stories. Existing database corrections require the admin editor because imports preserve prior content.
- Added `content:check` (also in CI) and `content:review` with a 30-day founder review queue. Defined delivery phases and next actions in [Continuous development](docs/CONTINUOUS-DEVELOPMENT.md).
- Local validation: 103 frontend tests, 224 backend tests / 1,676 assertions, production build, and repeatable isolated database imports. Live deployment and production imports are separate verification gates.

## Squashed filters, consistent borders — 2026-10-14

- **News filters (mobile):** on `/news` at phone width the region chips (All, Saudi Arabia, GCC, MENA, Global) shrank to fit the row instead of scrolling, so each label was stacked one letter per line. The chips now keep their width and the row scrolls sideways.
- **Membership requests (admin):** the "بحث" search button on `/admin/members` was squeezed to one letter per line beside the search field and status filter. It now keeps its width; the search field and status filter also have accessible names.
- **Borders:** with Tailwind v4 a bare `border`, `border-t` or `divide-y` is drawn in the text colour, so on founder and company profiles the "Founders", "At a glance" and "Sources" cards, the share button and list dividers had near-black outlines next to the soft grey ones. All borders without a colour now use the design-system default (`--border-soft`; buttons and form fields use `--border`, like `Input` and the outline `Button`). Any explicit `border-*` colour still wins.
- **QA crawl:** now also fails when a button or link is so narrow that a single word breaks across lines, the check that found both bugs above.
- **Checks:** `npm run verify` green; QA crawl 440 visits as visitor, member and admin in Arabic and English at 390px and 1366px, 0 problems; every founder, company and news detail page (468 visits) 0 problems; new `border-defaults` test.

## Saudi founder research and EOA copy — 2026-10-14

- Added 14 sourced bilingual founders at 11 companies connected to CODE/Tech Founders/Multiverse, Misk, Monsha’at, LEAP, Money20/20 and the Saudi startup ecosystem. The directory now contains 43 founders at 33 companies.
- Added 15 local sourced portrait/logo assets, six dated news briefs, and revenue evidence for existing Swarm Robotics and Jahez profiles. Funding and operating volume are identified separately from income.
- Updated the exact Arabic LAMARKA note on `/eoa` as requested.
- Run both additive research imports after deployment; see [source notes and deployment steps](docs/FOUNDER-RESEARCH-2026-10-14.md).

## EO Riyadh board titles — 2026-10-14

- Updated Mohamed Balsharaf, Gilbert Rustom, Faisal Alqarni and Abdulaziz Alothaim’s board titles in Arabic and English, as confirmed by the program chair.
- Updated the frontend roster and installer data. Run `php artisan migrate --force` to apply the titles to existing 2026/27 EO Riyadh board records; other profile fields and board terms are preserved.

## Wosool board and EO community directory — 2026-10-14

- Corrected ماجد الرشيد’s Wosool Board company to JOZO, with its official website and fractional real-estate description.
- Added 10 sourced EO community profiles, increasing the directory to 36 people across 33 chapters. Each new profile has an original EO portrait, bilingual biography, company, role, expertise, chapter and EO source. LinkedIn is shown only when the identity is verified.
- Made the EO community directory available on `/eoa` as well as `/eoa/mentors`, retaining the searchable carousel and grid. Confirmed program appointments retain their separate API-managed section.
- Protected board profile edits and portrait uploads with revision checks. Stale writes return HTTP 409 without modifying the record or storing an orphaned photo. The admin save/upload/publish flow carries the latest revision, and reloading refreshes the selected form.
- Corrected fresh EOA installation duration to six months while preserving existing program settings.
- Release requires `php artisan migrate --force` before deploying the updated API and admin UI. See `docs/BOARD-MENTORS-2026-10-14.md`.

All notable changes to **Wosool** are documented here.

This project follows **Semantic Versioning** and a Keep a Changelog-inspired format. Date-based entries document significant product and operating-system upgrades between numbered application releases.

---

## Events calendar: fewer explanatory notes — 2026-10-13

- At the owner's request, removed explanatory notes from the founder calendar on `/events`: the Ramadan/Eid tentative-dates note, the international-occasions note, the "outside the program window" note, the "choose a day / coloured dots" hint, the "overlaps an expected holiday" card notice, and the "times, speakers, venues… will be announced" sentence. The Ramadan break card now just says "No accelerator activities". Loading and error messages remain.

## Partner logos always shown — 2026-10-13

- **Problem:** the "نفخر بشركائنا / Proud of our Partners" strips on the home page and `/eoa` showed the owner's partner logos only while the partners API was down. Now that the API answers, it returns no published partners, so the home strip showed an empty message and the EOA strip showed only the EO mark.
- **Fix:** both strips use published partners with logos when there are any, and otherwise show the owner's display list (home: EO Riyadh, The Garage, Misk, CODE, Cipher Ventures, RDIA; EOA adds LAMARKA and HUMAIN). Admin-published partners still take priority as soon as one exists.
- **Tests:** new `partner-logos` tests for the fallback and for every fallback entry having artwork and an https website; logos checked in the browser on both pages in Arabic and English at 390px and 1366px.

## Home page intro line — 2026-10-13

- Replaced the home-page hero description with the owner's wording: "مجتمع وصول، من مؤسسين إلى مؤسسين، لمشاركة التجارب والخبرات وتقوية العلاقات وتعزيز فرص النمو." The English version now carries the same message.

## Event detail page: bilingual, visitor-safe, Riyadh time — 2026-10-13

- **Navigation:** event and program detail pages (`/events/[slug]`, `/programs/[slug]`) rendered without the site header, footer or `<main>` landmark, leaving visitors on a dead-end page. Both now use `PublicLayout`.
- **Missing description:** the event page read only `short_description`/`full_description`, so events with a plain `description` (all seeded and most admin-created events) showed "no description". It now falls back to `description`.
- **Language:** the event page was Arabic-only. Headings, badges, registration states, buttons, the registration form, toasts and empty states now follow the selected language; English event content keeps correct punctuation inside the Arabic layout (`dir="auto"`).
- **Visitors:** the page called the member-only registration-status endpoint for everyone (a 401 on every visit) and offered Register/Save buttons that could only fail. Visitors now see "Sign in to register" (returning to the same event) and an "Apply to join" link; copying the link works without an account. Signed-in accounts without Wosool membership (EO Accelerator-only, or refused by the member check) get the apply link instead of RSVP/Save controls.
- **Saved state:** the event detail API now reports `is_saved` for the signed-in member (it was always `false`), so a saved event shows "Remove from saved" after reload.
- **Registration states:** rejected, checked-in and no-show registrations have their own labels instead of a disabled "Register"; RSVP confirmations are localized from the resulting state (registered, waitlisted, pending review) rather than the API's English message.
- **Dates:** times were formatted in the device timezone with the Hijri calendar in Arabic. They are now shown in Riyadh time, Gregorian, as a start–end range with a "Riyadh time" label; multi-day events show the full end date.
- **Plain copy:** removed the generic "Relevance 60%" badge and the English-only "Recommended based on your member activity" line, which is derived only from the event type. Every admin event type and format (online, in person) is labelled in both languages.
- **Accessibility:** registration-form labels are tied to their fields; the calendar link is no longer a button nested in a link; resources without a URL are not rendered as `href="#"` links.
- **Tests and QA:** new `event-registration` tests (Riyadh-time formatting, same-day and multi-day ranges, labels for every API registration state and admin event type, localized confirmations, accelerator-only accounts, sign-in return link) and a backend test for per-member `is_saved`; the QA crawl now visits a seeded event page.
- **Checks:** `npm run verify` green (frontend 92, backend 213); QA crawl 436 visits as visitor, member and admin in Arabic and English, 0 problems; registration and cancellation checked in the browser at 390px and 1366px in both languages.
## Questions & answers — 2026-10-13

- **FAQ:** new bilingual `/faq` with 28 answers in 7 topics (membership, account, profile & privacy, introductions & asking for help, events & programs, news & founder profiles, partners & sponsors). Every answer describes current product behaviour and links to the page that does it. Search folds Arabic diacritics and letter variants and works across both languages; topic filters with live counts; shareable deep links (`/faq#reset-password`) with copy-link; expand/collapse all; an empty state that turns the search into a pre-filled contact message; FAQPage structured data. Linked from the footer and sitemap.
- **Shared FAQ component:** the membership questions on `/apply` and the EO Riyadh Accelerator FAQ (still admin-editable) now use the same accessible accordion, with search on the accelerator list.
- **Ask the community (fix):** questions shared with the community were only ever visible to the person who asked. Members now get a *Questions from founders* feed (shared and matched questions, urgent first, search and topic filter, no email addresses exposed) and an *I can help* action that joins the question's private conversation with an optional first message and emails the founder who asked. Helper suggestions now rank members whose profiles mention the topic.
- **Ask the community (UI):** bilingual page in the member menu with *Questions from founders* / *My questions* tabs, a guided ask form (clear visibility choices, urgency, inline validation), readable status labels, change-who-sees-it, mark resolved and reopen.
- **Tests:** backend 219 passing (7 new), frontend 85 passing (3 new). Long question lists page with “Show more”.

## Admin language parity and detail-page headings — 2026-10-12

- **Headings:** Event management (`/admin/events/[id]`) and Program management (`/admin/programs/[id]`) still rendered a second `<h1>` under the admin layout's; they now start at `<h2>`. A new frontend test fails if any admin page renders an `<h1>`.
- **Language:** Chat moderation, Event management and Program management were Arabic-only. Tabs, table headers, actions, room/cohort statuses, session types, form fields, empty states and toasts now follow the selected language; the Arabic cohort statuses agree with "دفعة". Unlabelled selects and inputs have accessible names, and registration/session dates display in Riyadh time.
- **QA crawl:** the default sample routes now include `/admin/events/1` and `/admin/programs/1`, so the admin detail pages are crawled.
- **Checks:** `npm run verify` green; QA crawl 356 visits, 0 problems (visitor + admin, ar/en); frontend 82 passing, backend 212 passing.

## Emails, forms, heroes and plain-language copy — 2026-10-12

- **Email:** every transactional email now uses one bilingual layout — Arabic (right-to-left) first, English second — with a branded theme, a single action button, a copy-paste fallback link and a bilingual footer. Converted: password reset, email verification (accelerator, founder, EOA), EOA status notices, founder activation (with code), membership approval, introduction accepted and application update. Removed Laravel's default English-only greeting, sign-off and button note.
- **New emails:** confirmation to anyone who sends a contact, sponsorship or membership-application form, plus a team alert to `MAIL_TEAM_ADDRESS` with Reply-To set to the sender. A mail outage is logged and never fails a saved submission.
- **Forms:** the sponsorship form was not connected to anything; it now submits through the contact API with validation, server-error mapping and a success state. The contact page was Arabic-only; it is now bilingual, accepts `?category=` and `?subject=` pre-fill, and keeps focus while typing.
- **Pages:** the Terms page is now bilingual (English marked as a translation of the Arabic text) with correct right-to-left layout. Removed invented sponsor statistics (250+ founders, SAR 500M+, 85% decision makers) and replaced them with verifiable facts.
- **Heroes:** one shared, start-aligned `PageHero` (eyebrow, headline, one sentence, at most two actions) for contact, events, programs, partners, sponsors and terms; the home hero drops its duplicate side panel and decorative clutter.
- **Copy:** rewrote generic, AI-sounding headlines and descriptions in both languages across home, events, programs, partners, founders and sponsors; home news cards show the localized title and topic.
- **More heroes:** About, Founders, Companies and News now use the same `PageHero`.
- **QA loop:** `npm run qa` (verify + browser crawl) and `npm run qa:crawl` visit every page in Arabic and English, desktop and mobile, as visitor, member and admin, and fail on page errors, API 5xx, horizontal overflow, error boundaries and missing or duplicate `<h1>`. First run: 416 visits, 12 issues (duplicate `<h1>` on 6 admin pages) — fixed, re-run clean.
- **Deployment:** `DEPLOYMENT.md` lists the post-deploy content imports in order.
- **Tests:** backend 212 passing (4 new email tests), frontend 81 passing.

## Sourced newsroom and founder scorecards — 2026-10-12

- **News:** 14 new independent briefs from reliable sources (Wamda, Arab News, Fintech Futures, Argaam/MAGNiTT, Saudi Press Agency, Mubasher, BRIDGE, Arab Founders) — Saudi first, then GCC and MENA — covering Q3 and September 2026 funding, Barq, Tabby, Lendo, Rize, Paymob, Fasset, Moove, Foodics–Norma, StartupBlink and MAGNiTT data. Each has key facts, an Arabic translation and a direct source link. The local demo seeder no longer creates invented news.
- **/news experience:** region tabs with counts (Saudi, GCC, MENA, Global), topic chips, search across companies/investors/sources, newest/oldest sort, a lead story with key figures, “Show more” pagination and shareable filter URLs. Articles add an “At a glance” panel, region/topic labels, share/copy link, companies in the story and related stories by company then region. Stories without a verified image show a branded source tile.
- **Founder scorecards:** 14 new researched founders of operating, revenue-generating companies — 9 Saudi (Tabby, Barq, Lendo, Rize, Lean Technologies, Lucidya, Mozn, Ninja, Floward), Careem, Paymob, Stripe, Canva and Nubank — 29 in total, ordered Saudi → GCC → MENA → global. Cards and profiles show a sourced “Operations & traction” signal and founding year.
- **Backend:** `wosool:import-news` (idempotent, editor-safe); news `region`, `key_facts`, `translations` with a `region` API filter; admin news editing of source, region, companies and key facts; founder import stores traction in `metrics_summary` and backfills existing companies; company API exposes `traction`.
- **Tests:** backend 206 passing, frontend 80 passing.

## End-to-end member journey repair — 2026-10-12

Verified with a full browser run on a fresh install: apply → admin approval → invitation email → registration → profile and company onboarding → introduction request → recipient acceptance → private conversation.

- **Fresh-install schema:** added `2026_10_12_000001_ensure_introductions_ledger_table`; the legacy core migration skipped on new databases, so introductions, matches and the admin intro console returned 500 errors.
- **Introductions:** the member ledger is now mounted on *Matches & Introductions* and loads its own data; recipients can accept/decline, requesters can withdraw, accepted routes link to messages. Fixed authorization that required a non-existent `role_token` column, added a duplicate-pending guard, named intro rooms after both founders, and show founder names instead of taglines.
- **Admin:** added a *Verify founder* control (also vets the founder for introductions); fixed 500s on admin companies and intros.
- **Member features:** fixed 500s in help requests (helper suggestions, admin checks), chat moderation and registration exports caused by `role_token`; member company and match lists return empty results before a profile exists.
- **Profile photos:** members can upload, replace and remove a portrait (JPEG/PNG/WebP, ≤2 MB, ≥160 px) at `POST/DELETE /api/v1/member/founder-profile/avatar`; served via `/storage/founders/avatars/*`.
- **Email:** approval invitations, introduction confirmations and application updates now use branded bilingual mailables; introduction emails go to each founder separately so addresses are not shared. Password-reset mail states the expiry before the button.
- **Programs and events:** applications are rejected for programs in a closed lifecycle state on both the website and the API; demo seed data publishes its events.
- **Reliability:** session login uses the `web` guard explicitly; public program pages no longer call member-only endpoints for visitors.
- **Tests:** 11 new backend tests (introductions, avatars, admin content lifecycles); backend 185 passing, frontend 70 passing.

## Founder growth calendar — 2026-10-12

- Added a bilingual month calendar and agenda to `/events`, with date selection, topic search, activity filters, mobile layouts and Riyadh timezone handling.
- Planned 26 distinct Wednesday learning sessions, 26 Saturday visit programs, 26 Sunday EOA peer discussions and 13 alternate-Friday online workshops from 12 October 2026, preserving all topics across the Ramadan pause through 9 May 2027.
- Added accelerator off days throughout expected Ramadan (8 February–9 March 2027), international holidays/observances, EOA Cohort Demo Day & Investment Opportunity on 15 May 2027 and EO Saudi Summit in Diriyah on 20 May 2027 (details TBA).
- Marked session time, host, venue/format, joining link and registration TBD; kept proposals separate from published, registerable API events.
- Added sourced national occasions and tentative 2027 Ramadan/Eid dates, holiday-overlap notices and explicit messaging outside the program window.
- Preserved upcoming/archive event listings and existing event details. See [calendar operations and verification](docs/FOUNDER-CALENDAR-2026-10-12.md).

## Transparent logo fitting — 2026-10-11

- Unified partner strips, partner-directory cards and founder/company scorecards around proportional transparent logo rendering with readable fallbacks.
- Replaced the opaque EO hero artwork and five company logo references with verified transparent originals; preserved authentic colors and appropriate light/dark contrast. Localized the existing Swarm logo for reliable delivery.
- Improved EO, Kitopi and Salla visual sizing, removed blend-mode and unnecessary RDIA backing, and corrected Wosool header/footer image dimensions.

## Single-row founder browsing — 2026-10-11

- Changed founder scorecards on the homepage and directory to one row with rightward movement every three seconds, manual arrows/swipe, pause/resume and reduced-motion support.
- Added an expandable grid below the carousel with numbered pages, 6/12/24 profile page sizes and shared search/filter behavior.
- Pause motion during hover, focus/manual interaction, hidden-page/out-of-view browsing and expanded-grid use; preserve Arabic/English card direction and keyboard access.

## Founder cards, mentor profiles and responsive account journeys — 2026-10-11

- Moved founder scorecards below the homepage partner strip with portrait-led cards, two manual rows, search, sector filters and responsive pagination.
- Added eight researched public founder spotlights for initial rendering and API-outage resilience on the homepage and founder directory, without inventing member status.
- Added bilingual EOA mentor profiles, public cards, expertise filters, secure uploads, leadership publishing, appointment/consent controls, audit records and stale-write protection.
- Improved EOA program and learning copy, mentor navigation and Arabic/English empty states.
- Rebuilt community application/registration layouts for both languages, fixed invitation email entry, storage failures, duplicate submission and validation-step navigation.
- Corrected EOA sign-in mode and return destinations, localized the skip link, and enlarged password and profile touch targets.
- Added explicit video MIME headers and a restricted public mentor portrait proxy.
- Unified the homepage and EOA partner strips with transparent original logos, proportional sizing, swipe/keyboard navigation, pause controls and reduced-motion support; corrected the KAUST university artwork.
- Clear generated Next.js route responses before production builds so in-place updates serve the newly built pages.

## EO Riyadh board, editorial management and skyline — 2026-10-11

- Added the supplied 2026/27 board: eleven original portrait crops, explicit terms, source-backed professional links and a controlled accessible carousel.
- Added scoped board CRUD, secure public raster uploads, bilingual fields, display order, publication controls, audit records and an insert-only seed import.
- Added bilingual editorial drafts, publication snapshots, FAQs, operator content, optimistic conflict detection and partner metadata editing.
- Added a licensed muted Riyadh skyline video, persistent poster/reduced-motion fallback and the supplied EO Riyadh logo.
- Extended the journey through completion and separate EO membership review; aligned duration with EO's published two-year program.
- Added program-focused footer navigation and corrected stale uppercase route documentation.
- Hosting verification remains separate from source validation; see the dated release guide for actual status.

## Product system, EOA experience, and approved Wosool identity — 2026-10-11

### Added

- Added a unified semantic product design system shared across public Wosool pages, member workspaces, administration, and EO Riyadh Accelerator.
- Added trusted founder, startup, scaleup, and venture scorecards combining company identity, founder story, role, short descriptions, sector, stage, location, official links, verification, review freshness, evidence, and opportunity signals where available.
- Added equal-height responsive cards, controlled two-row browsing, pagination, search, and RTL/LTR-aware navigation without forced autoplay.
- Added a structured authenticated founder-introduction workspace using the established reviewed introduction API and request-tracking flow.
- Added an API-backed administration command center with grouped navigation for community, operations, growth/content, EOA, privacy, and system settings.
- Added stronger EO Riyadh Accelerator storytelling and expandable Cash, Strategy, People, and Execution learning pillars under the canonical `/eoa` experience.
- Added the approved Wosool connected-node identity assets:
  - `frontend/public/wosool-logo-eo.svg` — primary horizontal website logo.
  - `frontend/public/wosool-logo-white.svg` — white footer/dark-background version.
  - `frontend/public/wosool-w-favicon.svg` — compact favicon/application icon.

### Changed

- Made Cairo Variable the primary product typeface for Arabic and English and expanded semantic tokens for surfaces, actions, status states, borders, elevation, responsive spacing, focus, and reduced motion.
- Replaced the earlier geometric ribbon W with the exact connected-node W structure approved from the supplied Wosool reference.
- Enlarged and integrated the master Wosool wordmark in the website header, applied the white lockup to the footer, and connected the compact mark to metadata/favicon configuration.
- Normalized shared public navigation and calls to action to the canonical lowercase `/eoa` route while retaining the established physical route tree for compatibility.
- Reorganized administration around real operational domains and live API data instead of invented dashboard metrics.
- Updated README guidance for the current product architecture, brand assets, directories, introductions, EOA journey, trust controls, CI boundary, and production dependencies.

### Fixed

- Replaced malformed UTF-8 source introduced during the scorecard/directory upgrade and restored valid bilingual TypeScript/TSX.
- Corrected active-route handling so lowercase `/eoa` navigation is recognized consistently.
- Preserved private contact, application, financial, and peer-group information behind established authorization boundaries.

### Validation and release boundary

- Pull request #29 was merged to `main` as `22c7d0cdcd9ce543fd6befe7049b05d66cd0a402` after successful frontend and backend CI.
- Follow-up approved-brand commits were pushed directly to `main`, ending with `4044e1fa8d2a26a87518fbf0d551452a6961e1ec`.
- GitHub Actions run #52 passed frontend lint, TypeScript, automated tests, entrepreneur-data validation, production dependency audit, and Next.js build, plus backend syntax, security audit, Laravel tests, dependency audit, and build.
- No database migration or new mandatory environment variable was introduced by this product/brand upgrade.
- CI success does not prove that production hosting deployed the commit; live deployment and browser smoke testing remain separate release gates.

## Wosool reliability and EOA tracks — 2026-10-09

- Standardize Cairo typography, bilingual alignment, mobile navigation, form sizing and loading/error states.
- Repair public founder/company profiles, paginated listings, directory introductions, program filters, society actions and admin event/program/match workflows.
- Preserve chat drafts on failure, load newest history first, deduplicate realtime/polled messages, restrict writes and keep successful sends independent of the broadcast broker.
- Refresh the EOA hero, partner rail and program explanation; add a homepage infographic and `/dashboard/eoa`.
- Add bilingual admission tracks, applicant preferences, leadership-confirmed track acceptance and audited platform-admin assignment of EOA roles.
- Add backend regression tests and record local browser/API verification in the October 9 release notes.

## EO Accelerator gateway — 2026-10-08

- Add bilingual discovery, verified applicant accounts, server-saved multi-step applications, review/audit lifecycle, onboarding and cohort resources.
- Add reviewer/admin operations for cohorts, sessions, attendance, mentor assignments and milestones.
- Add 18 source-backed ecosystem entries with preview/import/provenance/editorial review and historical opportunity handling.
- Prepare requested partner order and three unmodified official assets behind identity/designation/asset approval.
- Remove fictional public fallback records and fixed membership/program counts from affected routes.
- Add private response headers, readiness checks, privacy request handling and release/recovery documentation.
- Deployment requires existing host access and the documented staging, email, policy and browser gates.

## [Unreleased] — EO Riyadh Accelerator

- Add the Arabic/English canonical `/eoa` gateway, Cairo layouts, official program facts, eligibility self-check and approval-controlled partner logos.
- Add verified accounts, encrypted versioned applications, private evidence, assigned committee review, interviews, decisions, onboarding, official/financial confirmation and participant services.
- Add cohort/session/material/group operations, coach coordination, notifications, inquiries, bilingual local terms and audit records with scoped roles.
- Import seven sourced ecosystem organizations without overwriting local decisions; correct the USD/SAR distinction and RDIA/CODE identities. Keep partnerships and unapproved local decisions in draft.
- Disable production fictional list fallbacks, protect legacy EOA access paths, repair the dependency lock and resolve the existing EventResource class-name collision.
- Document deployment, mail/queue dependencies, privacy approvals, backup/rollback and remaining browser/hosting verification. No production deployment is implied.

## [0.6.0] — 2026-10-08

### Added
- Real Arabic/English password recovery with expiring, single-use Laravel reset tokens and rate limits.
- Public sitemap, crawler rules, per-page metadata, private-route no-index headers, and new frontend regression tests.
- Repository-root CI for both applications and documented local/production setup.

### Changed
- Update compatible Laravel/PHP dependencies and backend asset dependencies to address fresh security advisories.
- Refined homepage hierarchy and mobile navigation; replaced the sample testimonial with useful navigation and sourced homepage content from the public API.
- Events now use API data, upcoming/past filters, explicit empty/error states, and Riyadh time.
- Updated Next.js to 16.4.0 and compatible runtime dependencies; retained the established lint rules.
- Rewrote README, deployment, testing, and security documentation to reflect the actual architecture.

### Fixed
- Shared session requests now send Sanctum CSRF headers; login redirects reject external/script URLs.
- Ended events reject RSVPs; public list, detail, and calendar routes enforce visibility/publishing rules and omit private event fields.
- Company models accept validated admin fields and preserve soft-deletion records.
- SQLite-compatible scorecard migration and member/API test fixtures restored backend validation.
- Local setup preserves existing application keys; production rejects demonstration seeding.

### Deployment notes
- Deploy backend migrations and configure mail delivery before the new recovery UI.
- Source publication and live deployment must be verified separately; CI does not deploy production.

## [0.5.0] — 2026-04-24

### Added
- `program_applications` table and `ProgramApplication` model for tracking member applications to specific programs (separate from the public founder-application-to-Wosool flow).
- Member-scoped controllers under `App\Http\Controllers\Api\Member`: `FounderProfileController`, `CompanyController`, `EventRsvpController`, `ProgramApplicationController`.
- Form Requests for new write paths: `UpdateFounderProfileRequest`, `StoreCompanyProfileRequest`, `UpdateCompanyProfileRequest`, `StoreProgramApplicationRequest`.
- New authenticated `/api/v1/member/*` endpoints:
  - `GET`/`PUT` `/member/founder-profile` — show / upsert the authenticated user's founder profile.
  - `GET`/`POST`/`PUT`/`DELETE` `/member/companies[/{company}]` — CRUD for companies linked to the founder profile.
  - `GET` `/member/events/rsvps`, `POST`/`DELETE` `/member/events/{slug}/rsvp` — event RSVP workflow with capacity-aware waitlisting.
  - `GET` `/member/program-applications`, `POST` `/member/programs/{slug}/apply` — program application workflow with deadline and duplicate-application checks.
- 25 new feature tests covering founder profile CRUD, company CRUD with ownership enforcement, event RSVP (including waitlisting), and program applications.
- Frontend `dashboard/profile` page rewritten as a functional client component that loads and persists founder profile data via the new member API, including dynamic needs/offers chips and 422 error mapping.
- Frontend `dashboard/events` page rewritten to fetch live events, display RSVP state, and call the RSVP/cancel endpoints with toast feedback.

### Changed
- `User` model gained `eventRsvps`, `programApplications`, and `applications` relations.
- `Program` model gained `applications` (HasMany `ProgramApplication`).
- Frontend `lib/api.ts` now sends `credentials: "include"` on every request so member endpoints work over the Sanctum session cookie.

### Fixed
- `AuthController` now guards `$request->session()` calls with `hasSession()`, eliminating "Session store not set on request" failures when the test client bypasses the session middleware stack.
- `PublicApiTest` now seeds via `DatabaseSeeder` so role/permission rows exist before `WosoolSeeder` calls `assignRole('admin')`. Backend test suite now reports **43/43 passing** (previously 12/18).

---

### Added
- Laravel Sanctum SPA authentication with stateful session management.
- AuthController with login, logout, register, and me (current user) endpoints.
- Spatie Laravel Permission integration with `admin` and `member` roles.
- 24 granular permissions covering profiles, companies, community, events, programs, and admin operations.
- RoleAndPermissionSeeder for bootstrapping roles and permissions.
- Permission tables migration for Spatie's role/permission system.
- Sanctum and permission configuration files published and customized for Wosool.
- Frontend AuthProvider context with login, register, logout, and session refresh.
- Next.js middleware protecting `/dashboard` and `/admin` routes with session cookie check.
- Register page (`/register`) with full form validation and API integration.
- Auth-aware navigation header — shows Dashboard link and user name when authenticated.
- Dashboard layout now shows authenticated user's name, email, and initials.
- Logout button in dashboard sidebar.
- 8 new backend auth tests covering register, login, logout, profile, and error cases.

### Changed
- Login page now wired to real Sanctum authentication API with error handling and loading states.
- Founders page (`/founders`) now fetches live data from `/api/v1/founders` with seed data fallback.
- Events page (`/events`) now fetches live data from `/api/v1/events` with seed data fallback.
- Programs page (`/programs`) now fetches live data from `/api/v1/programs` with seed data fallback.
- User model upgraded with Spatie HasRoles trait and founderProfile relationship.
- WosoolSeeder now assigns `admin` role to admin user and `member` role to founder users.
- DatabaseSeeder runs RoleAndPermissionSeeder before WosoolSeeder.
- API routes reorganized with auth endpoints and member-scoped protected routes.
- bootstrap/app.php configured with `statefulApi()` middleware for Sanctum SPA support.
- Frontend Providers wrapper now includes AuthProvider for app-wide session state.
- Frontend route count increased from 41 to 42 with addition of `/register`.

### Fixed
- Dashboard layout no longer shows hardcoded user name — uses real authenticated user data.
- Header navigation no longer shows Login to authenticated users.

---

## [0.3.1] — 2026-04-09

### Added
- Fully functional Apply form with multi-step state management, client-side validation, API submission, loading states, and success confirmation page.
- Fully functional Contact form with state management, client-side validation, API submission, loading states, and success confirmation.
- Terms of Service page (`/terms`) with comprehensive legal content for Saudi Arabia jurisdiction.
- Privacy Policy page (`/privacy`) with GDPR-aligned data protection content.
- Forgot Password page (`/forgot-password`) with email input, validation, and confirmation flow.

### Changed
- Apply form now includes phone field, "What do you need" field, and character counter for motivation (matching backend API contract).
- Apply form stage options expanded to match backend: Pre-seed, Seed, Series A, Series B+, Scale-up, Exited.
- Apply form sector options expanded with EdTech, PropTech, CleanTech.
- Contact form field "name" consolidated from first/last to full name (matching backend API contract).
- Step indicators in Apply form no longer allow arbitrary step jumps — validation must pass before continuing.

### Fixed
- Broken link: `/terms` now resolves to Terms of Service page.
- Broken link: `/privacy` now resolves to Privacy Policy page.
- Broken link: `/forgot-password` now resolves to password reset flow.
- Root package.json version synchronized from 0.2.0 to 0.3.1.
- Apply form fields now aligned with backend StoreApplicationRequest validation rules.
- Contact form fields now aligned with backend StoreContactRequest validation rules.

---

## [0.3.0] — 2026-04-08

### Added
- Repository-level GitHub Actions CI workflow for frontend and backend validation.
- Backend API feature tests covering health, public read, and public submission endpoints.
- Human-readable API contract documentation in `docs/API.md`.
- Client integration guidance in `docs/SDK.md`.
- ADR index in `docs/ADR/README.md`.
- Repository-wide editor standardization through `.editorconfig`.

### Changed
- Upgraded core repository operating-system documents to reflect the pre-launch hardening phase.
- Refined roadmap, testing, security, deployment, operations, and business framing for Saudi-first execution.
- Updated SKILLS files to serve as a stronger cross-functional execution system.

### Fixed
- Removed avoidable frontend lint warnings caused by unused imports.

---

## [0.2.1] — 2026-04-08

### Added
- 11 admin portal pages: members, companies, scorecards, matches, events, programs, partners, sponsors, news, analytics, settings.
- 7 member dashboard pages: company, community, matches, events, programs, messages, settings.
- 2 new events in seed data.

### Changed
- Updated seed data dates from 2025 to 2026.
- Updated documentation to reflect 35 routes, 21 models, 17 API endpoints, and 27+ components.
- Fixed contact domain references from `wosool.com` to `wosool.org`.

---

## [0.2.0] — 2026-04-08

### Added
- Repository operating system with standardized project documentation.
- Initial SKILLS framework for cross-functional execution.

---

## [0.1.0] — 2026-01-01

### Added
- Initial monorepo structure with frontend, backend, schema, design system, and demo content.

## Sourced founder and startup cards — 2026-10-09

- Unified logo-first cards with portraits, roles, separate briefs and safe social/website links.
- Two-row manual sliders, selectable rows and page navigation across community and researched directories.
- Added eight sourced Saudi-first startup/scaleup profiles, an idempotent database import and review dates.
- Preserved public relationship privacy and removed invented numeric scores from public cards.
- Expanded research to 13 businesses, with 10 eligible for publication; added Misk, Impact46, LEAP and GITEX profiles and a ten-source research queue.
- Added technology/traditional classification, business focus, server-side search/filtering, website review dates and linked revenue evidence with publication gates.
- Preserved pending evidence without publishing it; scheduled reviews now cover all requested sources.
