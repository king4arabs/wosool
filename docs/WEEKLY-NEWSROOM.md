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

## Editorial focus and source priority

Set by the owner on 8 December 2026. Every daily refresh and weekly edition follows these rules.

1. **Three pillars only.** A story is published when it is about entrepreneurship (founders, SMEs, programmes, operating lessons), private investment (funding rounds, funds, acquisitions, corporate and strategic stakes) or community (talent, events, awards, networks). Tag each story with at least one of `Entrepreneurship`, `Private investment` or `Community`; `frontend/src/lib/news-feed.test.ts` fails for any story dated from 1 December 2026 without one. General macro, sovereign or consumer news is left out unless it changes a founder's decision.
2. **Saudi first, then GCC, MENA and the world.** Fill the day's coverage with qualifying Saudi stories before adding regional ones. The same test fails if recent Saudi stories are outnumbered by GCC stories.
3. **Priority Saudi sources, checked on every refresh:**

| Source | Where to look | How it arrives |
| --- | --- | --- |
| Zero to One · صفر لواحد | [News](https://zto.sa/), [business newsletter archive](https://www.newsletter.zto.sa/archive) | `news:sync` reads `https://zto.sa/feed` daily and stores private drafts for review; the newsletter is read by hand |
| Jawlah · جولة | [News](https://jawlah.co/news), [reports](https://jawlah.co/reports) | Read by hand; no working feed was found on 8 December 2026 |

   Then Saudi Press Agency, issuer and regulator announcements, and the regional publishers already in the catalog. Both mirrors must hold at least one current story from each priority source.
4. **Always add a reference.** Every story and weekly item carries the publisher name and the canonical `https` link to the article it summarises. Use the date printed by the source. When the source gives a name only in Arabic, say so in the English copy instead of inventing a spelling, and leave out a story whose company names cannot be confirmed.
5. **Compare before adding.** Check publication dates and the underlying event against the existing catalog so the same announcement is not published twice from two publishers.
6. **Update the README.** Each newsroom change updates the README index and the changelog in the same PR.

Feed drafts are discovery, not verification: an editor confirms the claim, writes the bilingual brief and adds key facts before anything is public.

## Source lines in Arabic

Write each story's `sourceName` once, in English, using the usual forms: `Publisher`, `Company press release via Publisher (25 November 2026)` or `Publisher (company announcement)`. Arabic pages translate the connecting words ("press release", "via", "announcement", "citing" and similar) and the date, and keep publisher and company names as written. `frontend/src/lib/news-source.test.ts` fails if any catalog source line would still show English attribution words on an Arabic page; unfamiliar formats are shown unchanged, so extend the phrase list in `frontend/src/lib/news-source.ts` when you add a new one.
