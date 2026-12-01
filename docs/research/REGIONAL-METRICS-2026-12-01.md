# Regional metrics review — 1 December 2026

## Decision

Update only three database-coverage counts: GCC founders 2,978 → 2,992; MENA founders 10,307 → 10,465 and for-profit companies 7,722 → 7,790. These are retrieved hub snapshots, not census estimates or monthly growth. Keep unchanged count observation labels and all growth reference periods. Restore unavailable worldwide founders: 350+ ecosystems is a different unit and cannot satisfy the requested founder count. The current MENA +12.2% card is supported as **top-100 listed-company sales growth**, not startup revenue or all MENA businesses.

| Region | Founders | Companies | Revenue/sales growth | Funding-deal-count growth |
| --- | --- | --- | --- | --- |
| Saudi Arabia | 808 tracked | 762 for-profit tracked | +7%, SMEs, 2024/2023 | −39%, VC, 9M2026/9M2025 |
| GCC | 2,992 tracked | 2,429 for-profit tracked | +3.6%, listed companies, Q4 2025/Q4 2024 | −33.3%, funding rounds, 2025/2024 |
| MENA | 10,465 tracked | 7,790 for-profit tracked | +12.2%, top 100 listed companies, 2024/2023 | −33%, VC, 9M2026/9M2025 |
| World | Unavailable | 5.5M+ studied | +65%, annual survey average, AWS 2026 | Approximately −17%, VC, 2025/2024 |

## Primary-source register and gaps

