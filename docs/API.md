# API Documentation

Public developer reference: `/api`; downloadable OpenAPI 3.1 contract: `/api/openapi.json` (document version 1.9.0). The contract covers ten read endpoints. News, anonymous founder, standalone company and revenue-qualified startup-directory responses have field schemas and real-response contract tests. Startup records distinguish attributed reported revenue/ARR from financial-statement sources and retain the exact evidence period without implying an audit, program approval or Wosool membership. Company founding years can be integers or four-digit strings, matching existing database serialization; public company founder counts and relationships both exclude hidden profiles. Legacy scorecard log internals remain intentionally untyped. Private/member/admin variants remain outside this download. `/api/ready` checks database/migration readiness and returns 503 when unavailable. See [news test prerequisites](API-NEWS-CONTRACT-2026-10-17.md), [founder scope](API-FOUNDER-CONTRACT-2026-10-19.md), [company scope](API-COMPANY-CONTRACT-2026-10-21.md) and [startup scope](API-STARTUP-CONTRACT-2026-10-22.md).

**EO Accelerator integration, 2026-10-09:** `/api/v1/eoa/*` is the canonical application, review and participant API. The earlier gateway registration/draft/submission/onboarding/review/operations write endpoints return HTTP 410; their data is retained and owned legacy reads remain private and read-only. Ecosystem/editorial/privacy APIs remain available. See [EOA operations](EOA.md) and [integration notes](EOA-INTEGRATION-2026-10-09.md). Authenticated `GET/POST /api/v1/eoa/privacy-requests` provides owned data-rights requests and resolution tracking.

## Overview

The Wosool API is exposed through the Laravel backend and organized around **public discovery endpoints**, **public submission endpoints**, and **authentication endpoints**. The contract is versioned as **`v1`**. Authentication uses Laravel Sanctum in stateful SPA mode — the frontend communicates over session cookies with no bearer tokens required for first-party requests.

| Base path | Purpose |
|---|---|
| `/api/health` | Liveness and service metadata |
| `/api/v1/auth/*` | Authentication (login, register, logout, current user) |
| `/api/v1/*` | Public discovery and submission contract |
| `/api/v1/member/*` | Authenticated member endpoints |

---

## Endpoint Summary

### Authentication

| Method | Path | Auth | Purpose |
|---|---|---|---|
| GET | `/api/v1/auth/csrf-cookie` | No | Initialize the session CSRF cookie |
| POST | `/api/v1/auth/forgot-password` | No | Request a recovery email (generic response) |
| POST | `/api/v1/auth/reset-password` | No | Consume a recovery token and change the password |
| POST | `/api/v1/auth/login` | No | Authenticate and start session |
| POST | `/api/v1/auth/register` | No | Create account and start session |
| POST | `/api/v1/auth/wow-register` | No | Atomically create an event account and WOW attendee record, then return the allowlisted Luma handoff |
| POST | `/api/v1/auth/logout` | Yes | End session |
| GET | `/api/v1/auth/me` | Yes | Current authenticated user |

### Public Read Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Service health check |
| GET | `/api/v1/founders` | Paginated public founders |
| GET | `/api/v1/founders/discover/cards?start={uuid}` | At most 24 public founder cards, stable within a visit; no pagination or membership inference |
| GET | `/api/v1/founders/{slug}` | Single public founder |
| GET | `/api/v1/companies` | Paginated public companies |
| GET | `/api/v1/companies/{slug}` | Single company |
| GET | `/api/v1/events` | Public events listing |
| GET | `/api/v1/events/{slug}` | Single published public event. Event records include `translations`: `{"ar": {"title", "description", "location"}}` with only the Arabic fields an administrator filled in, or `[]` when there are none. `q` also searches the Arabic title and description. |
| GET | `/api/v1/events/{slug}/calendar.ics` | Calendar download for a published public event |
| GET | `/api/v1/programs` | Program listing |
| GET | `/api/v1/programs/{slug}` | Single program |
| GET | `/api/v1/partners` | Partner listing |
| GET | `/api/v1/sponsors` | Sponsor listing |
| GET | `/api/v1/news` | Published news listing |
| GET | `/api/v1/news/{slug}` | Single published news item |
| GET | `/api/v1/resources` | Resource listing |
| GET | `/api/v1/resources/{slug}` | Single resource |

