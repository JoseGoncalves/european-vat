# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`european-vat` validates the format and check digits of VAT numbers for the 27 EU member states, the United Kingdom (`GB`, and `XI` for Northern Ireland) and Switzerland (`CHE`). Plain JavaScript, ESM only, no build step: the package ships `src/` and the hand-written `index.d.ts`. Its one runtime dependency is `@sindresorhus/is`, used for all type checks.

Apps store the returned `vat` string as an identifier and match records on it, so **a change to the canonical `vat` of a number that is already valid is a breaking change** (`breaking:` commit), even if the number stays valid.

## Commands

```bash
npm test               # Vitest
npm run test:coverage  # Vitest with a coverage report
npm run test:stdnum    # downloads python-stdnum's test numbers and compares
npm run lint
npm run format         # Prettier; format:check in CI
```

## Architecture

- **`src/index.js`** — the public API (`validateVAT`, `validateVATNumber`, `vatPrefix`, `supportedCountries`). `validateVAT` strips separators, upper-cases, picks the country by the first two characters, matches its `regex` and runs its `isWellFormed` and `check` on the regex's first group.
- **`src/countries/<code>.js`** — one module per prefix, default-exporting `{ name, regex, check, isWellFormed?, prefix?, canonical? }`. `isWellFormed(number)` holds the format rules a regex can't express, such as birth dates: a number failing it, or the regex, is an `Invalid format`, and only one failing `check` an `Invalid checksum`. `prefix` is what the number is written with where that is longer than its key (`CHE`). `canonical(number)` overrides the `vat` spelling (Belgium, Greece and the Netherlands restore leading zeros, Spain writes a company's check character as the digit or letter its type takes, Switzerland drops its suffix). Registered in `src/countries/index.js`, keyed by prefix (`EL` for Greece).
- **`index.d.ts`** — types for the public API; keep it in step with `src/index.js`.
- **`test/numbers.js`** — valid and wrong-check-digit numbers per country, mostly from python-stdnum's test data. `test/countries.test.js` requires every supported country to have both.
- **`scripts/check-stdnum.js`** — the agreement check against python-stdnum's live test files; its `UNSUPPORTED` list names the number kinds deliberately not handled. The `python-stdnum` workflow (`stdnum.yml`) runs it weekly and on demand, not on push, since python-stdnum's test numbers change without notice: push CI stays deterministic, and a drift shows as a failed scheduled run.

## Releases

Same setup as `vue-keycloak`: releases are **triggered manually** with the `Release` workflow (`workflow_dispatch`, with a `dry_run` input), and `semantic-release` derives the version, changelog, tag and npm publish from Conventional Commits (`release.config.js`; `breaking:` → major, `refactor:` → patch). Publishing uses npm **trusted publishing (OIDC)**, with no `NPM_TOKEN`. There is deliberately no local release script: preview a release with the workflow's `dry_run`.

semantic-release and its `changelog` and `git` plugins are **not dependencies**: `release.yml` runs them with `npx -p`, pinned by major version, so the copy of npm they bundle (and its audit warnings) stays out of `npm install`. Bump the majors there by hand (Dependabot doesn't see them). semantic-release 26 needs Node ≥ 26.13, which the workflow uses.

The first version, `0.1.0`, is published by hand, since a trusted publisher is configured in the package's settings on npmjs.com, which exist only once the package does. It is tagged `v0.1.0`, so semantic-release continues from it. It does not treat 0.x specially: the first `breaking:` commit releases 1.0.0.