- [Saudi Crunchbase hub](https://www.crunchbase.com/hub/saudi-arabia-startups): opened 808 founders, 762 for-profit companies, unchanged. Do not use its 769 organizations as companies.
- [GCC Crunchbase hub](https://www.crunchbase.com/hub/gulf-cooperation-council-startups): opened 2,992 founders and 2,429 for-profit companies. Its 2,462 organizations are not the requested company count. Update only founder observation date to 2026-12-01.
- [MENA Crunchbase hub](https://www.crunchbase.com/hub/middle-east-and-north-africa-startups): opened 10,465 founders and 7,790 for-profit companies, both changed; 7,866 organizations excluded. New count observation labels 2026-12-01. Retrieval may reflect the search provider's crawl, not a live database transaction. No population-wide completeness or cross-company person deduplication claimed.
- [Startup Genome methodology](https://startupgenome.com/report/the-global-startup-ecosystem-report-2026/methodology): unchanged 5.5M+ companies studied across 350+ ecosystems. Neither ecosystems nor the number of companies implies a world founder total. Keep 5.5M+ research coverage and GSER2026 period.
- [SVC reports](https://svc.com.sa/en/reports/) still lists FY2025 VC and [2014–2023 founders study](https://svc.com.sa/wp-content/uploads/2024/05/10Years_SaudiArabia_Founders_Report_EN.pdf). The latter's 400 founders/200 most-funded startups is a historical selected cohort, not a national total.
- [Monsha’at reports](https://monshaat.gov.sa/en/monshaat-reports): search retrieval lists Q2 2025 monitor; direct open timed out. No comparable newer count or growth series verified. Commercial registrations and entrepreneurship survey rates remain excluded.
- [GASTAT SME2024](https://www.stats.gov.sa/documents/20117/2435267/SME%2B2024%2BEN.pdf/4cb50fc7-fcb2-729c-92fe-08b5790f75d8?t=1766944990175): retain published +7% MSME operating revenue growth. [Statistics index](https://www.stats.gov.sa/en/statistics-tabs?category=123088&tab=436312) timed out. Qoyod's November analysis suggests +7.3% in 2025, but no authoritative underlying size-specific table was retrieved to establish matching coverage and comparison. Do not adopt the secondary figure or whole-business-sector growth.
- [Kamco research](https://www.kamcoinvest.com/research) returned 403; Q3 2026 report retrieval was unavailable. Secondary reporting on 30 November describes +15.3% listed-company revenue growth in Q3 2026, but it is not promoted without primary evidence. Retain prior [Q4 2025 report](https://www.kamcoinvest.com/sites/default/files/research/pdf/GCC%20Corporate%20Earnings%20Report%20-%20Q4-2025.pdf), +3.6%, original period, as previously verified evidence; not newly revalidated.
- [Forbes Middle East top 100 listed companies 2025](https://www.forbesmiddleeast.com/lists/top-100-listed-companies-2025/): opened source reports aggregate sales growth +12.2%, based on FY2024 figures. Retain existing sales label and selected listed-company coverage; not a common cohort with the startup count cards.
- [AWS June 2026 survey](https://press.aboutamazon.com/2026/6/aws-global-startup-trends-report-reveals-ai-native-startups-are-reaching-billion-dollar-valuations-in-half-the-time): rechecked +65% average annual revenue growth, surveyed startup leaders across 20 countries. Not global aggregate revenue growth; survey label retained.
- [MAGNiTT Saudi](https://www.magnitt.com/research/ksa-venture-capital-the-q3-2026-update-51062) and [MENA Q3 2026](https://www.magnitt.com/research/Q3-2026-MENA-VC-Update-51060): unchanged −39% and −33% deal-count growth, 9M2026/9M2025. Saudi count 113. The −29%/−7% funding amounts are not substitutes.
- [MAGNiTT November mega-deal study](https://www.magnitt.com/research/return-mega-deals-51065): newer publication, same 9M2026 reporting window; six mega rounds plus 345 other deals. No matching prior-period pair to recompute overall growth. It reports 666 FY2025 deals, unlike older 688 snapshots; do not mix vintages or infer a revised YoY rate.
- [Lucidity GCC](https://lucidityinsights.com/infobytes/gcc-investors-double-down-scale-2025): rechecked 342/513 rounds, −33.3%, 2025/2024. Includes debt and corporate rounds; keep separate from VC-only series.
- [BVK/CB Insights 2025](https://www.bvkap.de/files/content/Studien/Studien%20Archiv/20260126_BVK%20Global%20Venture%20Capital%20report%202025_FINAL.pdf): rechecked approximate −17% annual global deal decline. [CB Insights Q3 2026](https://www.cbinsights.com/research/report/state-of-venture-q326/) returned 403; public sector-only November releases cannot replace all-sector annual global growth.

No new comparable growth rates were verified. No annual-to-monthly interpolation or aggregation of overlapping regions. Broad unique-founder/active-company censuses remain unavailable; covered populations stay qualified.

## Local verification and promotion

Baseline: `8376a56891a25c0f73d2a28774cd0a4466c4a78d`. Entry inspected: `frontend/src/app/page.tsx` mounts `RegionalHeroMetrics` in the homepage hero; values come from `frontend/src/lib/regional-hero-metrics.ts`. Existing browser regression still expected old counts and unavailable MENA revenue, so it is synchronized with current evidence and checked against the user-visible contract.

Before editing implementation, the new unit regression produced 1 pass/2 failures: worldwide founders were 350 instead of null, and GCC founders were 2,978 instead of 2,992. This is a data/metric contract correction, not an API or layout redesign. The same test is rerun after the change. No production/private data or external messages used in fixtures.

The project remains at local-observed-partial. No new cloud trust promotion, subscriptions, credentials, deployment or CI policy changes. Two approved independent model/holdout evaluations are not established in the project evidence; no 10/10 claim. Independent review of the exact candidate head remains a merge requirement. Classic branch protection read returned 403; visible active ruleset 14707617 only lists deletion and non-fast-forward rules, not required checks/reviews. This does not establish the enforced protection needed for automatic merging.

Deterministic checks: nullable metric contract tests; exact source/count assertions; authored browser regression for region switching with both locales, viewport bounds, source links, unavailable state and keyboard navigation. Future architecture gate: typed records co-locating values/units/populations/periods/URLs; future drift gate: compare mapped role/name selectors with rendered DOM and require a deliberately broken selector fixture to fail. These broader gates are proposals, not enabled enforcement.

No API/schema/dependency/configuration or release-version change. Rollback by reverting the PR. Production release and serving SHA require separate Hostinger verification.

## Results

- Passed: frontend type-check, all 474 frontend tests (including the same three metric tests; previously 1 pass/2 failures), targeted ESLint, production build with required public environment values (99 static pages), and diff whitespace check.
- Passed local entry request: production server `GET /` returned 200 with server-rendered regional hero, MAGNiTT source and 9M2026/9M2025 period. This is not browser interaction evidence.
- Browser blocked: `CHROMIUM_PATH=/usr/bin/chromium node scripts/check-regional-metrics.mjs` could not launch because the wrapper's `/usr/lib/chromium/chromium` binary is missing. Managed `npx playwright install chromium` failed with CDN HTTP403. The script includes all four regions, Arabic/English, 390/1366px, source/period assertions, null state and focus+Enter; these client checks remain unrun. Feature map records that limitation.
- Independent local read-only review found no functional blocker in data/component changes; its keyboard-evidence comment was addressed by adding focus+Enter and explicitly marking execution blocked. This is not a required GitHub review or different-model Cloud eval.
- Relevant commands: from `frontend`, `npm run type-check`, `npm test`, `npm run build` with deployment-safe public values, targeted `eslint`, and the browser command above.
- No hosted CI success, protected merge or production verification is inferred from local results.
