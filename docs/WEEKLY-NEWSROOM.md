# Wosool weekly newsroom

The Arabic and English [weekly briefing](https://wosool.org/news#weekly-briefing) pairs short updates with a practical implication for founders and a direct source. The current edition appears above the searchable daily newsroom. Older editions are available in the edition selector. The skyline masthead links directly to the briefing and daily feed. Each weekly card groups the update with its founder takeaway and source. Daily search covers the feed, and its featured story and pagination follow the existing visit order.

## Publication

The daily feed places its featured story in the same grid as the other stories. A page of 12 forms four rows of three on desktop, six rows of two on tablets and a single column on phones. When searches or the final page return fewer stories, the opening row absorbs any remainder so the closing rows match. Results retain their reading order in Arabic and English. The browser check in `frontend/scripts/check-news-discovery.mjs` covers pagination, search and row alignment.

The existing Wosool daily news and founders task prepares the weekly edition on Sundays, based on the Riyadh date. The inaugural edition was prepared on Wednesday, 2 December 2026. The first scheduled Sunday is 6 December. The monthly subscriber email has its own publication schedule.

1. Review the past seven days of published news, issuer announcements and official opportunities, starting with Saudi Arabia and then the GCC and MENA. Use dates from the original source, and distinguish applications opening from awards made or funds received.
2. Choose developments with a concrete implication for founders. Write original Arabic and English headlines, updates and takeaways. Include the canonical source URL and publisher. Compare with the prior edition and retain new developments or material corrections.
3. Add an edition in [weekly-news-editions.json](../frontend/src/data/weekly-news-editions.json), newest first. Use its actual publication date in Riyadh. On retries, check the Sunday–Saturday week and correct the existing edition if needed. If no new material qualifies, keep the prior edition.
4. Run the weekly-edition test and frontend checks. Publish through the existing Wosool frontend release path and verify the displayed date, links and Arabic/English copy on the public page. The briefing is shipped with the frontend and can be published independently of the daily feed's database import.

The initial edition covers the Madinah Entrepreneurship and Innovation Award, KAUST’s agreement with Riyadh Chamber and Ziina’s funding announcement. Each item links directly to its source.

Check Jawlah (https://jawlah.co/) and Zero to One (https://zto.sa/), including the business newsletter archive (https://www.newsletter.zto.sa/archive), on every daily refresh. Compare publication dates and underlying events with the existing catalog before adding bilingual coverage.

## Source lines in Arabic

Write each story's `sourceName` once, in English, using the usual forms: `Publisher`, `Company press release via Publisher (25 November 2026)` or `Publisher (company announcement)`. Arabic pages translate the connecting words ("press release", "via", "announcement", "citing" and similar) and the date, and keep publisher and company names as written. `frontend/src/lib/news-source.test.ts` fails if any catalog source line would still show English attribution words on an Arabic page; unfamiliar formats are shown unchanged, so extend the phrase list in `frontend/src/lib/news-source.ts` when you add a new one.