### Public Write Endpoints (Rate Limited)

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/v1/applications` | Founder application submission |
| POST | `/api/v1/contact` | Contact form submission |

### WOW Event Registration

`POST /api/v1/auth/wow-register` is limited to five requests per minute. It creates a new unverified account and the WOW attendee record in one database transaction, starts the first-party session and returns only the fixed `https://luma.com/8fccrqkx` handoff after a successful save. It does not verify the email address, approve a ticket, grant Wosool membership or grant any role. OTP and ticket messages are separate queued jobs, so their delivery does not block or roll back the attendee save.

Existing accounts use authenticated `GET/POST /api/v1/wow-registration`. These event-specific responses and validation failures are private, non-cacheable and marked `noindex`. Production acceptance requires a durable queue worker, shared cache, real SMTP inbox verification and a compatible backend release before the frontend redirect is enabled. See [registration QA](REGISTRATION-QA.md).

### Authenticated Member Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/v1/member/profile` | Current user's founder profile (legacy alias) |
| GET | `/api/v1/member/founder-profile` | Show authenticated user's founder profile |
| PUT | `/api/v1/member/founder-profile` | Create or update authenticated user's founder profile |
| POST | `/api/v1/member/founder-profile/avatar` | Upload or replace the profile photo (`avatar`: JPEG/PNG/WebP, ≤2 MB, ≥160×160) |
| DELETE | `/api/v1/member/founder-profile/avatar` | Remove the uploaded profile photo |
| GET | `/api/v1/member/companies` | List companies linked to the authenticated user's founder profile |
| POST | `/api/v1/member/companies` | Create a company and link it to the founder profile |
| PUT | `/api/v1/member/companies/{company}` | Update a company owned by the founder profile |
| DELETE | `/api/v1/member/companies/{company}` | Soft-delete a company link owned by the founder profile |
| GET | `/api/v1/member/events/rsvps` | List the authenticated user's event RSVPs |
| POST | `/api/v1/member/events/{slug}/rsvp` | RSVP to an event (auto-waitlist when full) |
| DELETE | `/api/v1/member/events/{slug}/rsvp` | Cancel an event RSVP |
| GET | `/api/v1/member/program-applications` | List the authenticated user's program applications |
| POST | `/api/v1/member/programs/{slug}/apply` | Apply to an open program |
| GET | `/api/v1/member/introductions` | Inbound and outbound introduction requests with monthly credit usage |
| POST | `/api/v1/member/introductions` | Request an introduction (`target_founder_id`, `payload_context_brief` ≥20 chars; max 3 pending, no duplicate pending pair) |
| PATCH | `/api/v1/member/introductions/{intro}/approve` | Target founder accepts; opens a private conversation and emails both sides separately |
| PATCH | `/api/v1/member/introductions/{intro}/decline` | Target declines or requester withdraws a pending request |
| POST | `/api/v1/member/chat/rooms` | Start a new conversation (`type`, `title`, optional `participants`). Always creates a room. `related_type` and `related_id` are rejected with `422`; introduction, help-request, event and program rooms are opened by their own workflows |

---

## Member Workflows

All member endpoints require an authenticated session (Sanctum SPA cookie) and an approved member/admin role. Signed-out requests receive a JSON `401` whatever their `Accept` header. Chat and thread responses identify other members by ID and name; email addresses are included only for administrators. They are scoped under `/api/v1/member/*`.

### Founder Profile

```
PUT /api/v1/member/founder-profile
Content-Type: application/json

{
  "tagline": "Building Islamic fintech",
  "bio": "Ex-McKinsey, 2x founder…",
  "sector": "FinTech",
  "stage": "seed",
  "needs": ["Investors", "Mentors"],
  "offers": ["Strategy"]
}
```

The endpoint is an upsert: it returns `201` the first time the profile is created (slug derived from the user name) and `200` on subsequent updates.

### Companies

