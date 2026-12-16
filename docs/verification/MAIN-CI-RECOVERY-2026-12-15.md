# Current-main CI recovery — 15 December 2026

## Context

Current `main` SHA `042b21265354cdbdf9eb983235824fb13cdb2f36` fails CI run 1141 in the Feature Map/content step and in the canonical WOW event assertion on PHP 8.3, 8.4 and 8.5. PR #385 is rebased on that exact base rather than duplicating the repair. It also adds focused coverage for the board-profile fallback merged in `042b212`.

## Implementation

- The `EOA-CONTACT-001` Feature Map entry follows the current closed-intake contact policy source.
- The canonical event assertion follows the guarded Visitor Center directions migration and current 14:30–18:30 Riyadh schedule; its synthetic regression proves replacement, reversal, idempotency and preservation of a later administrator URL.
- The collection, founder, newsroom and homepage browser fixtures target the current public journeys deterministically.
- The homepage count contract accepts the sourced approximate Arabic/English founder value and numeric abbreviations, restricts optional units to Unicode letters and rejects percentage-shaped, signed, prose and unavailable values.
- The production smoke monitor names only explicitly allowlisted network error codes. Unknown codes, body-read failures and malformed JSON use fixed messages; final-log regressions prove synthetic code and body markers do not appear.
- Board fallback tests prove missing fields are filled only for the two confirmed 2026/27 profiles, preserve chapter edits and other terms/members, and do not mutate the live roster.

No public copy, API contract, schema, migration, founder record, membership, role, privilege, production data or hosting configuration changes in this follow-up.

## Verification and release boundary

- Baseline: run 1141 passed production guardrails and standalone packaging, then failed frontend content drift and the same event assertion in all three PHP jobs.
- Candidate run 1142 passed all six jobs on the prior rebased head. It is historical after the metric-contract follow-up; the refreshed exact head requires the complete matrix again.
- Exact-head run 1143 and its first evaluation were invalidated before promotion when an isolated holdout showed that an unknown code and a malformed JSON parser error could reach final logs. The follow-up fixes both boundaries and requires fresh CI and both evaluations.
- Repository content remains 562 founders / 298 companies / 184 stories with zero integrity problems; 393 founder reviews are due under the unchanged 30-day rule. No date advances without current source verification.
- Local metric fixtures cover four accepted and five rejected values. Full browser and PHP results are binding only after refreshed hosted CI.
- Merge requires two different-model 10/10 frozen evaluations and an independent GitHub `APPROVED` review on the same exact head. A bot comment or recommendation is not approval.
- Source merge is not frontend/backend deployment, production migration/import, cron execution or live OpenAPI verification.

Rollback is a normal revert of the source-only candidate. The existing guarded migration is not executed by this worktree.
