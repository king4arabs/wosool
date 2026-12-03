Warning: truncated output (original token count: 58803)
Total output lines: 1264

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
- **Page:** copy and rules now live in `src/lib/admin-ecosystem.ts` and mirror `Gateway\EcosystemController::adminUpdate` (required names and descriptions with 255/4000-character limits, https website and optional https application link, 1–15 https sources, a valid deadline, a verification date no later than today in UTC, a reason up to 2000 characters). Sources are kept as typed and trimmed only when sent. Every field has a label tied to it, marked required or optiona…26803 tokens truncated…ons match their category.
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