```
POST /api/v1/member/companies
{ "name": "Acme Inc", "sector": "SaaS", "stage": "seed", "role": "CEO", "is_primary": true }
```

`PUT`/`DELETE /api/v1/member/companies/{id}` enforce ownership: only companies linked to the caller's founder profile are accessible.

### Event RSVP

```http
POST /api/v1/member/events/{slug}/rsvp
Content-Type: application/json

{ "attendance_type": "in_person", "calendar_sync_option": "none" }
```

Attendance type is required (`in_person`, `online`, or `hybrid`). The response includes the registration state, such as `approved`, `pending_approval`, or `waitlisted`. Capacity and approval rules depend on event configuration. Ended, cancelled, closed, and ineligible events are rejected. Repeat registrations reuse the user's registration; `DELETE` on the same path marks it `cancelled_by_user`.

### Program Application

```
POST /api/v1/member/programs/{slug}/apply
{ "motivation": "I want to grow my company through this program.", "relevant_experience": "…" }
```

A user may apply at most once per program. Applications are rejected with `422` when the program is closed or its `application_deadline` has passed.

---

## Authentication

### Session and CSRF

Initialize `GET /api/v1/auth/csrf-cookie` before a browser session write. Include cookies, send `Accept: application/json`, and echo the URL-decoded `XSRF-TOKEN` cookie in the `X-XSRF-TOKEN` header on unsafe requests. First-party browser calls use the frontend `/api` proxy. Use `X-Locale: ar` or `X-Locale: en` for translated responses.

### Password recovery

```http
POST /api/v1/auth/forgot-password
Content-Type: application/json

{ "email": "user@example.com" }
```

A syntactically valid email receives the same `200` message whether the account exists or the broker has already sent a link. A configured mail transport is required for delivery. Links use the configured `FRONTEND_URL`, not an incoming Host header.

```http
POST /api/v1/auth/reset-password
Content-Type: application/json

{ "email": "user@example.com", "token": "token-from-email", "password": "NewPassword1", "password_confirmation": "NewPassword1" }
```

Passwords require at least eight characters, uppercase and lowercase letters, and a number. Invalid/expired/used tokens return `422`; valid resets return `200`, rotate the remember token, and revoke database-backed sessions. Login is required after recovery. Both endpoints are limited to five requests per minute per client IP, with additional broker email throttling.

### Login

```
POST /api/v1/auth/login
Content-Type: application/json

{ "email": "user@example.com", "password": "secret" }
```

**Success (200):**
```json
{
  "message": "Logged in successfully.",
  "user": { "id": 1, "name": "User Name", "email": "user@example.com", "roles": ["member"] }
}
```

### Register

Registration requires an approved membership application matching the email address. An accepted application provisions member access; an ordinary unapproved account cannot use member endpoints.

```
POST /api/v1/auth/register
Content-Type: application/json

{ "name": "User Name", "email": "user@example.com", "password": "Password1", "password_confirmation": "Password1" }
```

**Success (201):**
```json
{
  "message": "Account created successfully.",
  "user": { "id": 2, "name": "User Name", "email": "user@example.com", "roles": ["member"] }
}
```

### Roles and Permissions

| Role | Scope |
|---|---|
| `admin` | Full platform access (all permissions) |
| `member` | Profile, company, community, events, programs, messages |

---

## Query Patterns

| Endpoint | Supported parameters |
|---|---|
| `/founders` | `companies[]` (up to 10 exact public company names or slugs), `search`, `stage`, `sector`, `featured`, `per_page`, `start` (UUID; rotates the order inside each region for one visit, without the featured-first rule; ignored with `search` or `slug`) |
| `/companies` | `search`, `stage`, `sector`, `featured`, `per_page` |
| `/events` | `period` (`upcoming`, `past`, `today`, `this_week`, `this_month`), `type`, `mode`, `format`, `q`, `category`, `tag`, `per_page` (1–100) |
| `/programs` | `open` |
| `/partners` | `type` |
| `/news` | `category`, `featured`, `search`, `company`, `companies`, `per_page` (clamped to 1–50) |
| `/resources` | `type`, `category`, `members_only`, `per_page` |

