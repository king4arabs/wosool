Warning: truncated output (original token count: 79621)
Total output lines: 1651

## Integrated CI and database-gate candidate — 2026-12-13

- Combined current `main` with the five latest PR #367 journey/CI repairs, PR #370's audited backend lock, PR #380's synthetic database-assurance gate and PR #379's corrected Feature Map. PR #381 remains a separate copy-only candidate.
- Local acceptance passes: 546 frontend tests, 14 content/Feature Map tests, 23 production-operations tests, lint, type-check and a 99/99-page loopback production build. `content:check` reports 562 founders / 298 companies / 184 stories with zero integrity problems; `content:review` reports 371 reviews due on the 30-day clock.
- First hosted run 1096 found the newly published Pint arbitrary-file-write advisory on locked `laravel/pint` 1.32.1 before the database/full-Laravel steps. The follow-up locks the signed immutable 1.32.3 release. Two review rounds then mapped the changed `/eoa/apply` journey and hardened the Feature Map against seven mutations: missing journey, adjacent repository, invented or unrelated route, invented or cross-feature accessible name, and wrong selector role. Route evidence now points to the owning Next.js page; selector evidence is feature-scoped and label tokens must occur within one bounded source window. The generated WOW speaker-link name has a directly tested helper in both languages. PHP and Composer remain unavailable locally, so the refreshed exact head still requires the complete native PHP 8.3–8.5 hosted matrix, both different-model 10/10 evaluations and an independent GitHub approval. No catalog record, moderation state, membership, schema, migration, privilege, production import, deployment or hosting configuration changed.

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
- **Owner update (schedule):** the agenda is now four slots: 4:00–5:00 PM welcome reception; 5:00 PM Maghrib break; 5:30 PM opening remarks, introduction to EO Riyadh and EO Accele…49621 tokens truncated…card metric values and their notes (emerald/amber 3.2–3.7:1) and the "Strategic Control Panel" label (2.9:1) now meet 4.5:1, and both update boxes have names. The introductions credit badge on `/dashboard/matches` (3.8:1) is now readable.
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
