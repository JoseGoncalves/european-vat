# Contributing

## Reporting a wrong result

The most useful report is a number this library gets wrong. Please include:

- **the number**, as you have it. Use a business's number, which is public (on its invoices, its website, or [VIES](https://ec.europa.eu/taxation_customs/vies/)), never a private person's;
- **what you expected** (valid or invalid) and what `validateVAT` returned;
- **how you know**: a VIES or national-register result, or the rule from an official specification.

A report that a number is valid is only acted on with such a source: a number can pass VIES and still be outside the format this library checks, and the other way round.

## Changing the code

Each country is one module in `src/countries/`, with its name, its format (a regular expression whose first group is the number without the prefix) and its check function. A fix comes with tests: add the number to `test/numbers.js`, under `valid` or `invalid` for its country.

```sh
npm install
npm test               # the test suite
npm run test:coverage  # the test suite, with a coverage report
npm run test:stdnum    # agreement with python-stdnum's current test numbers
npm run lint
npm run format
```

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) (`fix:`, `feat:`, `chore:`, …): releases and the changelog are made from them.