---

## Event visibility and dates

Public list, detail, and calendar endpoints require public visibility and a published lifecycle state. Draft and private records return `404` on direct URLs. Internal invitations/settings and meeting join links are omitted from public JSON. Completed events are included in `period=past`; default/upcoming listings exclude them. `upcoming` uses the event end time, falling back to its start time, and sorts soonest first. `past` sorts most recent first.

## Response Notes

### Startup news sources

News JSON adds nullable `source_url`, `source_name`, and `image_credit`, plus `companies` (an array of company-name strings, not relationships; defaults to `[]`). Existing editorial records remain unchanged.

`GET /api/v1/news?region=saudi` filters by market (`saudi`, `gcc`, `mena`, `global`). `search` accepts up to 120 characters and applies every term across title, excerpt and source name, including Arabic translation title/excerpt fields; an exact company name or tag also matches. Search runs before pagination, so the newsroom can cover the full public collection instead of only pages already loaded in the browser. Items include `region`, `key_facts` (short numeric takeaways) and `translations.ar` (`title`, `excerpt`, `body`, `keyFacts`). Admins can set `region` and `key_facts` (max 8) on `/api/v1/admin/news`. `php artisan wosool:import-news` imports the reviewed briefs in `backend/resources/data/sourced-news.json`. Company records expose `traction` (`text`, `source_url`, `reviewed_at`) when a sourced operating/revenue signal exists.

`GET /api/v1/news?company=Acme` matches an exact string in `companies` or `tags`, never title/summary substrings. `?companies=فودكس,Foodics,foodics` OR-matches up to 10 comma-separated aliases (each up to 255 characters; whitespace is trimmed). Pass localized/English company names or explicitly stored slug/tag aliases. If both parameters are supplied, the combined list is limited to 10 aliases. Public listing/detail omit future-dated, draft, and private items; legacy published items without a publication date remain visible.

Run `cd backend && php artisan news:sync` after migrations to import the verified Microsoft for Startups feed (`https://www.microsoft.com/en-us/startups/blog/feed/`). The existing Laravel scheduler runs this verified source daily; production must run `php artisan schedule:run` every minute. Microsoft is the single current default publisher and the source of the verified public news snapshot. Unverified Wamda/TechCrunch endpoints are disabled by default; explicitly opt in with `php artisan news:sync --include-unverified` only after deployment-network verification. Ingestion stores only plain-text feed summaries capped at 320 characters, never full articles or source HTML; `source_url` links to the publisher's full article. Feed image candidates come from Media RSS content/thumbnail, image enclosures, or the first description image; when the description has no image, only the first image URL from `content:encoded` is inspected, without storing the full content. Only HTTPS URLs on exact publisher hosts (including Microsoft's `www.microsoft.com`, plus Wamda's `wamda-prod.s3.amazonaws.com` bucket) are stored, with publisher attribution in `image_credit`; absent/unsafe images remain null and clients should provide a fallback. The backend does not download images. Companies are matched against public directory names in the title/summary.

Source URLs are restricted to HTTPS publisher hosts. Requests disable redirects and bound time, response size, and item count; unsafe XML and future/missing dates are skipped. Repeats deduplicate by source URL without updating editorial changes or restoring deleted items. Feed failures return a nonzero exit code, retain all existing news, and do not stop other feeds. **Microsoft for Startups RSS access was confirmed with valid UTF-8 RSS; its article/image URLs were separately verified. Wamda and TechCrunch were DNS-blocked.** The configured Wamda `/feed` path remains unconfirmed; Wamda/TechCrunch paths and images require deployment-network verification. HTTP-fake tests validate ingestion behavior, not deployment feed availability. A blocked optional publisher can produce a nonzero exit code while Microsoft stories still import successfully.

Read endpoints return JSON collections or objects. Submission endpoints return confirmation payloads. Auth endpoints return user objects with role information.

### Health Response

```json
{
  "status": "healthy",
  "version": "1.0.0",
  "timestamp": "2026-04-08T00:00:00+00:00"
}
```

