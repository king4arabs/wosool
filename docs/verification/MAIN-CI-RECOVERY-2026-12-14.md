# Main CI recovery — 14 December 2026

## Context

Post-merge `main` SHA `600428a4829df35953e04e28e2fe5e31f3b04972` failed CI run 1128 after the 13 December EO Accelerator and event updates. The frontend job stopped at the Feature Map gate because the mapped `/eoa/contact` entry source no longer contained the route token. All three PHP jobs passed dependency installation, security audit and the synthetic database-assurance gate, then failed the same WOW event assertion because it still expected the superseded Visitor Center directions URL.

## Implementation

- The `EOA-CONTACT-001` entry evidence now points to `Content.tsx`, the component that owns and renders the `/eoa/contact` section, while the existing dynamic Next.js route remains the route source.
- The canonical WOW event assertion now matches the guarded `2026_12_13_130000_update_wow_visitor_center_directions` migration and describes the current 14:30–18:30 Riyadh schedule accurately.
- A focused synthetic migration regression proves that the previous published map URL is updated idempotently while a later administrator-supplied URL is preserved.
- The isolated public-collection browser fixture now holds the reviewed founder-card feed behind the same synthetic response gate as the live founder collection. This makes the empty loading-state assertion deterministic without changing public application behavior.
- The founder-discovery fixture now selects the `Country` control by its exact accessible name so Playwright cannot also match the distinct `City or country` combobox.
- The newsroom fixture now checks specifically that the retired Region, Topic and Sort controls remain absent, without counting the three Practical Insights disclosure groups elsewhere in the news feed.
- The homepage metric fixture now accepts the explicit `≈` prefix used by the sourced approximate worldwide founder total. Count suffixes are restricted to letter units, and embedded synthetic checks accept representative count formats while rejecting signed, percentage-shaped, prose and unavailable values; the separate percentage-slot and source-link checks remain intact.

No public copy, API contract, schema, content catalog, founder record, role, privilege, production data or hosting configuration changes in this repair.

## Verification and release boundary

- Before: `npm run content:test` reported 13 passed and 1 failed with `entry point drift for EOA-CONTACT-001: /eoa/contact`.
- Before: hosted run 1128 failed all PHP 8.3.36, 8.4.27 and 8.5.12 jobs in the same `WowDirectRegistrationTest` assertion; the PHP 8.3 suite reported 437 passed, 1 failed and 4,240 assertions in total.
- After locally: Feature Map/content tests 14/14, frontend unit tests 554/554, hosting tests 14/14, production-operation tests 23/23, lint and type-check all pass.
- After locally: the documented loopback production build compiles and generates 101/101 routes with one worker.
- Repository content remains 562 founders / 298 companies / 184 stories with zero integrity problems; 379 founder reviews are due under the unchanged 30-day rule.
- Exact-head run 1132 passed production guardrails, dependency packaging and all PHP 8.3–8.5 jobs (439 tests / 4,247 assertions per PHP version), then exposed a race in the English founder loading-state fixture: the static card feed could resolve before the deliberately gated API response. The fixture-only synchronization above addresses that hosted failure; the refreshed exact head must rerun the complete matrix.
- Follow-up run 1133 passed all 84 collection fallback scenarios and all PHP jobs, then stopped in founder discovery because Playwright's non-exact `Country` query also matched `City or country`. The exact selector above preserves both controls and the intended country-filter assertion; the final exact head still requires the complete matrix.
- Follow-up run 1134 passed both corrected founder browser checks and all PHP jobs, then exposed a stale generic `role=group` count that also counted the three Practical Insights disclosures rendered before the story grid. The scoped assertions above retain the original removed-filter regression without coupling it to unrelated feed semantics.
- Run 1136 passed the corrected founder and newsroom checks plus every preceding frontend journey and all PHP jobs, then reached the homepage metric gate and rejected the intended `≈1 million` worldwide value because its format regex required a leading digit. The first follow-up accepted the rendered value but an independent frozen evaluation proved its broad suffix class also accepted percentage-shaped count values. The narrowed letter-unit pattern and positive/negative synthetic fixtures close that boundary; the refreshed exact head must rerun the complete matrix and both evaluations.
- PHP and Composer are unavailable in the local environment. Exact-head hosted PHP 8.3–8.5 and browser jobs remain mandatory.
- Merge still requires two approved different-model 10/10 evaluations and an independent GitHub approval on the exact head. Source merge is not deployment, migration execution, production import or live verification.

Rollback is the revert of this source-only repair. The previously merged guarded directions migration is unchanged and is not run from this worktree.
