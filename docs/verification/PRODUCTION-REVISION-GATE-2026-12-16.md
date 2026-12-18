# Production release identity gate — 16 December 2026

## Observed state

- Current `main` is merge commit `d4103c1875fa840e7c6dd93b0b5a2601a7bd4301`; push CI run 1149 passed all six jobs.
- The prior scheduled monitor reported 0/19 network failures before the merge. A fresh read-only browser check at 08:57 Riyadh found the homepage, frontend `/health`, direct API `/api/health` and `/api/ready` responding.
- Frontend health returned `revision: null`; backend health did not expose a revision in the observed response. The live `/api/openapi.json` returned HTTP 404. Source and the standalone artifact gate already provide OpenAPI 3.1.0 contract 1.9.0, so this record does not claim a new source route or a production deployment.

## Reproduction and implementation

An isolated fetch fixture made all 19 probes valid while returning `null` release revisions. Before this change, `runSmoke` returned success when no expected-revision variables were configured. Scheduled monitoring now sets `WOSOOL_REQUIRE_RELEASE_REVISIONS=1`; in that mode a missing frontend or backend revision is a failure. The default remains permissive for the documented local transition check.

The regression uses only synthetic responses. It submits no account, email, membership, application or production write.

## Release boundary

This change strengthens source monitoring only. It does not configure `WOSOOL_BUILD_REVISION`, `APP_REVISION` or the expected-revision repository variables; deploy frontend/backend; change Hostinger; migrate or inspect production data; or prove backup/restore.

Promotion still requires exact-head CI, two different-model 10/10 evaluations and an independent GitHub `APPROVED` review. After a separately authorized deployment, record each serving SHA and require all 19 live probes to pass. Rollback is a normal source revert; no production state is changed by this candidate.
