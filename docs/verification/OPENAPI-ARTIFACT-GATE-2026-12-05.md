# OpenAPI artifact gate — 5 December 2026

## Observed failure

From current `main` base `86542d638e8be03d32454387ccf8f29d0db765b9`, `npm run smoke:production` passed 17 of 19 probes. The canonical frontend OpenAPI URL returned HTTP 404 with a validated Hostinger request ID; the same-origin nonexistent-founder lookup separately timed out. Direct API health, readiness, protected registration checks, validation checks and newsletter validation passed. Neither frontend nor backend health reported a serving revision.

## Bounded source correction

The Next.js source already exports `/api/openapi.json`; this change does not add or alter the contract. It extends the standalone frontend artifact smoke check used in CI so the built server must return exact `application/json` media type (case-insensitive, parameters allowed), OpenAPI 3.1.0, contract 1.9.0 and all ten documented public GET operation IDs. Synthetic regressions reject HTML, JSONP, misleading content-type parameters, stale contracts and missing operations.

## Reproducible checks

```bash
npm run content:test
npm run content:check
npm run content:review -- --check
npm run test:production-ops
npm --prefix frontend test
npm --prefix frontend run lint
npm --prefix frontend run type-check
NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3000 \
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 \
NEXT_PUBLIC_ENABLE_DEMO_CONTENT=false \
npm --prefix frontend run build:local
npm --prefix frontend run smoke:hosting
```

The local build is explicitly a non-publishable loopback artifact. Hosted CI, independent review, merge, Hostinger deployment, serving-revision confirmation and a fresh 19-probe production run remain separate gates. No database, hosting configuration, production record or content catalog is changed by this correction.
