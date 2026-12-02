# Feature Map CI repair — 2 December 2026

## Observed failure

The exact `main` baseline `6b908de361a6d272a08bdc1dfc210c9592542f6b` failed CI run 938 in the frontend job at `npm run content:test`. The failure was reproduced locally: 13 of 14 tests passed, while `HOME-REGIONAL-METRICS-001` was rejected because the validator accepted only list-shaped states and the entry used documented state expectations. The entry also used a grouped selector shape that could not detect missing Arabic or English accessible names. After repairing that gate locally, the unchanged production audit exposed high-severity `GHSA-37g9-w4hg-h9qr` in transitive `ws@8.21.3`.

Exact-head PR CI run 940 then reached browser steps that had been hidden behind the earlier failures. The event partner-strip check counted React's hidden streamed duplicate and reported 16 logos instead of the eight visible cards. After that synchronization boundary, the existing WebKit Arabic 320px check could squeeze the EOA directory's native checkbox beside its long label and could leave a lazily loaded logo pending after scrolling past it.

## Bounded repair

- Retain the existing enumerated trust status `verified-source-pending-hosted-test`; the checked-in SSR evidence does not promote the unrun client interaction.
- Accept either a non-empty state list or a state-to-expectation object, while rejecting empty names or expectations.
- Normalize the regional journey to one role/name selector per control with explicit Arabic and English names.
- Require web journeys to keep at least two non-empty string steps and explicit Arabic/English role-name selectors independently of optional locale metadata. Negative regressions remove localized names, remove locale metadata, replace steps with empty/non-string values and empty a state expectation to prove the drift gate fails.
- Pin transitive `ws` to patched 8.23.1 in the npm and both pnpm workspaces, with all three lockfiles synchronized. The established Hostinger tracing, hoisting, build-worker and `@swc/helpers` baseline remains unchanged.
- Wait for the single non-hidden event partner strip before measurement; its eight-card content and motion assertions are unchanged.
- Keep the EOA directory checkbox at an 18px, non-shrinking tap target and revisit pending lazy logo spaces during the WebKit gate. Loaded artwork, reviewed framing or a readable name fallback remain mandatory.

These changes are confined to verification metadata, its deterministic validator, dependency resolution, browser-test synchronization and the checkbox's small-screen sizing. They do not change public content, API/schema behavior, database data, permissions, hosting configuration or deployment.

## Verification and promotion boundaries

Local results: content/Feature Map tests 14/14; content integrity 449 founders / 240 companies / 169 briefs with zero problems and 295 reviews due; frontend unit tests 488/488; production-ops 21/21; hosting tests 12/12; clean npm production audit zero vulnerabilities; pnpm 11.24.0 frozen frontend install resolved `ws@8.23.1`; lint, type-check, entrepreneur validation and the one-worker 99-page build passed. Hosting smoke served `/health`, `/`, `/eoa` and 52 script/stylesheet references. Script syntax passed for both adjusted browser checks. Local browser execution was unavailable because the environment's `/usr/bin/chromium` wrapper points to a missing binary; hosted Chromium, Firefox and WebKit remain authoritative.

Hosted run 941 passed all six jobs on pre-review head `83ad812b4727e93259f420a51dbfc6f0df0d2d5e`, including the complete Chromium/Firefox/WebKit and axe-core matrix. Review then found the two Feature Map bypasses covered by the additional regressions above, so a fresh exact-head run is required after this correction. Independent approval on that exact head and the two approved different-model 10/10 holdouts remain separate promotion gates. No eval provider is available in this workspace, so the candidate cannot advance beyond the local-observed stage on this evidence. Merge is not deployment; production revisions, migration/import and the live OpenAPI route remain independently unverified.

Rollback is a normal revert of the candidate commit. No data rollback is required.
