# Dependency audit

Last reviewed: **12 December 2026**. Exact package versions are recorded in the committed npm, pnpm and Composer lockfiles; manifest ranges are not an installed-version inventory.

| Scope | Result | Evidence |
| --- | --- | --- |
| Frontend production dependencies | No reported vulnerabilities | `npm audit --omit=dev --audit-level=high` passed in PR #93 CI |
| Frontend including development tools | 5 high-severity dependency entries, all tracing to one advisory | Full `npm audit --json` on 23 October 2026 |
| Backend PHP dependencies | Main-lock observations: 20 advisories across four packages in run 1063, then 21 across five after a new PSR-7 advisory in run 1086; candidate: zero in hosted PHP 8.3–8.5 | Unsuppressed `composer audit --locked`; [11–12 December evidence](verification/BACKEND-DEPENDENCIES-2026-12-11.md) |
| Backend asset-build dependencies | Audit passed | `npm audit --audit-level=high` in PR #93 CI |

## Patched backend validation advisories: Laravel (4 December 2026)

- [`GHSA-cq3g-fj94-c8p3`](https://github.com/laravel/framework/security/advisories/GHSA-cq3g-fj94-c8p3) (moderate): wildcard rules can skip an array element whose key is an empty string. Laravel 13 releases before 13.43.0 are affected.
- [`GHSA-c25c-x5r7-2v5m`](https://github.com/laravel/framework/security/advisories/GHSA-c25c-x5r7-2v5m) (high, CVSS 7.5): extreme exponent input can exhaust resources in `multiple_of` and field-to-field numeric comparison rules. Laravel 13 releases before 13.44.1 are affected.

The backend lock moves only `laravel/framework` from 13.42.0 to the official immutable 13.44.1 tag (`8a8c4a84852869e13190d89f9da873cd9a70f14c`), the first Laravel 13 release that fixes both advisories. The lock records the release's new conflict with `laravel/horizon <5.47.0`; Horizon is not installed. The framework development constraint for `jasonmccreary/double` is metadata from the upstream package and does not add that package to Wosool's installed runtime.

Historical-base [CI run 957](https://github.com/king4arabs/wosool/actions/runs/47165439999) tested `348139b`, failed the unsuppressed audit in all three backend jobs and emitted `GHSA-cq3g-fj94-c8p3`. Earlier-base [CI run 964](https://github.com/king4arabs/wosool/actions/runs/47277490755) tested `e183d20`; every backend job reported 14 Laravel advisories, including both target findings. Historical [candidate CI run 962](https://github.com/king4arabs/wosool/actions/runs/47273006239) checked a synthetic merge of base `348139b` and head `a6b63e6` with tree `79f987a`. All six jobs passed. Each PHP 8.3, 8.4 and 8.5 job completed a clean install, `composer validate --strict`, an audit with no advisories and 423 tests / 3,985 assertions. Because recording a later run creates another documentation head, the binding final-head result is the latest conclusive [PR #332 Checks run](https://github.com/king4arabs/wosool/pull/332/checks); its merge tree and parents must be verified before promotion.

Composer was unavailable in the original candidate workspace, so the hosted evidence above is authoritative for that candidate. Rollback is a normal revert of the lock/documentation commit; no data rollback is required. The production API is not patched until the independently approved backend revision is deployed with the established release process and `APP_REVISION` is verified.

## Patched production advisories: `ws` 8.23.4 (31 December 2026)

Four new high-severity `ws` advisories made the frontend production audit gate (`npm audit --omit=dev --audit-level=high`) fail on 31 December, on `main` and on every branch: [`GHSA-rx28-c24h-x234`](https://github.com/advisories/GHSA-rx28-c24h-x234) (memory exhaustion through retained buffers) and [`GHSA-w7p6-25gg-jppr`](https://github.com/advisories/GHSA-w7p6-25gg-jppr) (uncaught `TypeError` on malformed frames), fixed in 8.23.2, and [`GHSA-8862-65x6-997w`](https://github.com/advisories/GHSA-8862-65x6-997w) (decompression not aborted after the payload limit) and [`GHSA-25qv-j4h4-x525`](https://github.com/advisories/GHSA-25qv-j4h4-x525) (event-loop blocking while parsing frames), fixed in 8.23.4. The path is unchanged: `laravel-echo` → `socket.io-client` → `engine.io-client` 6.6.7 → `ws`. The browser bundle does not use `ws`; the advisories apply to Node.

The override moves from 8.23.1 to **8.23.4**, the first release that clears all four, in `frontend/package.json`, `frontend/pnpm-workspace.yaml` and the root `pnpm-workspace.yaml`. In all three lockfiles only `ws` changed. Local results: clean `npm ci`, the production audit gate passing (one moderate `semver` advisory under `sharp` remains, below the gate), frozen pnpm 11.24.0 installs of both pnpm lockfiles resolving `ws@8.23.4`, and `npm run verify` (hosting 14, frontend unit 579, both builds). The Hostinger baseline is unchanged. Rollback restores the previous manifests and all three lockfiles together.

## Patched production advisory: `ws` (2 December 2026)

[`GHSA-37g9-w4hg-h9qr`](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) (high, CVSS 7.5): `ws` from 8.0.0 up to but not including 8.23.0 can exhaust memory through unbounded automatic pong responses. It reached the frontend production tree through `laravel-echo` → `socket.io-client` → `engine.io-client` → `ws@8.21.3`. The latest `engine.io-client` (6.6.8) still pins `ws ~8.21.0`, so there is no upstream upgrade path yet. The advisory made the CI audit gate fail on every branch.

The fix pins `ws` to **8.23.1** with an npm `overrides` entry in `frontend/package.json` and pnpm `overrides` in `frontend/pnpm-workspace.yaml` and the root `pnpm-workspace.yaml`. All three lockfiles (`frontend/package-lock.json`, `frontend/pnpm-lock.yaml`, `pnpm-lock.yaml`) were regenerated; only `ws` changed. The Hostinger baseline (`node-linker=hoisted`, `outputFileTracingIncludes`, `@swc/helpers` 0.5.23) is unchanged. A clean frontend-only npm install, zero-vulnerability production audit and hosting tests passed locally. A clean frontend-only pnpm 11.24.0 frozen install, hosting tests, one-worker release build and hosting smoke also passed locally. Hosted verification of the merged candidate remains required. Remove the override once `engine.io-client` accepts `ws` ≥ 8.23.0; rollback must restore the previous manifests and all three lockfiles together.

## Open development-tool advisory

[`GHSA-vfj7-8cjw-p6xm`](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm), CVE-2026-93687, affects `braces` through 3.0.3. Deeply nested brace patterns can exhaust the call stack. The upstream advisory lists **no patched version** as of this review.

The installed development-only chain is:

`eslint-config-next` → `@next/eslint-plugin-next` → `fast-glob` → `micromatch` → `braces`.

The five npm findings describe that chain, not five distinct vulnerabilities. This dependency is not in the frontend production dependency set. Repository lint settings use checked-in patterns; do not run lint tooling as a public service accepting untrusted patterns. CI runs in isolated workers without production secrets.

npm proposes downgrading `eslint-config-next` to 14.2.35, a breaking change from the project's Next.js 16 toolchain. That downgrade has not been applied. No audit ignore or suppression is added. Recheck for a compatible upstream patch and update both frontend lockfiles and the root pnpm lock together when one is available.

## Release verification

```bash
npm --prefix frontend audit --omit=dev --audit-level=high
npm --prefix frontend audit
composer --working-dir=backend audit
npm --prefix backend audit --audit-level=high
```

The full frontend audit currently exits nonzero for the development advisory above. A clean production dependency audit does not prove application security, patched hosting runtimes, mail delivery or a successful deployment.

The application uses Next.js 16.4.6 and React 19.2.4. Hosting installs are pinned to pnpm 11.24.0. Verify the actual Node.js and PHP serving processes separately using [DEPLOYMENT.md](../DEPLOYMENT.md); updating npm packages cannot patch the runtime itself.

[PR #93](https://github.com/king4arabs/wosool/pull/93) adds mandatory release-environment validation, clean standalone pnpm build/start checks, JavaScript/CSS delivery checks, and Laravel deployment-cache compilation. It does not establish that Hostinger has activated the revision.
