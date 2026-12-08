# Newsroom sources and focus — 8 December 2026

**Internal editorial evidence register.** Keep review notes out of both public locales.

## Context

The owner asked for the news page to stay current and to cover entrepreneurship, private investment and community, Saudi first, with Zero to One (zto.sa) and Jawlah (jawlah.co) as priority sources, a reference on every story and a README update with each change. The standing rules are in the [newsroom guide](../WEEKLY-NEWSROOM.md#editorial-focus-and-source-priority).

## Stories added (both catalog mirrors, 176 → 184)

| Date | Region | Pillar | Story | Reference |
| --- | --- | --- | --- | --- |
| 7 Dec 2026 | Saudi | Private investment | Moody’s and SIMAH to take a minority stake in Tasnif | [Jawlah](https://jawlah.co/69235) |
| 7 Dec 2026 | Saudi | Entrepreneurship | Last-mile costs and Saudi e-commerce margins | [Zero to One newsletter](https://www.newsletter.zto.sa/p/a00) |
| 7 Dec 2026 | Saudi | Community | AI and administrative job outlook, Saudi Arabia and UAE | [Jawlah](https://jawlah.co/69238) |
| 3 Dec 2026 | Saudi | Private investment | National Water Company buys 25% of نورين for SAR 20 million | [Jawlah](https://jawlah.co/69055) |
| 1 Dec 2026 | Saudi | Entrepreneurship | Manafa and SIDF supply-chain financing | [Zero to One](https://zto.sa/7190) |
| 12 Nov 2026 | Saudi | Entrepreneurship | Manafa financing against rental income | [Zero to One](https://zto.sa/7150) |
| 7 Dec 2026 | GCC | Private investment | Retailhub $1.2 million seed, with Saudi expansion | [Jawlah](https://jawlah.co/69247) |
| 7 Dec 2026 | GCC | Private investment | Sarwa $40 million Series C | [Jawlah](https://jawlah.co/69218) |

Each brief was written from the linked article as read on 8 December 2026. Five existing December stories received a pillar tag. A weekly edition dated 8 December 2026 covers the National Water Company, Manafa and Tasnif items.

## Notes on names and gaps

- Jawlah gives the water startup's name only in Arabic (نورين); the English brief says so and does not assign a spelling. Zero to One gives منافع only in Arabic; "Manafa" is the reading used, and the report's "السعودية للطاقة" is rendered "Saudi Energy".
- Left out: Jawlah's report on an Egyptian group's 10% stake in an Omani real-estate crowdfunding platform, because the article gives no Latin spelling for either company; and its item on a new Public Investment Fund ports company, which is sovereign rather than private investment.
- Neither Zero to One article cites an original company release; the briefs attribute the facts to the publisher.

## Feed

`backend/app/Console/Commands/SyncNews.php` now reads `https://zto.sa/feed` on the default daily run, next to Microsoft for Startups. The feed was read on 8 December 2026: RSS, UTF-8, no DOCTYPE, 17 items, links on `zto.sa`. Items are stored as private drafts with the publisher excerpt only; links on other hosts, including the newsletter, are skipped. `https://jawlah.co/feed` returned an error, so Jawlah stays a manual check. Reachability of the feed from the production server has not been tested; a failed read keeps existing news and logs a warning.

## Verification

Frontend `pnpm test`, type-check and lint of changed files; `node --test scripts/content-review.test.mjs`; backend `php artisan test` on PHP 8.3.6 with the platform check ignored. Results are recorded in the changelog entry. No schema or API contract change. After merge, production needs `php artisan wosool:import-news` for the eight stories to reach the API-backed daily feed; the weekly edition ships with the frontend. Not deployed.
