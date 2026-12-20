<p align="center">
  <img src="frontend/public/wosool-logo-eo.svg" alt="Wosool | وصول" width="360" />
</p>
<h1 align="center">Wosool | وصول</h1>
<p align="center"><strong>Founders to Founders</strong></p>
<p align="center">
  <a href="https://wosool.org">Website</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#documentation">Documentation</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://github.com/king4arabs/wosool/actions/workflows/ci.yml">CI</a>
</p>

Wosool is an Arabic/English founders platform connecting Saudi Arabia, the GCC, MENA and the world. It brings founder and company profiles, events, news, introductions and community services together, with a dedicated EO Riyadh Accelerator experience.

**Project version:** 0.6.0 (root package and [version register](VERSION.md)). **Documentation revision:** 20 December 2026. Source versions, CI and serving deployment revisions are separate.

## Platform

| Area | Entry point |
| --- | --- |
| Founder and company directory (new founders shown on each visit) | [Founders](https://wosool.org/founders) · [How the visit order works](docs/PUBLIC-FOUNDER-DIRECTORY.md) · [Identity review](docs/MEMBER-IDENTITY-REVIEW.md) |
| Community account | [Registration](https://wosool.org/register) · [Registration QA](docs/REGISTRATION-QA.md) |
| Events | [Calendar and events](https://wosool.org/events) · [EO Riyadh at a Glance](https://wosool.org/events/eo-riyadh-wow-2026) · [Event artwork and release checks](docs/WOW-EVENT-ARTWORK.md) (hero: [Misk City evening view](docs/WOW-EVENT-ARTWORK.md#misk-city-hero-background--8-december-2026), 8 December 2026; [Hena Experience Center venue, speakers and schedule](docs/WOW-EVENT-ARTWORK.md#hena-experience-center-speakers-and-schedule--10-december-2026), 10 December 2026; [registration closing and the page after the event](docs/WOW-EVENT-ARTWORK.md#after-the-event--18-december-2026)) |
| Accelerator | [EOA](https://wosool.org/eoa) · [Operations](docs/EOA.md) |
| News and ecosystem | [News](https://wosool.org/news) · [Partners](https://wosool.org/partners) · [Newsroom rules and sources](docs/WEEKLY-NEWSROOM.md#editorial-focus-and-source-priority) |
| Administration | [Operations guide](docs/ADMIN-OPERATIONS.md) · `/admin/services` |

Account identity, community membership, Accelerator admission, event attendance and administrator permissions are independent. Event registration must not grant membership or publish a founder profile. Community registration requires email verification and administrator review. See the linked workflow guides for the specific approval boundaries.

## Updates and release status

- [20 December Reverb CI recovery](docs/verification/REVERB-CI-RECOVERY-2026-12-20.md): current `main` fails all PHP jobs on four Reverb 1.12.0 advisories. The bounded candidate locks the first fixed release, 1.14.0, and removes finished-event planning controls after the closing time; its code head passed all six hosted jobs. Fresh exact-head CI, two 10/10 holdouts and an independent approval remain promotion gates. No deployment or production mutation is claimed.
- [16 December production revision gate](docs/verification/PRODUCTION-REVISION-GATE-2026-12-16.md): main CI is green and the public frontend/API health endpoints recovered, but the live OpenAPI download remains 404 and both services report no deployed revision. Scheduled monitoring now rejects unreported release identities. No deployment or production mutation is claimed.
- [15 December main-CI recovery](docs/verification/MAIN-CI-RECOVERY-2026-12-15.md): rebases the broken-journey repair onto current `main`, covers the new board-profile fallback, names sanitized production network failures and closes the homepage count/percentage fixture boundary. Refreshed exact-head CI, two 10/10 evaluations and an independent approval remain merge gates; no deployment or production mutation is claimed.
- [13 December CI and database-gate integration](docs/verification/CI-RECOVERY-INTEGRATION-2026-12-13.md): current `main` plus the bounded browser/journey repairs, audited Composer lock, route-bound Feature Map evidence and synthetic database-assurance gate. This is source-only acceptance evidence; hosted CI, independent evaluation/review, deployment and production data remain separate.
- Database access-boundary checks now have a dedicated `composer test:database-assurance` command and required PHP 8.3–8.5 CI step using synthetic fixtures only. It does not grant production access, run a live migration or establish backup/restore evidence; see [database assurance](docs/verification/DATABASE-ASSURANCE-2026-11-28.md).
- [Changelog](CHANGELOG.md): chronological record of changes and verification evidence.
- [Version register](VERSION.md): project release numbering and policy.
- [Roadmap](ROADMAP.md): priorities and work not yet completed.
- [Historical README updates](docs/history/README-UPDATES-2026-11-24.md): preserved editorial and engineering reports.
- [Research and source evidence](docs/research/): dated founder, company and news verification.
- [Saudi events refresh](docs/research/SAUDI-EVENTS-REFRESH-2026-12-08.md): rescheduled and added Saudi conferences, with sources and open items.
- [Newsroom focus and sources](docs/WEEKLY-NEWSROOM.md#editorial-focus-and-source-priority): founders, companies, entrepreneurship, private investment and community; Saudi first; Zero to One and Jawlah checked daily; a reference on every story. Latest update: [17 December 2026](docs/research/NEWS-SOURCES-2026-12-17.md).
- [Latest Saudi founder review](docs/research/FOUNDER-REVIEW-2026-12-01.md): current official Mozn leadership and website evidence.
- [Owner founder list review, Saudi section](docs/research/FOUNDER-LIST-REVIEW-2026-12-10.md): 24 founders added, names not confirmed and the reasons.
- [Owner founder list review, UAE and Gulf rows](docs/research/FOUNDER-LIST-REVIEW-2026-12-11.md): 27 founders added, 8 held, and the rows not confirmed or not yet checked.
- [Owner sector list review](docs/research/FOUNDER-LIST-REVIEW-2026-12-11B.md): 19 founders added, and the supplied names that differ from the sources.
- [Founder research, Saudi companies not yet listed](docs/research/FOUNDER-RESEARCH-2026-12-11C.md): 11 founders added and the companies still to research.
- [Backend dependency security candidate](docs/verification/BACKEND-DEPENDENCIES-2026-12-11.md): bounded Composer lock update for the 20 advisories blocking PHP 8.3–8.5 CI.
- [Documentation update standard](docs/DOCUMENTATION-STANDARD.md): requirements for every material change.

Use the linked records for dated figures and release evidence. Source catalog totals are not member counts or proof of production imports. Do not infer production deployment from a commit, merge or successful CI run.

The EOA browser gate validates each organization card by its stable public result: loaded artwork, framed reviewed artwork, or a readable organization-name fallback. Pending, broken and empty logo spaces remain failures; one isolated fixture deliberately rejects a local logo so the fallback path cannot regress silently.

The standalone frontend artifact gate also starts the production build and requires `/api/openapi.json` to serve OpenAPI 3.1.0 contract 1.9.0 with all ten public GET operation IDs. This protects the deployable artifact; it does not prove that Hostinger activated it. The 5 December production check still receives HTTP 404 from the live OpenAPI URL and reports no serving revisions.

The backend security candidate updates only the Composer lock for Laravel, Guzzle and its two direct protocol dependencies, CommonMark, Carbon, Carbon's required time polyfill and the Pint development tool. First integrated hosted run 1096 exposed Pint 1.32.1's newer arbitrary-file-write advisory; the follow-up locks the signed immutable 1.32.3 release. The refreshed native PHP 8.3, 8.4 and 8.5 audit and full hosted matrix remain required before merge. No application code, schema, production data or hosting configuration changes in that dependency candidate.

## Architecture

| Layer | Technology and responsibility |
| --- | --- |
| Website | Next.js, React, TypeScript and Tailwind CSS; Arabic/English, RTL/LTR and responsive interfaces |
| API | Laravel, Sanctum cookie sessions and Spatie roles; validation, authorization and application workflows |
| Database | SQLite for local development and tests; production uses its configured database |
| Hosting | Separate Next.js frontend and Laravel API; browser requests use the same-origin `/api` proxy |

| Directory | Contents |
| --- | --- |
| [`frontend/`](frontend/) | Public website, member workspace, admin interface and frontend tests |
| [`backend/`](backend/) | API, domain services, migrations, authorization and backend tests |
| [`scripts/`](scripts/) | Setup, development, content validation and production checks |
| [`docs/`](docs/) | Product guides, operating procedures and source evidence |

See [ARCHITECTURE.md](ARCHITECTURE.md) for system details. Dependency manifests and lockfiles define the installed versions.

## Quick start

### Requirements

- Node.js **22.12+ on 22.x, or 24.x**, with npm.
- PHP **8.3.36+, 8.4.27+, or 8.5.12+** on a branch allowed by [`backend/composer.json`](backend/composer.json), plus Composer 2 and its required PHP extensions.
- Git and a Bash-compatible shell. The default local database requires SQLite support.

### Install and run

```bash
git clone https://github.com/king4arabs/wosool.git
cd wosool
npm run setup

test -f frontend/.env.local || cp frontend/.env.example frontend/.env.local
npm run dev
```

Open **http://localhost:3000**. The backend runs at **http://localhost:8000**.

Setup installs dependencies, prepares the local backend environment and SQLite database, runs migrations and installs the Accelerator configuration. It preserves existing keys/configuration and does not seed privileged accounts. Use a development database; configure `backend/.env` before setup if using another engine. A fresh legacy PostgreSQL schema may require `pgvector`.

For queued jobs, run a separate worker:

```bash
php backend/artisan queue:work --tries=5 --timeout=60
```

**Email:** the default log mailer does not deliver messages. Configure a controlled SMTP inbox for registration and recovery testing. Registration OTP delivery is synchronous and rejects log/array mailers. See [registration QA](docs/REGISTRATION-QA.md) for the complete verification flow.

## Configuration

| File | Purpose |
| --- | --- |
| [`frontend/.env.example`](frontend/.env.example) | Local frontend defaults; copy to `.env.local` |
| [`frontend/.env.production.example`](frontend/.env.production.example) | Public build-time production values |
| [`backend/.env.example`](backend/.env.example) | Database, sessions, mail, queue and backend configuration |

`NEXT_PUBLIC_API_URL` is the backend origin **without `/api`**. All `NEXT_PUBLIC_*` values are public; never put secrets in them. Keep backend credentials outside source control and preserve the production `APP_KEY`. See [deployment configuration](DEPLOYMENT.md) for session domains, HTTPS and mail settings.

## Development and testing

Run these commands from the repository root:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run frontend and backend |
| `npm run lint` | Check frontend code quality |
| `npm run type-check` | Validate TypeScript |
| `npm test` | Run frontend and backend tests |
| `npm run content:check` | Validate source catalogs and snapshot consistency |
| `npm run content:test` | Check catalog parity and Feature Map drift, including owning routes, feature-scoped selector sources, ordered bilingual names and critical role/name pairs |
| `npm run verify` | Run the complete verification pipeline, including builds |
| `npm run smoke:production` | Check live website/API health and critical route availability |

Before `npm run verify`, configure the frontend release values described in [TESTING.md](TESTING.md). For a local preview build, use `npm --prefix frontend run build:local` with the local example environment. CI additionally checks browser flows, accessibility, dependency security and the standalone hosting build.

## Deployment

Follow [DEPLOYMENT.md](DEPLOYMENT.md) for release order, backups, migrations, mail, monitoring and rollback.

The established Hostinger frontend configuration is **`frontend` root · Node 22 · pnpm 11.24.0 · `pnpm run build` · `.next` output**. Preserve the webpack build wrapper, one-worker limits and traced runtime dependencies. Deploy Laravel separately at `api.wosool.org`. Set `WOSOOL_BUILD_REVISION` for the frontend and `APP_REVISION` for Laravel to the full commit deployed by each service; health responses expose only a validated Git-shaped value (or `null`).

**A successful build or merge is not a deployment.** Verify both release revisions, critical routes, real email delivery and authenticated account flows before declaring production ready. General health checks alone do not establish registration or OTP availability.

## Documentation

| Guide | Use it for |
| --- | --- |
| [Architecture](ARCHITECTURE.md) · [API](docs/API.md) | System structure and interfaces |
| [Registration QA](docs/REGISTRATION-QA.md) | Signup, OTP, account recovery and verified admin provisioning |
| [Public founder directory](docs/PUBLIC-FOUNDER-DIRECTORY.md) · [Founder activation](docs/FOUNDER-ACTIVATION.md) | Published profiles, company relationships, invitations and activation |
| [EOA operations](docs/EOA.md) | Accelerator applications, roles and program operations |
| [Administration](docs/ADMIN-OPERATIONS.md) | CRM, PR, analytics and community approval workflows |
| [Startup directory](docs/STARTUP-DIRECTORY.md) · [Research](docs/research/) · [Regional metrics](docs/REGIONAL-HERO-METRICS.md) | Source review, imports and publication evidence |
| [Testing](TESTING.md) · [Dependency audit](docs/DEPENDENCY_AUDIT.md) · [Deployment](DEPLOYMENT.md) | Validation, dependency security, releases and operational checks |
| [Project verification](docs/verification/PROJECT_MANAGER_PLAYBOOK.md) · [Feature Map CI evidence](docs/verification/FEATURE-MAP-CI-2026-12-02.md) · [Database assurance](docs/verification/DATABASE-ASSURANCE-2026-11-28.md) | Feature-map evidence, scoped data operations and promotion gates |
| [SEO operations](docs/SEO-OPERATIONS.md) | Search verification, sitemaps and social previews |
| [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) | Release history and planned work |

## Contributing and security

Start from current `main`, read [AGENTS.md](AGENTS.md), and keep changes focused. Preserve authorization boundaries, existing records and Arabic/English behavior. Add relevant regression coverage, run the appropriate checks, and update the affected documentation according to the [documentation standard](docs/DOCUMENTATION-STANDARD.md). Shared visual tokens are in [`brand.css`](frontend/src/app/brand.css).

Report vulnerabilities privately using [SECURITY.md](SECURITY.md). Do not publish credentials, OTPs, applicant documents or private contact data in code, logs or issues. Source records and third-party logos do not by themselves establish membership, partnership or endorsement.

## License

[MIT](LICENSE) for repository software. Third-party artwork and trademarks retain their owners’ rights.
