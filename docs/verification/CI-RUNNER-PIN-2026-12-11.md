# CI browser-runner recovery — 11 December 2026

## Observed failure

- Baseline: `main` SHA `8929750095f2627c6272383578b826dff4bd3cbd`.
- Hosted evidence: [CI run 1058](https://github.com/king4arabs/wosool/actions/runs/48702474829).
- The frontend job passed install, lint, type-check, 536 unit tests, hosting tests, content tests/review, the production dependency audit, the local production build and SEO checks.
- `npx playwright install --with-deps chromium` then ran `apt` on Ubuntu 26.04 and received HTTP 403 from `https://packages.microsoft.com/ubuntu/26.04/prod/dists/resolute/InRelease`. No browser journey ran.
- The same run's three backend jobs failed independently at `composer audit`: 20 advisories affect `guzzlehttp/guzzle`, `laravel/framework`, `league/commonmark` and `nesbot/carbon`. That security update is not hidden or waived by this runner repair.

GitHub announced that `ubuntu-latest` would migrate from Ubuntu 24.04 to 26.04 and explicitly recommends pinning `ubuntu-24.04` when a workflow is not ready for the new image:

- [Ubuntu 26 generally available and latest migration](https://github.blog/changelog/2026-09-17-ubuntu-26-generally-available-and-latest-migration/)
- [GitHub-hosted runner labels](https://docs.github.com/en/actions/reference/runners/github-hosted-runners)

## Bounded implementation

- `.github/workflows/ci.yml` pins only the browser-heavy `frontend` job to `ubuntu-24.04`.
- `pnpm-install`, `production-guardrails` and the PHP matrix remain on their existing runner selection.
- `scripts/ci-runner-policy.mjs` locates the frontend job without accepting another job's runner.
- `scripts/ci-runner-policy.test.mjs` checks the actual workflow and negative fixtures for `ubuntu-latest` and a missing runner.
- The policy test is part of `npm run test:production-ops` and the hosted `production-guardrails` job.

There is no application, API, OpenAPI, database, migration, content, authorization, production record or Hostinger configuration change.

## Verification

| Check | Result |
| --- | --- |
| `node --test scripts/ci-runner-policy.test.mjs` | 5/5 passed, including commented job/runner fixtures |
| `npm run test:production-ops` | 28/28 passed |
| `npm run lint` | Passed |
| `npm run type-check` | Passed |
| `npm run test:frontend` | 536/536 passed |
| `npm --prefix frontend run build:local` with documented loopback values | Compiled; 99/99 pages generated with one worker |
| `npm run content:check` | 532 founders / 283 companies / 184 stories; 0 problems; 355 reviews due |
| `npm run content:review` | Completed; repository-only queue, no dates changed |
| `npm run smoke:production` | 18/19 passed; live OpenAPI URL remains HTTP 404; frontend/backend revisions unreported |
| Hosted browser matrix on candidate SHA | Required; not yet passed |
| Backend Composer audit | Failed on baseline with 20 advisories; separate remediation required |

## Promotion and rollback

Do not merge until exact-head hosted CI installs all three browsers, completes the browser and accessibility gates, and the repository's required review/evaluation gates pass. Backend advisory failures remain release-blocking even if this frontend repair succeeds.

Rollback is one workflow-line change plus removal of the runner-policy files and their test wiring. Return to `ubuntu-latest` only after an isolated Ubuntu 26.04 run proves both Playwright `--with-deps` installs and the complete browser matrix. A source merge is not a frontend/backend deployment or production import.
