# Saudi events refresh and Saudi-first ordering — 8 December 2026

**Internal editorial evidence register.** Keep review notes, counts and method out of both public locales. The public calendar shows concise event copy and the organizer or source link only.

## Context

The owner asked for the external conference calendar at [wosool.org/events](https://wosool.org/events) to be updated with Saudi events first. Several Saudi conferences were rescheduled by their organizers in October–November 2026, so the calendar still showed dates that had already been withdrawn. Source: `frontend/src/data/ecosystem-events.json` (96 → 106 records). These remain discovery records only: no Wosool event rows, RSVPs, invitations or partner claims are created.

## Dates corrected (same record, new organizer dates)

| Record | Was | Now | Evidence checked 8 Dec 2026 |
| --- | --- | --- | --- |
| `cityscape-global-2026` | 16–19 Nov 2026 | 1–4 Feb 2027, RECC Malham | [Organizer](https://cityscapeglobal.com/welcome-to-cityscape-global-2026) |
| `idc-cio-saudi-2026` | 17–18 Nov 2026 | 25–26 Jan 2027, Fairmont Riyadh | [Organizer](https://event.idc.com/event/idc-cio-summit-ksa/) |
| `blackhat-mea-2026` | 1–3 Dec 2026 | 31 May–2 Jun 2027 | [Intelligent CIO, 12 Nov 2026](https://www.intelligentcio.com/blog/2026/11/12/black-hat-mea-postponed-until-may-2027/); public link stays the [organizer page](https://blackhatmea.com/overview), which blocks automated reading |
| `bicsi-riyadh-2027` | 18–19 Jan 2027 | 1–2 Jun 2027, Fairmont Riyadh | [Organizer](https://bicsi-saudi.org/events/) |
| `10dx-ksa-2027` | 19 Jan 2027 | 8 Jun 2027 | [Organizer](https://www.10dxsummit.com/events/ksa) |
| `rlc-riyadh-2027` | 1–2 Feb 2027 | 6–7 Apr 2027, Fairmont Riyadh | [Organizer](https://rlcglobalforum.com/) |
| `superreturn-saudi-2027`, `superreturn-lp-boardroom-2027` | 25–26 Jan 2027 | 19–20 Apr 2027 (LP breakfast 19 Apr) | [Organizer agenda](https://informaconnect.com/superreturn-saudi-arabia/agenda/1/) |
| `global-ai-show-riyadh-2027` | 2–3 Feb 2027 | 12–13 Jul 2027 | [Organizer](https://www.globalaishow.com/riyadh/) |

## Saudi events added

| Dates | City | Event | Access | Source |
| --- | --- | --- | --- | --- |
| 11–12 Dec 2026 | Riyadh | IS CyberNext 2026 · Final Stage | application | [Organizer](https://iscybernext.com/en) |
| 12–14 Jan 2027 | Riyadh | Future Minerals Forum 2027 | registration | [Organizer](https://www.futuremineralsforum.com/); city per the [ministry announcement](https://www.globalminingreview.com/mining/06102026/riyadh-to-host-sixth-edition-of-future-minerals-forum-in-january-2027/) |
| 21–25 Mar 2027 | Riyadh | 11th World Water Forum | registration | [Organizer](https://worldwaterforum.org/) |
| 23–25 Mar 2027 | Riyadh | TOURISE Summit 2027 | invitation (by request) | [Organizer](https://www.tourise.com/); dates per the [TOURISE release](https://www.hospitalitynet.org/news/4134422/tourise-unveils-2027-summit-under-the-theme-alliances-that-move-the-world) |
| 29–31 Mar 2027 | Jeddah | Cityscape West KSA 2027 | registration | [Tahaluf release via Zawya](https://www.zawya.com/en/press-release/events-conferences/cityscape-expands-into-western-saudi-arabia-with-launch-of-cityscape-west-ksa-413772) |
| 12–13 Apr 2027 | Riyadh | Human Capability Initiative 2027 | registration | [Organizer](https://humancapabilityinitiative.org/ar/faq) |
| 12–15 Apr 2027 | Riyadh | DeepFest 2027 | registration | [Organizer](https://deepfest.com/) |
| 25–28 Oct 2027 | Riyadh | Global Health Exhibition 2027 | registration | [Organizer](https://www.globalhealthsaudi.com/) |
| 25–28 Oct 2027 | Riyadh | Future Investment Initiative 10 | invitation | [FII Institute release, 12 Nov 2026](https://fortune.com/press-releases/fii-institute-new-dates-fii10-oct-2027-2026-11-12/) |
| 16–18 Nov 2027 | Riyadh | Global Logistics Forum 2027 | registration | [Organizer](https://www.glforum.org/en) |

## Re-checked and unchanged

Digital Risk & Revenue Assurance (12–13 Jan 2027), Real Estate Future Forum (25–27 Jan), G[P]RC Riyadh (26–27 Jan), Saudi Franchise Expo Riyadh (26–28 Jan), LEAP (12–15 Apr), World Energy Congress (26–29 Apr), Money20/20 Middle East (14–16 Sep 2027): organizer pages show the stored dates. Saudi Makes Future (14–16 Dec 2026) is confirmed by third-party listings; its stored organizer link returned an error to the checker.

## Saudi-first ordering

`calendarPriority` (in `frontend/src/lib/founder-calendar.ts`) ranks Wosool programme, community and Saudi calendar entries first, then external events in Riyadh, the rest of the Kingdom, GCC, MENA and the world. The agenda stays chronological, counts events already under way as starting on the first day shown, and orders each day by that rank. The selected-day list and the month-grid cells use the same order. Filters, copy and layout are unchanged.

## Not added or still open

- **Organizer page shows no dates:** GDX Summit (stored 8–9 Dec 2026), Global Security & Technology Summit (stored 18–20 Dec 2026), Jeddah Fintech Week (stored 23–24 Jan 2027; the site still titles it 2026). Left as stored; confirm with the organizers.
- **Past November 2026 records not re-verified:** Seamless Saudi Arabia, Accounting & Business Expo, Saudi Franchise Expo Jeddah, SAIF, OPEX First, ASPA at KAUST, OT Security First, Global Logistics Forum 2026. The Seamless FAQ link now returns a not-found page that advertises 2–3 Nov 2027; the Global Logistics Forum site now advertises only November 2027.
- **No organizer-published dates found:** Biban (the official site still shows the 2024 edition; listings disagree on 2026), PIF Private Sector Forum 2027, Capital Markets Forum 2027, GAIN Summit, Esports World Cup 2027 (month only).
- **Listed by aggregators only:** iktva Forum (11–14 Jan 2027, Dhahran; official site blocks automated reading), Cityscape Global 2027 (15–18 Nov 2027), Future Hospitality Summit (13–14 Apr 2027, Madinah).

## Verification

`pnpm test` in `frontend/`: 516/516 passed. `pnpm type-check` and `eslint` on the four changed library files passed. Production build, browser checks and backend tests were not run. Frontend data and ordering only: no API, schema, migration or hosting change. Not deployed; hosted CI, merge and live verification are pending.