### Application Submission Response

```json
{
  "message": "Application submitted successfully. We will review it and get back to you within 5-7 business days.",
  "reference": "WOS-00001"
}
```

### Contact Submission Response

```json
{
  "message": "Thank you for reaching out. We will get back to you within 2-3 business days."
}
```

---

## Validation and Protection

| Control | Current state |
|---|---|
| Form Request validation | Implemented for submission endpoints |
| Rate limiting | Applications/contact/login: 10/min; registration/recovery: 5/min |
| Authentication | Sanctum SPA sessions for protected endpoints |
| RBAC | Spatie permissions with admin and member roles |
| OpenAPI export | `/api/openapi.json` implemented in source; field coverage is partial and production availability must be checked separately |

---

## Contract Evolution Guidance

The API should continue evolving through backward-compatible additions where possible. Breaking contract changes should trigger a versioning review, an ADR entry, and a changelog update.


## EO Accelerator gateway (2026-10-08)

See `backend/routes/gateway.php` and [operations](ACCELERATOR_OPERATIONS.md). Public: `GET /api/v1/accelerator`, `POST /api/v1/accelerator/eligibility`, `GET /api/v1/ecosystem`, `GET /api/v1/ecosystem/{slug}`. New accounts: `POST /api/v1/auth/applicant-register`; authenticated verification/resend use `/auth/email/*`. Verified owners use `GET/PUT /applicant/application`, `POST /applicant/application/submit`, and `POST /applicant/application/onboard`. Save/transition bodies require the current revision; conflict returns 409.

Assigned reviewers use `GET /review/accelerator` and `PATCH /review/accelerator/{application}`. Admin-only `/admin/accelerator/*` manages settings/resources/participants, while existing `/admin/programs/*` manages cohorts/sessions/attendance. `/admin/ecosystem` and `/admin/ecosystem/{record}` expose the editorial workflow. Applicants submit `/applicant/privacy-requests`; admins list/resolve through `/admin/privacy-requests`. All these paths have the `/api/v1` prefix. `GET /api/ready` is an unauthenticated, detail-free readiness check distinct from liveness.
## EO Riyadh Accelerator

EOA API routes are defined in `backend/routes/eoa.php` at `/api/v1/eoa`. Frontend routes are independently namespaced at `/EOA`.

| Route | Access / purpose |
| --- | --- |
| `GET /program` | Public verified facts, approved local content and confirmed partner logos |
| `POST /auth/register`, `POST /auth/resend`, `GET /auth/verify/{id}/{hash}` | Consent, rate limits, signed verification; registration requires an approved data notice |
| `GET/PUT /application`, `POST /application/submit` | Own versioned draft/submission; writes require verified email |
| `POST /documents`, `GET/DELETE /documents/{id}` | Private evidence; owner or assigned authorized review for download |
| `GET /participant`, `POST /onboarding`, `PUT /progress` | Own enrollment, checklist and progress |
| `POST /sessions/{id}/register`, `POST /feedback`, `PATCH /notifications/{id}` | Scoped participant actions |
| `GET /review`, `GET/PATCH /review/{id}`, `POST /review/{id}/assign` | Staff/assigned reviewers; lead-only final decisions |
| `GET /operations`, `PUT /operations/settings` | Staff read; leadership controls program/privacy/fee approvals |
| `POST /operations/create/{type}`, `PATCH /operations/update/{type}/{id}` | Scoped cohorts, sessions, groups, resources and announcements |
| `PATCH /operations/participants/{id}`, `PATCH /operations/organizations/{id}` | Leadership financial/enrollment and partner confirmations |
| `PATCH /operations/inquiries/{id}` | Staff manual handling state; does not send email |
| `GET /coach`, `PATCH /coach/{participant}` | Assigned coaching/progress/attendance without financial information |

Requests use Sanctum cookies/CSRF and the existing same-origin API helper. Stale application versions return 409; validation returns 422; forbidden roles/assignments return 403. Missing program setup returns 404; unapproved data collection returns 503 with an explanatory message. Global/local requirements and external dependencies are documented in [EOA.md](EOA.md).
