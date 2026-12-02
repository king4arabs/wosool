# Feature Map CI repair — 2 December 2026

## Observed failure

The exact `main` baseline `6b908de361a6d272a08bdc1dfc210c9592542f6b` failed CI run 938 in the frontend job at `npm run content:test`. The failure was reproduced locally: 13 of 14 tests passed, while `HOME-REGIONAL-METRICS-001` was rejected because the validator accepted only list-shaped states and the entry used documented state expectations. The entry also used a grouped selector shape that could not detect missing Arabic or English accessible names. After repairing that gate locally, the unchanged production audit exposed high-severity `GHSA-37g9-w4hg-h9qr` in transitive `ws@8.21.3`.

## Bounded repair

- Retain the existing enumerated trust status `verified-source-pending-hosted-test`; the checked-in SSR evidence does not promote the unrun client interaction.
- Accept either a non-empty state list or a state-to-expectation object, while rejecting empty names or expectations.
- Normalize the regional journey to one role/name selector per control with explicit Arabic and English names.
- Require web journeys to keep repeatable steps and bilingual role/name selectors. Negative regressions remove an Arabic name and empty a state expectation to prove the drift gate fails.
- Pin transitive `ws` to patched 8.23.1 in the npm and both pnpm workspaces, with all three lockfiles synchronized. The established Hostinger tracing, hoisting, build-worker and `@swc/helpers` baseline remains unchanged.

These changes are confined to verification metadata, its deterministic validator and dependency resolution. They do not change public rendering, API/schema behavior, database data, permissions, hosting configuration or deployment.

## Verification and promotion boundaries

Local source checks must pass before publication. Hosted CI, independent review on the exact head and the two approved different-model 10/10 holdouts remain separate promotion gates. No eval provider is available in this workspace, so the candidate cannot advance beyond the local-observed stage on this evidence. Merge is not deployment; production revisions, migration/import and the live OpenAPI route remain independently unverified.

Rollback is a normal revert of the candidate commit. No data rollback is required.
