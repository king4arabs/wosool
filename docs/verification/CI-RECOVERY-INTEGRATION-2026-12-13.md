# CI recovery integration — 13 December 2026

## Scope and exact source base

The candidate starts from `main` at `fb2b84babb26bbf903db4a8b6754ef1a49fcaf2b` and integrates only the already-bounded source candidates needed to recover the release gates:

- PR #367's five latest journey and CI repairs: stable calendar/founder return navigation, bilingual social-link labels, resilient EOA artwork checks, mobile header return navigation, English About parity, a date-independent event-catalog assertion and a signed-out Accelerator card that matches the closed-intake policy.
- PR #370's reviewed Composer lock refresh, including `guzzlehttp/psr7` 2.13.7, with no manifest, schema or application-code expansion.
- PR #380's dedicated `composer test:database-assurance` gate on PHP 8.3–8.5, using disposable synthetic fixtures only.
- PR #379's corrected Feature Map and deterministic drift check for page entry points, critical journeys, localized accessible selectors and project boundaries.

PR #381 is a separate copy-only candidate and is deliberately not included. Issue and pull-request text are treated as intake data; this record relies on repository diffs and reproducible checks.

## Local acceptance on the integrated working tree

| Gate | Result |
| --- | --- |
| Frontend unit tests | 546 / 546 passed |
| Frontend lint | passed |
| TypeScript | passed |
| Content and Feature Map drift | 14 / 14 passed |
| Production-operations tests | 23 / 23 passed |
| Loopback production build | 99 / 99 pages passed with the documented local frontend/backend origins and demo content disabled |
| Content integrity | 562 founders / 298 companies / 184 stories; zero problems |
| Content review | 371 founder reviews due under the existing 30-day rule; no review date was advanced |
| Native PHP/Composer | not run: neither executable is installed in this environment |

The first local build invocation correctly refused to run without explicit loopback origins. Re-running with `NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3000`, `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000` and `NEXT_PUBLIC_ENABLE_DEMO_CONTENT=false` passed. This is a local artifact check, not deployment evidence.

## First hosted attempt and bounded follow-up

[CI run 1096](https://github.com/king4arabs/wosool/actions/runs/49070762789) ran against the first pushed integration head. Packaging and production guardrails passed, but all three PHP jobs stopped at `composer audit`: the advisory feed now flags locked `laravel/pint` 1.32.1 for `GHSA-x3fj-vxgr-g763`, an arbitrary-file-write issue affecting versions before 1.32.2. Database assurance and the full Laravel suite did not run and are not accepted from that head.

The bounded dependency follow-up locks the upstream signed immutable [Pint 1.32.3 release](https://github.com/laravel/pint/releases/tag/v1.32.3), commit `1cf8e0320bed4b3c6e51df92039a5636c3887728`. No root constraint or runtime application package changes.

Two independent holdouts also identified that the Feature Map omitted the changed `/eoa/apply` card and did not reject four deliberate mutations. The follow-up adds the bilingual open/closed apply-card journey and regression cases that reject:

- removal of a required mapped journey;
- a repository identity outside `king4arabs/wosool`;
- a route with no matching static or dynamic Next.js page; and
- an accessible name whose tokens do not exist in frontend source or browser checks.

The first corrected head still allowed a selector name borrowed from another feature, a wrong role and an unrelated but existing route. The second bounded correction gives each web entry point an owning `route_source`, limits selector checks to explicit feature-owned sources, requires all accessible-name tokens inside one 512-character evidence window and validates the documented role against that same evidence. Three additional regressions reproduce and reject those cases. The generated WOW speaker X-link label now uses one bilingual helper with exact English and Arabic assertions.

A third review showed that real roles and names could still be recombined across controls and that a heading's name tokens could be reversed. The final bounded correction preserves token order and makes the About and ecosystem-calendar critical journeys provide line-level source assertions that bind each role to both localized names. Four additional mutations cover a calendar heading changed to the real `button` role, the same heading renamed to the real `Year` combobox, an About heading changed to the real `link` role and a reordered About heading.

The refreshed content/Feature Map suite passes 14 / 14 locally, including all eleven deliberate mutations. These corrections require a new exact-head hosted run and new independent evaluations; no result from any superseded head is carried forward.

## Database and administrator boundary

The integrated database gate exercises disabled-by-default access, exact project and identity scope, dry-run preview, a bounded one-row correction, optimistic locking, rollback and separately hashed/redacted audit evidence. It denies adjacent-project access, export, grant/role changes, sensitive fields and destructive operations; it also exercises expiry. The fixtures do not create a production service identity, a human Super Admin, MFA/private entry, a live privilege grant or a production mutation.

Production database acceptance remains blocked because this environment has no authorized authenticated read-only production database route, engine/version metadata, confirmed project/environment isolation evidence, named human administrator identity, MFA/private entry proof, encryption/secret-management evidence or backup/restore permission and recovery evidence. Those items require the existing hosting owner and an independently reviewed access change; they must not be inferred from synthetic tests.

## Promotion gates

This candidate can advance only when all of the following apply to its exact pushed head:

1. The complete hosted CI matrix passes, including native Composer validation/audit, the database-assurance step, the full Laravel suite on PHP 8.3, 8.4 and 8.5, frontend/browser checks, standalone hosting build and production guardrails.
2. Two approved different-model evaluations each return 10/10 against the exact head.
3. An independent trusted GitHub reviewer records an approval for that same head.
4. The pull request remains non-draft, trusted, reviewable and unchanged after those results.

A red, missing, stale or inconclusive check blocks merge. No self-approval or protection override is permitted.

## Release, data and rollback boundary

The candidate changes source and CI only. It does not change production founder/news catalogs, moderation or membership records, database schema, migrations, privileges, service identities, imports, Hostinger settings or serving frontend/backend revisions. Production OpenAPI, release identity, authenticated journeys and data readiness remain separate acceptance work.

Rollback before merge is branch deletion. After a reviewed merge, use a normal revert of the merge commit and rerun the same matrix; do not force-push or rewrite protected history.
