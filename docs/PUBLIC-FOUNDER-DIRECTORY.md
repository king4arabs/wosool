# Public founder directory

## Where each list gets its records

| Surface | Read path |
| --- | --- |
| Homepage and directory | Combine the independently published editorial list with every moderated API page using one stable start per visit. Shuffle all eligible cards together. The grid defaults to all matches with optional pagination. Exact shared links request only their slug. |
| Founders on company profiles | The moderated many-to-many `founder_company_links` relationship. |
| News articles | Up to ten exact company names/slugs, matched against public linked companies in either language. No match means no founder links. The news grid makes no per-card founder requests. |

A listing is not an account or an endorsement. Only the existing activation rules allow a member indicator or messaging. The 30 existing live identities remain API-only. The separate editorial list has no account permissions. News stories and revenue evidence retain their own publication policies.

## Database and operations

`FounderProfile::publiclyListed()` combines active status, public visibility, soft-delete handling and geographic eligibility before querying or serializing relationships. Discovery reads two non-overlapping ordered ranges of the immutable random founder UUID, wrapping at the end without random-sorting or downloading the entire directory. An additive index on `(status, is_public, deleted_at, founder_uid)` supports this lookup. No row is inserted or rewritten by the migration.

Release the API using the existing backend process, apply the index migration through the normal backed-up migration process, then release the frontend. Verify both serving revisions, a live unclaimed profile, a known public member, a company link and the homepage rotation. An empty production directory calls for checking the published database rows; do not repopulate it automatically. The existing `wosool:import-founders` command is a separate operator action and must respect editor changes, claims and deletion tombstones.

Rollback: deploy the prior application revisions through the existing process. If necessary, reverse the isolated index migration after checking migration order; its down method drops only the index. Do not roll back the permanent UUID migration or delete directory records.

The frontend public-copy/accessibility check visits public pages in both languages at mobile and desktop sizes, with representative dynamic routes. Admin-only research notes remain available to editors; evidence, credits, eligibility and recovery instructions stay available to visitors.

The 3 December 2026 catalog adds [Ahmed Bukhamseen](https://www.wamda.com/2020/03/quant-secures-pre-series-investment) and [Taiba Al-Humaidhi](https://taibaalhumaidhi.com/sections/experience/floward/) as unclaimed bilingual profiles.

## Import verification, 13 December 2026

The pre-import API returned 30 public profiles. The 31 source files contain 562 unique slugs across 298 company keys. After backend release, use the administrator import on /admin/founders. Compare public_total with meta.total on /api/v1/founders?per_page=24 and reconcile differences against preserved or hidden records. Confirm a fresh visit changes card order. This change needs no schema or environment updates. Reverting code leaves imported records intact. Source counts alone do not confirm release or production import.

## Founder search, 13 December 2026

The homepage and directory share one row for search, filters and reset. The panel supports company aliases, role, city or country, verification and a minimum 90-day engagement score. Sector, stage when available and region refine results. The directory also provides a country selector. Company and role must match the same public relationship. The threshold uses measured active-account scores only. Cards with missing measurements remain visible when no threshold is selected.

Escape closes the panel and restores focus to Filters. Reset returns focus to search. Controls target 48 CSS pixels and retain accessible names at compact widths. While pages are still arriving, the button counts available records. The final count follows the public results.

Local checks covered 83 founder tests, type checking, targeted lint and server rendering 562 source profiles. A 100-run local filter benchmark after ten warmups measured a 3.2 ms median and 11.4 ms p95 for Unifonic, CEO and Saudi. These timings exclude network and rendering. Browser layout and production publication remain unverified. No migration or API change is required for the controls. Revert the frontend commit to roll back.

## Independent public cards, 13 December 2026

The owner authorized publication of the 562-card directory without an administrator login. The two public API pages contained 29 matching slugs and one active RABEH identity matched by founder name and company domain. These 30 are excluded from the 532-slug editorial publication list in frontend/src/data/public-editorial-founders.json. The Next.js routes /founder-cards/en and /founder-cards/ar serve only this list. Live cards win on slug or matching name and company domain. Editorial cards link to public sources and confer no membership, score or messaging access.

For a removal or transfer to account management, remove the editorial slug and redeploy the frontend. Backend moderation alone does not edit the separate publication list. Revert this frontend change to return to API-only discovery. Local rendering with both public pages produced 562 unique cards for each language. No database writes or migrations.

## Homepage performance, 13 December 2026

The shared carousel keeps all scroll positions and renders at most 15 full cards for lists longer than 72. The full grid remains available on demand. The search panel mounts its controls only when opened. Homepage category labels load independently of the news archive. Local production builds referenced 838,430 bytes of uncompressed initial JavaScript after the change, down from 1,311,032. The build, type checks, targeted lint and 554 frontend tests passed. Verify keyboard navigation, scrolling, filters and the full grid on release. No API or database changes. Revert the frontend commit to roll back.
