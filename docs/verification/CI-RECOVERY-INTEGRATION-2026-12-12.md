# CI recovery integration — 12 December 2026

## Scope

This candidate combines two already-isolated repairs on top of current `main` (`fb2b84babb26bbf903db4a8b6754ef1a49fcaf2b`):

- frontend browser-check and English About parity work from PR #367 head `014eaa61c09404dc42c5d131d934fa3ff334ae5a`;
- the verified minimal Composer security lock from PR #370 head `538d0235be229b38313cdf89aee68b884e9030f6`.

It does not include the older runner-pin PR #369 because the exact PR #367 frontend job completed successfully on the hosted runner, including Chromium, Firefox, WebKit and the accessibility matrix.

## Reproduced failures

PR #367 completed the frontend, pnpm and production-guardrail jobs, but all PHP 8.3, 8.4 and 8.5 jobs stopped at `composer audit` on the inherited lock. PR #370 proved the replacement lock removes the 20 advisories and passes 437 backend tests / 4,222 assertions on hosted PHP 8.5, but its frontend job exposed the calendar assertion fixed by PR #367.

## Candidate acceptance

The integration must pass, on one exact head:

1. Composer validation, clean installation and a zero-advisory audit on PHP 8.3, 8.4 and 8.5.
2. The complete frontend unit, build, browser and accessibility jobs.
3. Content parity and review checks. The latest hosted observation is 562 founders, 298 companies, 184 stories, zero integrity problems and 365 founder reviews due.
4. Two independent different-model 10/10 holdouts.
5. Independent GitHub approval on the same head.

A green source candidate is not deployment. Production frontend/backend revisions, OpenAPI availability and imported production data remain separate release evidence.

## Rollback

Before merge, close the integration PR. After merge but before deployment, revert the integration commits. After a separately approved deployment, restore the prior reviewed frontend and backend revisions through the existing deployment process; do not alter production data or credentials.
