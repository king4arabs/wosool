# EO Riyadh at a Glance — artwork and release verification

The [event page](https://wosool.org/events/eo-riyadh-wow-2026) uses an original illustrated winter-evening garden and a generated dress-code reference, not documentary photographs of the venue or actual attendees. Sections below dated before 7 December 2026 describe the earlier golf venue and are kept as history; the current state is under [Almashtal venue](#almashtal-venue--7-december-2026).

| Asset | Placement |
| --- | --- |
| `frontend/public/events/wow-2026/hero-visitor-center.webp` | Owner-supplied 2048 × 1367 WebP for the hero, events feature and first card image (13 December 2026) |
| `frontend/public/events/wow-2026/dress-winter.jpg` | Shared sprite for four full-body dress-code options |

The venue photograph is served locally without re-encoding. The hero uses the existing official EO Riyadh logo and text contrast overlays. The avatars retain head-to-toe views with bilingual HTML captions. Original generated artwork is illustrative. No new sponsorship claims are introduced.

## Acceptance checks

- Verify both asset URLs return HTTP 200 with image content after deployment.
- Verify the hero displays at 320, 390, 768 and 1440 CSS pixels in English and Arabic, with readable text and working buttons.
- Verify all six avatar crops remain visible, with no text from the sprite or neighboring figures leaking into the crop.
- Run frontend lint, type-check, tests and production build; do not mark any unrun check as passed.
- Verify the existing registration form and Luma handoff are unchanged.
- Confirm the active Hostinger frontend revision separately from GitHub merge status.

No new configuration, database migration or dependency change. Roll back to the previous successful source/hosting revision if necessary.

Return to the [README](../README.md) or [changelog](../CHANGELOG.md).

## Public experience refinement — 2026-11-24

- Compact hero, horizontal event navigation, directions/QR card, agenda and avatar captions. Avoid nested main landmarks; PublicLayout supplies the main landmark.
- Remove redundant explanatory copy, retain explicit attendance approval, membership verification, privacy consent and historical climate labels. Empty partner rail presents a partnership enquiry link rather than an unverified announcement.
- Registration API, Luma destination, partner approval rules, deployment configuration and dependencies remain unchanged.
- Verify at 320, 390, 768 and 1440 CSS pixels in Arabic and English: no horizontal page overflow; every submenu item reachable; hero and six avatars visible; keyboard focus visible; directions and registration actions usable. Verify both saved and fresh registration states and the weather qualification. Source inspection completed; CI and actual browser/production verification remain pending.

## Agenda styling — 25 November 2026

The organizer-supplied schedule includes Asr at 2:45 PM, the 3–5 PM golf tournament (first come, first served), a 4:30 PM winners announcement within that block, the 5:30 PM formal opening and 7 PM main session with special guests. Maghrib and Isha retain their previous time slots. Verify actual local prayer times with the organizer before the event. Check Arabic and English text, logical-start accent borders, legible foreground contrast and all ten rows on mobile and desktop. Colors are supplementary: all activities have explicit textual labels. No change to registration, event hours, location, dependencies or hosting. CI and live verification remain separate.

## Venue relocation — 30 November 2026

The organizer changed the venue to [Riyadh Golf Club](https://riyadhgolf.com/), Riyadh. The 3–5 PM activity is now [Experience RGC](https://riyadhgolf.com/experience-rgc) / تجربة قولف; first-come-first-served remains. Verify the new local QR code and directions, metadata, calendar location, emails and migrated database record. Existing decorative golf artwork is not a photograph of the new venue. No event time, membership or approval changes. Update the independent Luma listing and notify previously registered attendees through the organizer's approved process; previously delivered emails and downloaded calendar files cannot be silently changed.

## Event rename — 1 December 2026

The organizer renamed the event to **EO Riyadh at a Glance**. The existing canonical URL, event identity, calendar UID, ticket link and participant records are preserved. The updated display title is used on the public event and listing pages, metadata, sharing links, calendar summary and future ticket emails. A guarded database migration renames the former title without changing any approvals or registration data. Verify the deployed title and independently update the external Luma listing; previously delivered emails and downloaded calendars are not retroactively edited.

## Rescheduled date — 1 December 2026

The event now takes place Friday 18 December 2026 at Riyadh Golf Club, 3:00–11:00 PM Asia/Riyadh. The 5:30–8:30 PM official programme and published agenda remain unchanged. The existing event URL, registration records, approvals, Luma URL and ICS UID remain intact; the calendar sequence increases to 5. Verify the canonical event record has 12:00–20:00 UTC on 18 December, the public banner and registration closure use 23:00 Riyadh time on that date, and new email invitations show 18 December. Reconfirm local prayer slots for the new date. Deploy the backend migration and frontend together; update the independent Luma listing and inform existing attendees through the organizer's approved process. Prior emails and imported calendar copies cannot be edited retroactively. CI and production verification remain separate.

## Weather and evening clothing — 1 December 2026

The 18 December Riyadh long-range outlook retrieved on 1 December indicates an approximate daily high of 20°C and daily low of 9°C ([Meteum](https://meteum.ai/weather/en/riyadh/month?amp=1)); other long-range providers give different values. These are citywide preliminary estimates, not hourly event-site measurements. The public section labels the figures accordingly and links to the latest available Riyadh forecast. Recheck nearer the event and update the displayed estimates if needed. Warm winter clothing is recommended for the evening in the weather and dress-code sections and future RSVP emails.

## Event partners — 1 December 2026

The organizer requested five logos in this order: LAMARKA (`/partners/lamarka.png`), Misk Foundation (`/partners/misk.svg`), CODE by MCIT (`/partners/code.png`), The Garage (`/partners/the-garage.png`), and Monsha’at (`/partner-ecosystem/monshaat-official.png`). Reused the reviewed existing artwork and links from the [partner asset register](PARTNER-CAROUSEL-2026-10-11.md) and [Monsha’at asset review](research/EO-BOARD-LINKS-2026-11-12.md). The event-specific migration appends missing records to the existing canonical event's administrator-managed roster, with published status for new organizer-requested records; existing entries, including hidden ones, remain intact. No other event or sponsorship agreement is changed. Admins can hide, reorder, add or remove logos via the existing partner editor. Public display uses the existing filtered API, not a fallback that would override an admin's removal. Verify the five logo responses, white LAMARKA contrast, CODE/Monsha’at framing and original colors, website links, mobile horizontal scrolling and desktop alignment. Migration and API regression tests are added; production rollout and CI are not yet verified.

## Supplied logo additions and single-row alignment

The organizer supplied original PICNIC, AXN Events and Riyadh Golf Club logo JPEGs. The PNGs under `frontend/public/events/wow-2026/partners/` were prepared directly from those originals by removing their solid-color backgrounds, cropping transparent margins and preserving the mark proportions and colors (antialiased indexed-alpha PNGs, 340×49, 322×180 and 340×82 respectively). No generated replacement logos are used. The white AXN and LAMARKA marks retain a dark contrast surface. AXN identity and website were checked against https://www.weareaxn.com/. All eight logos use one non-wrapping grid row with equal 116px-minimum columns, equal height, contain sizing and scrolling on narrow screens. Verify desktop at 1440px, iPhone widths, RTL/LTR arrows, link targets and image loads. The additional migration preserves previous partner entries including hidden entries. Existing event registration and approval workflows are unchanged. CI and production verification remain pending.

## Reliable partner visibility — 1 December 2026

The public `/events/eo-riyadh-wow-2026#partners` section renders the eight organizer-requested, already committed local logo assets before the API completes and retains them if the event roster is unavailable or unconfigured. A successful configured API response (including an intentional empty array), or a nonempty legacy published response, overrides this snapshot. The additive `partner_roster_configured` boolean exposes only configuration presence, not unpublished partner names or counts. No additional migration is required; the two prior partner migrations remain required for admin management. The static fallback may temporarily show the organizer-approved roster during an outage even if the administrator has since changed it. Other events receive no default. Verify direct anchor navigation, all eight logo loads, configured empty and partial responses, failed requests, narrow-screen scrolling, and production revision. Frontend tests use `npm test`; backend coverage uses `php artisan test --filter=GlanceEventPartnersTest`. Full checks and production verification are not yet run.

## Continuous event partner strip

The event's `#partners` section uses the existing rightward carousel engine in an opt-in logo-strip-only mode. The eight approved local assets retain original proportions and colors, equal frame dimensions and even spacing. Identical groups loop with decreasing LTR scroll offset in both languages. Touch and keyboard browsing are retained, with an icon-only pause/resume control; the OS reduced-motion preference instead renders a static single scrollable row. No enquiry placeholder or explanatory/view-all note is rendered, including for an intentionally empty configured roster. Other carousel consumers keep their existing controls and layout. The published roster and approved fallback behavior are unchanged. Added `node scripts/check-event-partner-strip.mjs` to the existing CI browser matrix after Firefox/WebKit installation; it checks the fallback, eight marks, equal one-row alignment, page containment, rightward motion, pause and reduced-motion behavior in both languages at 320/390/768/1440px. Tests and actual live deployment remain unverified at source publication.

## Almashtal venue — 7 December 2026

The organizer moved the event to **Almashtal, Riyadh** (المشتل، الرياض), Friday 18 December 2026, 4:00–11:00 PM Asia/Riyadh, with the official programme at 5:30–8:30 PM. Directions: <https://maps.app.goo.gl/FyYgXaJ7Lcz85TAdA> (also encoded in `location.svg`).

- The agenda opens with 4:00–5:30 PM "Winter Afternoon & Open Networking" / "لقاء مفتوح وعصرية الشتاء". Golf slots, golf dress options and the club website link are removed.
- Dress code: "Smart Casual – Winter Attire" / "أزياء شتوية أنيقة". `dress-winter.jpg` holds the four retained avatars cropped from the earlier generated sheet.
- `hero-winter-evening.jpg` is an original vector illustration rendered to JPEG (1600×800). It does not depict the real venue. Replace it with an authorized Almashtal photograph when the organizer supplies one, keeping the same path or updating the page, events index, `event-artwork.ts`, the layout metadata and `cover_image_url`.
- Migration `2026_12_07_210000_move_wow_event_to_almashtal.php` updates the canonical record field by field, only where the previous published value is still present. The event id, slug, ICS UID, Luma URL, registrations, approvals and partner roster are preserved. The ICS sequence is 6.
- The Riyadh Golf Club logo remains in the partner roster pending an organizer decision. The Luma listing is managed outside this repository and must be updated by the organizer.

## Misk City venue — 8 December 2026

The owner moved the event to **Misk City, Riyadh** (مدينة مسك، الرياض; Mohammed Bin Salman Nonprofit City), superseding Almashtal above. Date, hours, agenda, dress code and artwork are unchanged. Directions: <https://maps.app.goo.gl/ehQBpNZwBrGZ62Ln7> (also encoded in `location.svg`).

- `partners/misk-city.webp` is the supplied transparent 492 × 142 logo used for Hosting Partner and the partner carousel. The carousel also resolves the previous PNG URL to this asset.
- Migration `2026_12_08_150000_move_wow_event_to_misk_city.php` changes venue fields only where the Almashtal values are still present and swaps the roster entry in place. The ICS sequence is 7.
- The Luma listing must be updated by the organizer. The hero background changed the same day; see [Misk City hero background](#misk-city-hero-background--8-december-2026).

The release checks below apply with the Misk City venue, map link and logo.

## Hena Experience Center, speakers and schedule — 10 December 2026

The owner named the venue as **Misk City, Hena Experience Center** (مدينة مسك، مركز هنا للتجارب), superseding the "Misk City, Riyadh" wording above. Directions: <https://maps.app.goo.gl/i9NnbjgV14UZ3g537> (also encoded in `location.svg`). Date and hours are unchanged.

- Speakers: `speakers/nabil-alnoor.webp` and `speakers/meshari-alwashmi.webp` are owner-supplied portraits cropped square to 384×384; reuse permission was not independently verified. Names, roles and X handles are in `frontend/src/lib/glance-speakers.ts` and feed both the Speakers section and the 5:30 PM agenda slot.
- Agenda: four slots (4:00–5:00 PM, 5:00 PM, 5:30 PM, 8:00 PM) in `frontend/src/lib/glance-agenda.ts`.
- Migration `2026_12_10_120000_move_wow_event_to_hena_experience_center.php` changes venue fields only where the previous Misk City values are still present. The ICS sequence is 8.
- The Luma listing must be updated by the organizer.

The release checks below apply with the Hena Experience Center venue and map link; also check that both speaker portraits load and the X links open.

## Saturday 19 December schedule — 10 December 2026

The owner moved the event to **Saturday 19 December 2026, 2:30 PM – 6:30 PM** Asia/Riyadh, superseding the Friday 18 December date and 4:00–11:00 PM hours above. Venue, map link, speakers and partners are unchanged.

- Agenda (`frontend/src/lib/glance-agenda.ts`): 2:30 PM welcome reception and Asr prayer; 3:00 PM opening remarks, introductions and founder panel; 5:00 PM Maghrib prayer; 5:30–6:30 PM open networking until Isha prayer. There is no dinner slot.
- Migration `2026_12_10_150000_reschedule_wow_event_to_december_19.php` sets start and end to 11:30 and 15:30 UTC only where the 18 December schedule is still present. The ICS sequence is 9. Direct registration closes at 6:30 PM on 19 December.
- The weather panel keeps the long-range outlook retrieved for 18 December; only its heading date changed.
- People already registered are not notified by this change, and the Luma listing must be updated by the organizer.

- Moderator and special thanks (owner-supplied, 10 December): `glanceModerator` and `glanceThanks` in `frontend/src/lib/glance-speakers.ts` feed the moderator card, the 3:00 PM agenda slot and the special-thanks band under the hero.

The release checks below apply with the 19 December date and 2:30–6:30 PM hours.

## Daytime hero — 10 December 2026

The owner supplied a daytime architectural rendering of Misk City for the event-page hero, matching the afternoon schedule. It is stored as `hero-misk-city-day.jpg` (1344×756, as supplied, converted from PNG to JPEG) and replaces the evening rendering `hero-misk-city.jpg`, which is removed. The existing dark gradient over the hero is unchanged so the white title, facts and buttons stay readable. Reuse permission for the rendering was not independently verified. The events index card and the stored cover image keep `hero-winter-evening.jpg`.

Verify after deployment: `/events/wow-2026/hero-misk-city-day.jpg` returns HTTP 200 with image content, and the hero text is readable in Arabic and English at 320, 390, 768 and 1440 px.

## Venue wording: Visitor Center, Misk City — 10 December 2026

The owner renamed the venue to **Visitor Center, Misk City** (مركز الزوار، مدينة محمد بن سلمان غير الربحية (مدينة مسك)), superseding the "Misk City, Hena Experience Center" wording above. The directions link and QR code are unchanged. Migration `2026_12_10_170000_rename_wow_event_venue_to_visitor_center.php` updates the stored venue fields where the previous wording is still present; the ICS sequence is 10. The release checks below apply with this venue wording.

## Share image — 10 December 2026

Link previews for the event page use `share-misk-city.jpg` (1200×630, cropped from `hero-misk-city-day.jpg`) through Open Graph and X card metadata in the event layout. After deployment, check that `/events/wow-2026/share-misk-city.jpg` returns the image and re-scrape the page in the platform's preview tool if an old image persists.

Release checks after deployment: Arabic and English page at 390px and desktop width; venue card, hero button and QR code open the map link; hero shows 4:00 PM – 11:00 PM; `/events/wow-2026/event.ics` starts at 13:00 UTC; `/api/v1/events/eo-riyadh-wow-2026` returns the new location, `starts_at` 13:00 UTC and Arabic text; registration, OTP and ticket email on a controlled inbox; existing registration count unchanged before and after `php artisan migrate --force`; social preview shows the new image; `node scripts/production-smoke.mjs`.

## Misk City hero background — 8 December 2026

The owner supplied an evening architectural rendering of Misk City for the event-page hero. It is stored as `hero-misk-city.jpg` (1600×985, resized from the supplied 2480×1526 JPEG) and replaces the illustrated garden in the hero only. It is a rendering, not a photograph of the event or its attendees, and reuse permission was not independently verified.

- The hero keeps its contrast overlays, logo, text and buttons. Focal point: `object-[62%_center]` on phones and `object-[center_60%]` from the `sm` breakpoint, so the building stays in view beside the text.
- `hero-winter-evening.jpg` still serves the events index feature, the card fallback in `event-artwork.ts`, the Open Graph image and `cover_image_url`. Move those to the new file only on an owner decision.
- Verify after deployment: `/events/wow-2026/hero-misk-city.jpg` returns HTTP 200 with image content; the hero is readable in Arabic and English at 320, 390, 768 and 1440 CSS pixels; buttons work. Only static composites at 1440px and 390px were reviewed at source publication.

## 13 December 2026 — Hosting partner

The hosting partner stands alone. The previous Special Thanks message and both portrait cards have been removed in both languages.

## After the event — 18 December 2026

Registration closes at 6:30 PM Riyadh on 19 December 2026. `glanceEndsAt` in `frontend/src/lib/glance-agenda.ts` controls the event page, its registration panel and the featured card on `/events`; `WowRegistrationController::ensureOpen` and `event.ics` hold the same instant, and a frontend test fails if they differ. If the schedule moves, change all three and the stored event record together.

From that time the event page shows "Registration closed" with a link to upcoming events, and `/events` drops the featured card. Since 20 December the event page also drops what only helps someone planning to attend: the dress code, the weather outlook and the Google/Apple/Outlook calendar shortcuts. The programme, speakers, partners, poster, directions and share links stay. The page's search description no longer asks for an RSVP. Verify after deployment by opening both pages after 6:30 PM in Arabic and English: no form, no console errors.
