# Reverb CI recovery and finished-event cleanup — 20 December 2026

## Observed failure

- Current `main` is `3d9d241d5dd5126c6523a047b5c1322a08ccefab`. CI run 1164 passed frontend, pnpm packaging and production guardrails, but all three supported PHP jobs stopped at `composer audit`.
- The audit reports four advisories in locked `laravel/reverb` 1.12.0: one high, one medium and two low. Each advisory affects versions below 1.14.0.
- After the EO Riyadh at a Glance closing time, the page still exposed dress, preliminary weather and calendar-planning controls even though registration was closed.

## Bounded implementation

- Code head `d0e0a7658148d79384ef3742f487827f105018a8` locks Reverb 1.14.0, copies its declared requirements and tagged source reference, and adds the release's `max_channels_per_connection` configuration with the upstream default of 1000. `composer.json` is unchanged.
- The ended-event state removes planning-only sections and calendar shortcuts in Arabic and English while retaining the programme, speakers, partners, poster, directions and share actions. Metadata now describes a completed event instead of requesting an RSVP.
- The existing deterministic public-forms browser gate exercises the same page before and after closing at mobile and desktop widths. It retains the stable event entry point and selectors in the Feature Map.

## Verification

- Before: main CI run 1164 — three of six jobs passed; PHP 8.3, 8.4 and 8.5 failed at the same Reverb audit.
- After code: pull-request CI run 1165 — six of six jobs passed on `d0e0a765`, including clean Composer audits, the supported PHP matrix, production guardrails, standalone packaging and the frontend browser/accessibility suite.
- Local source checks on 20 December: `npm run content:check` reports 562 founders, 298 companies, 190 stories, zero integrity problems and 407 founder reviews due; `npm run content:test` passes 14/14. Composer is unavailable in this executor, so the native hosted PHP matrix is authoritative.
- Read-only production checks on 20 December: frontend and API health/readiness return HTTP 200; frontend revision is `null`, the API exposes no revision, and `/api/openapi.json` remains HTTP 404.

Documentation changes create a new exact PR head. The prior code-head result is historical until that final head repeats hosted CI. Promotion also requires two independent different-model 10/10 holdouts and an independent GitHub `APPROVED` review.

## Release, data and rollback boundaries

This candidate does not deploy the frontend or backend, import catalog records, apply a migration, grant a role, inspect production data or change hosting settings. The checked-in catalogs remain source snapshots, not proof of production import or membership.

Rollback is a reviewed source revert to the previous lock/config and page behavior. A backend rollback would reintroduce the four Reverb advisories and must not be promoted; use the previous serving artifact only as an emergency availability measure while preserving the security incident record. After a separately authorized deployment, verify Reverb operation, the bilingual ended-event page, both serving revisions and all 19 production probes.
