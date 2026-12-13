# EO Riyadh Accelerator on Wosool

**Wosool.org remains “Founders to Founders,”** the main founder-community website and membership journey. **Wosool.org/EOA is the digital gateway for EO Riyadh Accelerator**: “Saudi Founders. Global Connections. Extraordinary Growth.” Public Accelerator pages, accounts, applications, administration, coaching and recovery pages live under **`/eoa`**, using the canonical lowercase path. The dedicated applicant/participant workspace is **`/dashboard/eoa`** and does not require Wosool founder-network membership. Legacy uppercase `/EOA/...` redirects to the canonical lowercase path. A navigation link connects the two experiences; community membership does not confer Accelerator admission.

EO Riyadh provides chapter leadership and governance. EO Accelerator provides the applicable program framework. Wosool supports discovery, applications, coordination and participant services. Operating partners deliver only their approved scope. Mohammed Alsolami is identified as EO Riyadh Membership & Accelerator Chair, as supplied by project leadership. Application, local acceptance, official Accelerator enrollment and subsequent EO membership are distinct events.

### Public program leadership

The owner-supplied team at `/eoa/leadership#program-lead` is presented in three equal-sized cards, in one row above 760px and stacked on smaller screens. English and Arabic share the same order:

| Name | Program position | Supporting role / link |
| --- | --- | --- |
| Mohammed Alsolami | Program Lead | EO Riyadh Membership & Accelerator Chair |
| Fouad Alnazawi | Program Operation Partner | [LAMARKA](https://www.lamarka.com/) · [Professional profile](https://me.sh/profile/fouad-alnazawi) |
| Bashaier Abdullah | EOA Riyadh PMO Leader | [EO Riyadh Chapter Manager](https://sa.linkedin.com/in/bashaier-abdullah-685190283) |

Fouad's portrait and Bashaier's monogram were supplied by the owner on 5 November 2026 and are stored under `frontend/public/wosool/leadership/`; Mohammed retains his existing portrait. The public team cards are maintained in `frontend/src/components/eoa/Leadership.tsx` with shared styles in `Leadership.module.css`. These presentation roles do not provision accounts, grant permissions or modify the separately managed board roster. The responsive CI check covers equal dimensions, desktop row/mobile stacking, image loading and profile links in Arabic/English across Chromium, Firefox and WebKit.

### EO network discovery

`/eoa/mentors#eo-global-network` contains 56 public profiles from the wider EO network. The 20 profiles added on 5 November 2026 use EO's official Global Speakers Academy profiles and locally optimized portraits. [Source notes](research/EO-NETWORK-EXPANSION-2026-11-05.md) record the profile and additional company references.

Each page visit generates its own random seed after hydration. Search, network/expertise filters, language changes and carousel/grid toggles preserve that visit's order; a reload or a return through navigation creates a new order. All profiles remain available. The existing three-second rightward carousel, keyboard controls, pause behavior and reduced-motion support are retained. Network listings are separate from appointed cohort mentors.

## Architecture and setup

The public partners page uses logo cards with bilingual service search. Existing API logo paths take priority; missing legacy logos resolve by exact official host through `frontend/src/lib/eoa-organizations.ts`. Monsha’at reuses the reviewed local asset with a frame around its visible artwork. NTDP uses its official mark from `https://ntdp.mcit.gov.sa/images/icons/mini-logo.svg`, and Cipher Ventures uses `https://www.cipherventures.sa/_next/static/media/logo-cipher.440f432d.png` (retrieved 5 November 2026). CODE is matched by its `/code` path so the ministry's own site keeps the MCIT logo. Uploaded administrator artwork is not overwritten, and relationship statuses are unchanged.

On `/eoa` and `/eoa/partners`, the shared full-color strip displays the nine locally stored featured logos immediately. Localized captions identify the chapter, ecosystem organizations, API-published partnerships and a visible published operator. The homepage links to the partners page, which offers partnership enquiries and one expandable organization directory. Search, sector, region and a program-listings filter share one paginated card grid. The directory combines the existing ecosystem catalog, the featured EOA roster and public API records. Official website identities deduplicate listings while preserving MCIT and CODE as distinct entries.

The October 9 integration repair makes this the authoritative operating guide. Older gateway writes are retired; legacy applications/events remain preserved and require reviewed transfer if present. See [integration and deployment notes](EOA-INTEGRATION-2026-10-09.md). Applicant data-rights requests are available in `/eoa/account`; existing administrators review them at `/admin/privacy-requests`, with audited status changes.

The existing Next.js 16 / React 19 frontend, Cairo typography, locale provider, Laravel 13 API, Sanctum sessions and Spatie roles are reused. Public components are in `frontend/src/components/eoa`; routes are in `frontend/src/app/eoa`. The API is registered by `backend/routes/eoa.php` at `/api/v1/eoa`. Laravel controllers/services enforce authorization; UI visibility is not a security boundary.

The normal README setup runs the installer. To repeat it or prepare an existing checkout, run from `backend/`:

```bash
php artisan migrate
php artisan eoa:install
php artisan queue:work --tries=5 --timeout=60
```

`eoa:install` creates five EOA roles, a closed/draft program, and nine sourced ecosystem organizations and eleven poster-sourced board members. It creates no users or confirmed partnerships. The owner-supplied 2026/27 board is published with its explicit term; later admin edits survive repeat installations. Existing program settings and organization slugs are never overwritten. Do not run the demo seeder in production. Mail defaults to `log` locally: it does not send messages.

The frontend uses the existing same-origin `/api` proxy. Configure `NEXT_PUBLIC_API_URL` with the backend origin, `NEXT_PUBLIC_SITE_URL=https://wosool.org`, `FRONTEND_URL=https://wosool.org`, the matching Sanctum/session domains, HTTPS cookies, database, mail transport and queue. Preserve `APP_KEY`: it decrypts financial fields as well as application secrets. See [DEPLOYMENT.md](../DEPLOYMENT.md).

## Journey and states

1. Public discovery and an indicative USD/SAR eligibility check do not store revenue or promise admission.
2. Registration requires an approved bilingual local data notice. Email verification uses a signed, email-bound link expiring in 60 minutes. An EOA account does not confer Wosool network membership.
3. Verified applicants save four-step drafts on the server, including explicit currency/year. Version checks reject stale-tab overwrites. Save/continue buttons and an unsaved-change warning provide draft recovery; unsaved financial data is not put in browser local storage.
4. Applicants upload up to five PDF/JPEG/PNG documents, at most 10 MB each. Server MIME validation, generated filenames and private storage apply. Submission requires complete declarations, supporting evidence, approved/open intake and a valid deadline.
5. Submission locks the application. Staff and assigned reviewers can request information, move review forward or record an interview time/location. Information requests unlock editing. Only leadership can accept, waitlist or reject. Updates create private account notifications and queue generic emails when a sending transport is configured.
6. Local acceptance creates an onboarding record. The participant completes the checklist. Leadership records official EO enrollment and payment/sponsorship references. All three are required for the `enrolled` state. No payment gateway or EO enrollment API is simulated.
7. Enrolled participants access their cohort calendar, registration, materials, accountability group, coach details, goals, milestone progress, announcements, feedback and attendance. Registering for a session does not mark attendance. Coaches/staff record attendance after the session starts.

Review transitions are constrained in `ReviewController`. A rejection cannot be silently reversed through another review action. Requests for a new application cycle require an explicit future policy/migration; the current model maintains one application per account/program.

## Roles

| Role | Access |
| --- | --- |
| `eoa_applicant` | Own account, draft, evidence, decisions and notifications |
| Accepted/enrolled participant | Enrollment-linked access to own checklist and cohort services; no other company's application or finances |
| `eoa_reviewer` | Only assigned applications/evidence; review, information requests and interviews; no final decisions or operational settings |
| `eoa_coach` | Assigned enrolled participants' goals, reflections, feedback and attendance; no application or financial documents |
| `eoa_staff` | Program applications, reviewer assignment, operating content, inquiries and reports; no final decisions, financial confirmation or local approvals |
| `eoa_lead` / existing administrator | Final decisions, program/privacy/fee approvals, partner confirmation, financial and official-enrollment confirmation, plus staff capabilities |

Participant access is derived from `program_participants`, not a self-selectable role. A verified existing Wosool platform administrator uses **EOA administration → Team access** to search existing accounts and grant/revoke EOA lead, staff, reviewer and coach roles. Changes are audited; the endpoint accepts only these EOA roles and preserves all other account roles. Unverified accounts cannot receive new EOA privileges. EOA leads and staff cannot grant themselves or others privileges through this screen. Role checks run on subsequent API requests, so revocation removes the corresponding access even if reviewer assignments remain.

**Admission tracks** are managed by EOA leads and platform administrators. Each has Arabic/English names/descriptions and an availability flag. The installer creates one standard EO Riyadh Accelerator track only if the program has none; it does not overwrite locally configured tracks. Applicants select an active preferred track, and leadership must select an active track belonging to the same program when accepting an application. The accepted track is stored on the application and participant and shown in the Wosool EOA dashboard. Cohorts and accountability groups remain separate operational assignments. Closing a track to new applications preserves existing assignments.

## Administration and publication

`/eoa/admin` supports review, reviewer assignment, interviews, enrollment, cohort/session/group/material/announcement creation and editing, partner relationship confirmation, bilingual local content, inquiries, reporting and the audit trail. The coach workspace is `/eoa/coach`. Contact/partner inquiries use the existing contact table with an EOA subject prefix; marking one handled does not send an email.

Local settings are draft by default. Administrators must supply approval references rather than simply infer approval from the existence of code:

- Program approval, start date and application deadline.
- The annual EOA journey is US$4,000 in total, including the existing US$1,750 global fee and US$2,250 local fee. A US$2,000 sponsor contribution (half) and US$2,000 participant contribution are planned, but sponsors and funding remain TBD. Leadership must confirm funding before approving the split; no sponsor or approved payment obligation is seeded.
- Participation terms in both languages and a real public contact address.
- A versioned bilingual local data notice: controller identity/contact, processing grounds and purposes, service providers/locations, rights, retention by category, destruction/backup handling, and approval evidence. Registration, saving financial drafts and document collection stay unavailable until this notice is approved. Opening intake additionally requires program approval and a sending mail driver. A configured driver is not evidence of delivered email.
- Public messages in both languages. Core official facts are version-controlled with their sources.

No launch date, cohort count, sponsor or funding arrangement is inferred. Planning targets are 10–15 qualified participants before launch and at least 25 within two years. Investment discussions remain separate from admission and participation.

The partner strip follows the hero. It links to official websites and supports keyboard controls, pausing and reduced motion.

`/eoa/perks` describes common accelerator benefits publicly, but actual provider offers, logos and details are served only to verified enrolled participants with official enrollment confirmation. Leads can draft and approve offers under **EOA administration → Perks**, after confirming the provider relationship, logo and offer approval evidence. Unapproved offers never appear in the participant API. The public ecosystem directory uses its own read-only endpoint so that an unavailable program record does not prevent directory loading; deploy migrations and run `eoa:install` to populate the sourced organizations.

## Data, privacy and recovery

The additive migration extends existing program applications and participants and adds groups, reviewer assignments, private-document metadata, account notifications, session registrations and a separately sourced ecosystem directory. Financial application data and enrollment-finance records use Laravel encrypted casts and are hidden from generic serialization. Downloads recheck ownership/assignment. Private responses use `no-store`; account routes are excluded from indexing.

Documents are stored under `storage/app/private/eoa`, never the public storage link. Use persistent storage with restrictive OS permissions, encrypted volumes/backups, TLS and a tested restore process. Application-field encryption does not encrypt uploaded files on disk. Do not expose private storage in the web server configuration. No antivirus service is bundled; adopt the operator's approved scanning/quarantine procedure before collecting real documents where required.

Set PHP `upload_max_filesize` and the proxy request-body limit to at least 10 MB (for example 12 MB), and `post_max_size` high enough for multipart overhead (for example 16 MB). An attachment is uploaded in its own request. Hosting limits lower than the application's limit must surface a clear upload error and be corrected before collecting evidence.

Material administrative actions record actor, entity, action and relevant status/settings in `admin_actions`. Application financial values, uploaded documents and applicant-facing review messages are not copied to logs or generic email bodies. Configure production logging with `APP_DEBUG=false`, protect logs, monitor application errors and failed jobs, and avoid request-body logging at the proxy.

No production database access was available during implementation. Existing live records were not mass-edited or deduplicated. The researched import uses unique slugs and preserves existing rows; any future corrections must be reviewed with a before/after export, provenance and a reversal plan. Production fallback fictional founder/company/partner/sponsor/news data is disabled. The separately labeled fictional entrepreneurs showcase remains an existing unrelated fixture, not an EOA prospect database.

Back up the database, `storage/app/private/eoa`, and the encryption key securely as a consistent set. Test restoration in an isolated environment. The EOA schema migration has a `down()` method, but using it destroys EOA-specific data: close intake, preserve writes and take backups first. For an application rollback, prefer deploying the previous release while retaining additive tables. The repeatable research import is not an automatic data-deletion command; remove only its exact new slugs after confirming there are no local edits or dependencies. Do not delete existing program or user rows to undo an import.

## Release and validation

1. Record the current live SHA and back up the database/private files/key. Review migrations on the actual production engine.
2. Deploy the backend release, install locked dependencies, run `php artisan migrate --force`, then `php artisan eoa:install`. Preserve existing `.env` and files. Cache configuration/routes after setting production values.
3. Build/deploy Next.js with the correct origins. Run its Node server through the existing process manager. No static export is supported.
4. Start/supervise a Laravel database queue worker and restart it on every release. Inspect `php artisan queue:failed`; retry only after diagnosing transport/configuration errors. Test a real verification email, password reset and submission notification in staging.
5. Provision verified leadership access. Approve local program/data/fee terms, confirm only documented partners, and assign reviewers/coaches. Keep intake closed until these checks pass.
6. Verify `https://wosool.org/eoa`, `/eoa/account`, the same-origin API, both languages and phone layouts. Run the checklist below on the deployed release, record its SHA and results, then open intake.

| Critical check | Automated coverage | Required deployed check |
| --- | --- | --- |
| Verification | Signature, expiry, email binding, write gating and network isolation | Delivery, proxy signature URL and cookie/session behavior |
| Drafts | Encryption, ownership, stale version rejection | Save, sign out/in, reload and mobile keyboard usability |
| Submission | Approval/deadline/state, required fields/evidence, consent version, notification | Real email delivery, queue retry and private attachment download |
| Review | Assigned-only access; lead-only decisions; information request, interview, waitlist/reject and acceptance | Reviewer handoff and private interview details |
| Onboarding | Checklist, payment/official references, cohort isolation and coach boundaries | Real operational references and approved terms |
| UI | Types, lint and production build; Arabic/English components and RTL CSS | Keyboard, screen reader, 375/768/1440 px, RTL/LTR, reduced motion |

Run repository `npm run verify` plus the CI dependency audits. Database tests use SQLite; they do not certify MySQL/PostgreSQL or a hosting environment. Browser screenshots, actual mail delivery, real payments, official EO integration and deployed host health must not be inferred from passing automated tests.

## Remaining external dependencies

- Hosting access to deploy both applications, database migration permissions, persistent private storage, backups and a supervised queue.
- Real sending credentials/domain verification and delivery testing; no live payment gateway, EO API, calendar service, analytics or monitoring vendor was added.
- Approved local program launch, annual fees/sponsorship, participation/privacy terms, operating arrangements and partnership evidence.
- CODE's approved standalone logo asset; its organization identity is verified, but the public hero photograph is not a logo. Other prepared assets have source records.
- Visual/browser, production database, mail delivery and disaster-recovery checks in the target environment.

See [EOA-RESEARCH.md](EOA-RESEARCH.md) for the factual corrections, citations and asset inventory.

See [the October 9 reliability and EOA release notes](WOSOOL-RELIABILITY-EOA-2026-10-09.md) for current verification results.

## Board and editorial management — October 11 release

See [the board release guide](EOA-BOARD-RELEASE-2026-10-11.md). The board and editorial tabs are in `/eoa/admin`; the public board is also shown on `/eoa/leadership`. Board photos are public assets, separate from private applicant documents. After deploying Laravel, run `php artisan storage:link` for uploaded portraits. Next.js proxies only `/storage/eoa/board/*` to that public backend directory. Never expose the private EOA document store.

The supplied EO logo is used unmodified on dark backgrounds. The included Riyadh WebM/MP4 video is 14 seconds, muted and optimized; a still from the same licensed clip remains visible when reduced motion is enabled or playback fails. Environment variables may override the media. Source and license details are in [the media register](research/EOA-SOURCES-2026-10-11.md).

## Mentor management and responsive journeys

See [the founder and mentor guide](FOUNDERS-MENTORS-2026-10-11.md). The **Mentors** operations tab manages bilingual profiles separately from private participant/coach assignments. Public cards appear on `/eoa`, `/eoa/mentors` and leadership after confirmed appointments are published. There is no invented initial mentor roster. Public portrait storage is restricted to `/storage/eoa/mentors/*`, with the same secure raster upload limits as board portraits. Deploy the additive mentor migration before using its admin endpoints.

## Management overview and responsibilities — October 11 enhancement

The default `/eoa/admin` overview now shows actual application counts, review ownership, reviews unchanged for 14 days, onboarding, assignment gaps, verified coaching coverage, cohort capacity, upcoming sessions and goal completion. These are operational indicators, not admission decisions or independently verified business performance. Missing summary support is explicitly reported during mixed-version deployments.

Operations staff can assign a participant to a cohort and accountability group through the dedicated assignment endpoint. It validates program boundaries, group/cohort consistency, active cohort status and capacity, preserves financial/enrollment data, and records the change. Only leadership receives participant finance in the operations response and can confirm fees or official enrollment. Application search remains restricted to the reviewer's assigned applications.

The access guide explains applicant, enrollment-derived participant, reviewer, coach, staff, lead and platform administrator access. Team-access edits send the expected role set to detect concurrent changes and collect an audit reason. Existing API callers without the expected role set remain compatible; the new interface always sends it. Revoking access from an unverified account is allowed; granting new access remains blocked. Public board and mentor publication never grants an account role.

Participant goals can be organized under Cash, Strategy, People or Execution, with a measurable outcome and target date. Progress summaries distinguish recorded attendance from session registration. Coaches receive only sessions in their participants' cohorts that have started and are not cancelled; the server also rejects attendance for cancelled sessions or inactive enrollment.

Design references checked October 11, 2026:
- EO Accelerator FAQ: https://eonetwork.org/accelerator/faqs/ — learning pillars and monthly accountability.
- EO coach handbook: https://resources.eonetwork.org/legacy-knowledgebase/eo-accelerator-coach-handbook — measurable goals and progress reviews.
- OWASP authorization guidance: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html — server-side checks and restricted access.

This enhancement needs no new migration. Deploy Laravel and Next.js together; live email delivery and production backend health still require host verification.

Protected post-login destinations are loaded with the new session cookie, preventing a prefetched guest redirect from sending a signed-in participant back to login. Local verification covered 50 frontend tests, the existing 39 Accelerator-related backend tests, and 5 additional management/authorization tests. Production backend health remains a separate deployment gate.

## EO Global alignment — 10 November 2026

This update supersedes the former six-month completion model. EO Accelerator follows a two-year curriculum, with annual participation/renewal, four Learning Days per year and monthly accountability groups of four to six. A local intake every six months is an admissions cadence, not graduation. Existing cohort dates and participant histories are preserved; new cohorts default to 24 months. Leadership can record earlier graduation only with a separate eligibility reference.

The annual Riyadh package remains US$4,000 (US$1,750 global and US$2,250 local), with US$2,000 sponsor and US$2,000 participant shares. Individual sponsor coverage is not implied before confirmation. The public fee page states the annual period and first-period proration; protected enrollment records capture the actual participation and paid-through dates.

The dedicated EOA Board has Chair/Accountability, Learning, and Recruitment/Membership/Communication roles. Confirmed bilingual appointments appear separately from the chapter board. Public profiles never grant account roles. Coaches require verified EO membership, training evidence and an active term before new group assignment. Group assignments enforce a six-person maximum; readiness highlights undersized groups and unassigned participants.

Lead-only tabs at `/eoa/admin?tab=readiness` and `/eoa/admin?tab=finance` manage operating evidence and private financial reconciliation. Both APIs enforce verified lead/platform-admin access, no-store headers and optimistic version checks. Internal finance is stored separately from public settings, excluded from the staff operations response and participant serializers, and never copied into public cards or documents. The website does not host the supplied EO Global PDFs.

Public dates on `/eoa/learning` use the FY2026/27 morning option in Riyadh time and official registration forms. Registration links close 48 hours beforehand; expired sessions are removed after hydration. No local session, coach appointment or participant is fabricated by this update.

Registration still requires a duly approved bilingual data notice. Opening applications additionally requires an approved start, fees, participation terms, configured mail and recorded delivery verification. A configured transport is not proof of inbox delivery. Initial participant activation requires delivery readiness and actual paid-through dates. Preserve existing accounts and decisions; do not bypass these gates to open intake.

### Release validation

Run frontend unit tests, lint, type checks and production build, and all backend EOA tests in the supported PHP environment. Existing Hostinger architecture is unchanged. Deploy compatible frontend/backend revisions through the current release process, verify both deployed SHAs, and perform controlled mail and role-boundary checks before opening intake. See [release notes](EOA-GLOBAL-ALIGNMENT-2026-11-10.md).

## Accelerator landing page review, 13 December 2026

The footer links to applications and dates regardless of intake status. The hero, application journey, track links and final action follow the public application status. When applications are closed or the status is unknown, the primary action leads to the program team. Eligibility and account access remain available. Five section links and three quick answers support both languages. Selecting a quick answer clears filtering, expands the answer and focuses the question. The standalone FAQ retains its existing shortcut menu.

The browser checks in frontend/scripts/check-faq-experience.mjs cover the section targets, touch sizes, question focus and viewport overflow in Arabic and English at 390 and 1440 pixels. Local unit tests and targeted lint passed. The browser suite needs a Chromium executable. No changes to fees, application settings, data or permissions. Revert the frontend change to roll back.

## Compact landing FAQ, 13 December 2026

The landing FAQ now shows five questions initially. Search and topic filtering cover all questions, and a disclosure button reveals the rest. One answer opens at a time. Direct links beyond the first five reveal their target. The dedicated /eoa/faq page retains the full explorer. This replaces the previous landing page shortcut cards. The production build, targeted lint and 554 frontend tests passed. No intake, fee or database changes. Revert the frontend commit to roll back.

## Accelerator page design and board roles, 13 December 2026

About, Program, Eligibility, Perks, Learning and Alumni use bilingual introductions with a next step for each page. The calendar stacks labeled fields on smaller screens. The leadership page uses three aligned role cards with distinct icons and colors, preserving the live roster and pending appointment text. Account and admin entry screens share the same visual hierarchy. The admin menu resets search and restores focus after a selection. Existing authentication, administrator capabilities, enrollment gates, fees and API contracts remain unchanged.

The responsive leadership check covers equal card sizes and aligned titles, names and descriptions in both languages. Local Chromium was unavailable. Check the member and administrative views with authorized sessions. Revert this frontend change to roll back.
