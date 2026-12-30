# european-vat

[![NPM Version](https://img.shields.io/npm/v/european-vat)](https://www.npmjs.com/package/european-vat)
[![Minified size](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdeno.bundlejs.com%2F%3Fq%3Deuropean-vat&query=%24.size.uncompressedSize&label=minified%20size&color=blue&cacheSeconds=21600)](https://bundlejs.com/?bundle&q=european-vat)
[![NPM Downloads](https://img.shields.io/npm/dm/european-vat?cacheSeconds=21600)](https://npm-stat.com/charts.html?package=european-vat)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?logo=typescript)](https://www.typescriptlang.org/)

Format and check-digit validation of VAT identification numbers for the 27 EU member states, the United Kingdom and Switzerland. It runs in Node.js and the browser, and makes no network calls.

It checks that a number **can** exist: right length and characters for its country, and a correct check digit. Whether a business actually holds it is a question for the tax authorities: [VIES](https://ec.europa.eu/taxation_customs/vies/) for EU numbers, HMRC for UK ones and the [UID register](https://www.uid.admin.ch/) for Swiss ones.

### What counts as a VAT number

| Number | Example | Result |
| --- | --- | --- |
| Company's VAT number | `PT502011378` | valid |
| Sole trader's VAT number | `NL100000000B23` | valid |
| Personal identifier also used as a VAT number | `ES12345678Z` (Spanish DNI) | valid |
| Personal identifier not used as a VAT number | `PL80010100000` (Polish PESEL) | `Invalid format` |
| Right check digits, but not in the VAT format | `SE801301000701` (birth date in month 13) | `Invalid format` |
| Right format, but wrong check digits | `PT505002893` | `Invalid checksum` |

A valid result doesn't mean that the holder is registered for VAT: where a personal identifier is also the VAT number, everyone has one, registered or not.

## Install

```sh
npm install european-vat
```

ESM only; Node.js 22 or later. Type definitions are included.

## Usage

```js
import { validateVAT, validateVATNumber, vatPrefix, supportedCountries } from 'european-vat';

validateVAT('PT 505 002 892');
// { valid: true, country: 'PT', countryName: 'Portugal', number: '505002892', vat: 'PT505002892' }

validateVAT('PT505002893');
// { valid: false, country: 'PT', countryName: 'Portugal', number: '505002893', error: 'Invalid checksum' }

validateVAT('XX123');
// { valid: false, error: 'Unknown country prefix: XX' }

validateVATNumber('PT', '505002892'); // the same as validateVAT('PT505002892')

vatPrefix('GR'); // 'EL': the prefix a country's VAT numbers are written with, by its ISO 3166-1 code
supportedCountries(); // [{ code: 'AT', name: 'Austria' }, …]
```

### `validateVAT(vat)`

Takes the whole number, country prefix first. Spaces and the punctuation `-` `.` `:` `/` `(` `)` are ignored, and so is case: `DK: 21599336`, `CZ 800101/0006` and `BE (0)468.561.072` are all read. Returns:

| Field         | When              | Value                                                                      |
| ------------- | ----------------- | -------------------------------------------------------------------------- |
| `valid`       | always            | `true` when the format and the check digits are right                      |
| `country`     | known prefix      | the first two characters: `PT`, `EL` for Greece, `CH` for Switzerland      |
| `countryName` | known prefix      | the country's English name                                                 |
| `number`      | known prefix      | the number without its prefix and separators                               |
| `vat`         | valid number only | the whole number in one spelling, to store or compare numbers by           |
| `error`       | invalid only      | `Input is empty or not a string`, `Unknown country prefix: XX`, `Invalid format` or `Invalid checksum` |

`vat` is the input in upper case and without separators. Where a country's numbers can be written in more than one way, it is always the same one:

- **Belgium, Greece, the Netherlands:** leading zeros left out are put back: `BE444503092` → `BE0444503092`.
- **Spain:** the last character of a company number can be written as a digit or as a letter (`0` = `J`, `1` = `A`, … `9` = `I`). `vat` has the letter if the number starts with N, P, Q, R, S or W, and the digit otherwise: `ESP08019002` → `ESP0801900B`, `ESA2801586E` → `ESA28015865`. Personal numbers don't change.
- **Switzerland:** the `MWST`, `TVA`, `IVA` or `TPV` suffix is dropped: `CHE105969179 TVA` → `CHE105969179`.

### `validateVATNumber(country, number)`

The same, with the country and the rest given separately, as from a country picker and a text field. The country is its VAT prefix or its ISO 3166-1 alpha-2 code: `EL` or `GR`, `CHE` or `CH`.

### `vatPrefix(iso2)`

The prefix a country's VAT numbers start with, by its ISO 3166-1 alpha-2 code. It differs from that code for Greece (`EL`, as the EU VAT Directive writes it) and Switzerland (`CHE`); any other code comes back as it is, in upper case.

### `supportedCountries()`

The supported countries as `{ code, name }`, `code` being what `validateVAT` returns as `country`.

## Supported countries

Austria, Belgium, Bulgaria, Croatia, Cyprus, the Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Latvia, Lithuania, Luxembourg, Malta, the Netherlands, Poland, Portugal, Romania, Slovakia, Slovenia, Spain and Sweden; the United Kingdom (including branch traders, government departments and health authorities), Northern Ireland (`XI`, which takes the same numbers) and Switzerland (UID, with or without its suffix).

Not supported: EU OSS scheme numbers (`EU…`) and Romanian personal numeric codes (CNP) used as VAT numbers.

Bulgarian individuals' VAT numbers issued since 2024 may be rejected as `Invalid checksum`: they are made from a [service number of the National Revenue Agency](https://nra.bg/wps/portal/nra/actualno/NAP-promenia-slujebno-DDS-nomer-naFL), whose check digit rule we haven't found published. Company numbers are not affected.

## Testing

`npm test` runs the test suite: valid and invalid numbers for every country, and numbers [jsvat](https://github.com/se-panfilov/jsvat) gets wrong. `npm run test:stdnum` downloads [python-stdnum](https://github.com/arthurdejong/python-stdnum)'s current test numbers (about 700 valid and 100 invalid) and checks that this library agrees with them; a weekly workflow runs it too.

## Background

This library started as the validator of two web apps, written to replace jsvat when it stopped being maintained (it is now archived). Its checksums were written from these sources and checked against python-stdnum's results:

- [VAT identification number](https://en.wikipedia.org/wiki/VAT_identification_number) on Wikipedia, for the formats and checksum algorithms
- [python-stdnum](https://github.com/arthurdejong/python-stdnum), whose test data the tests use
- [jsvat](https://github.com/se-panfilov/jsvat), as a cross-reference

## Contributing

Bug reports are welcome, above all a real number this library gets wrong: see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
