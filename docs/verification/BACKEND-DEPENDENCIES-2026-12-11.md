# Backend dependency security candidate — 11 December 2026

## Scope and reproduced failure

Base `8929750095f2627c6272383578b826dff4bd3cbd` locks Guzzle 7.15.5, Laravel 13.44.1, CommonMark 2.10.3 and Carbon 3.14.2. A fresh unsuppressed `composer audit --locked` reports 20 advisories: five for Guzzle, ten for Laravel, three for CommonMark and two for Carbon. The same lock fails the backend jobs on PHP 8.3, 8.4 and 8.5 in CI run 1063.

The official advisory ranges require Guzzle 7.17.4 or later, Laravel 13.46.0 or later, CommonMark later than 2.10.8 and Carbon 3.15.2 or later. Laravel's immutable 13.46.0 release is `7129f8a374a0fa604800440050edb827a3d9113e`.

## Minimal resolution

Composer 2.11.4 minimal-change resolution from the exact base changes only:

| Package | Base | Candidate |
| --- | --- | --- |
| `guzzlehttp/guzzle` | 7.15.5 | 7.18.0 |
| `guzzlehttp/promises` | 2.5.3 | 2.6.2 |
| `guzzlehttp/psr7` | 2.13.1 | 2.13.7 |
| `laravel/framework` | 13.44.1 | 13.46.0 |
| `league/commonmark` | 2.10.3 | 2.10.12 |
| `nesbot/carbon` | 3.14.2 | 3.15.2 |
| `symfony/polyfill-time` | absent | 1.42.0 |

The root manifest and its PHP constraints do not change. Symfony components stay on 7.4; the resolver's optional broad Symfony 8 upgrade was rejected. The new time polyfill is a direct Carbon requirement.

## Local acceptance

| Check | Result |
| --- | --- |
| `composer validate --strict --no-check-publish` | passed |
| `composer audit --locked --format=json` | zero advisories; zero abandoned packages |
| Clean lock install | passed on isolated PHP 8.5.13 with scripts disabled |
| Backend tests that do not spawn Node | 413 passed; 3,793 assertions |
| Four public API contract classes | not accepted locally: PHP-WASM cannot reliably host Symfony Process child execution; 24 tests remain for native hosted CI |
| Content integrity and review | 562 founders / 298 companies / 184 stories; zero integrity problems; 371 reviews due on 13 December 2026 |

The initial broad test run reached the first process-backed contract after 353 tests. Its failure was the missing frontend `tsx` tool in the clean worktree, not an application assertion; installing the frozen frontend lock exposed the PHP-WASM child-process limitation. No test is waived in CI.

## Hosted acceptance on the isolated dependency head

PR #370 exact head `538d0235be229b38313cdf89aee68b884e9030f6` completed its native PHP 8.3.36, 8.4.27 and 8.5.12 jobs in [CI run 1064](https://github.com/king4arabs/wosool/actions/runs/48730154645). Each job passed clean installation, strict Composer validation, syntax checks, an unsuppressed audit with no advisories and the complete backend suite. PHP 8.5 recorded 437 tests / 4,222 assertions. The same run's frontend job exposed the calendar assertion repaired separately in PR #367, so this isolated head was not merge-eligible.

A later observation on PR #367's inherited main lock, [CI run 1086](https://github.com/king4arabs/wosool/actions/runs/48925375581), reported 21 advisories across five packages because a newer `guzzlehttp/psr7` advisory had joined the original 20/four-package observation. The candidate already locks PSR-7 2.13.7, above the affected range.

The first integrated run, [CI run 1096](https://github.com/king4arabs/wosool/actions/runs/49070762789), then found the 18 November `laravel/pint` arbitrary-file-write advisory affecting versions before 1.32.2. All three native jobs stopped at the unsuppressed audit before database assurance or the full Laravel suite. The follow-up lock uses the signed immutable [Pint 1.32.3 release](https://github.com/laravel/pint/releases/tag/v1.32.3), commit `1cf8e0320bed4b3c6e51df92039a5636c3887728`; refreshed exact-head CI is required before acceptance.

## Promotion, release and rollback

Promotion requires a clean exact-head install, strict validation, zero-advisory audit and all 437 tests on each supported native PHP version: 8.3.36, 8.4.27 and 8.5.12. It also requires the normal frontend/guardrail jobs, independent GitHub approval and two different-model 10/10 holdouts. A red, missing or inconclusive job blocks merge.

Rollback is a normal revert of the lock and documentation commit; there is no schema or data rollback. Source merge does not patch production. Deploy the reviewed backend only through the existing process, verify `APP_REVISION`, readiness and production smoke separately, and do not import or mutate production data for this dependency update.
