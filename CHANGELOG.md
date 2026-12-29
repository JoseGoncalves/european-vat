## [3.0.0](https://github.com/JoseGoncalves/european-vat/compare/v2.0.0...v3.0.0) (2026-12-29)

### ⚠ BREAKING CHANGES

* the number of an Austrian VAT number now starts with
  its U, so ATU14243102 gives U14243102 instead of 14243102. Add a U to
  the start of any Austrian number you have stored. vat doesn't change.

### Bug Fixes

* check the country on its own in validateVATNumber ([703997f](https://github.com/JoseGoncalves/european-vat/commit/703997f77978b01d825d22f789e2642e844dd6a5))
* include the U in the number of Austrian VAT numbers ([361fb06](https://github.com/JoseGoncalves/european-vat/commit/361fb069b50235df664fa196e9939211c1d6be8d))
* reject Slovak numbers with a 6 as the third digit ([cfb37e0](https://github.com/JoseGoncalves/european-vat/commit/cfb37e0188415c860b78d1c14316d38cf6f30d4c))

## [2.0.0](https://github.com/JoseGoncalves/european-vat/compare/v1.0.0...v2.0.0) (2026-12-26)

### ⚠ BREAKING CHANGES

* the vat of a Spanish company number now ends in a letter
  for types N, P, Q, R, S and W, and in a digit for the others, so
  ESP08019002 gives ESP0801900B. Validate again any Spanish company numbers
  you have stored, and store the new vat.

### Breaking Changes

* give Spanish company numbers one spelling in vat ([e87f02c](https://github.com/JoseGoncalves/european-vat/commit/e87f02c2363d17b981bf0412f24d3b073548c970))

## [1.0.0](https://github.com/JoseGoncalves/european-vat/compare/v0.1.0...v1.0.0) (2026-12-22)

### ⚠ BREAKING CHANGES

* the vat of a Belgian number given with 9 digits now has
  10, so BE444503092 gives BE0444503092. Add a 0 after BE to any 9-digit
  Belgian numbers you have stored.

### Breaking Changes

* restore the leading 0 of 9-digit Belgian numbers in vat ([8c4fb59](https://github.com/JoseGoncalves/european-vat/commit/8c4fb59bc06fe064ae752cf46fd60c4e74e3f017))

### Bug Fixes

* accept ISO country codes in validateVATNumber, and tighten checks ([700be75](https://github.com/JoseGoncalves/european-vat/commit/700be75b2df93483da555d49a6a2da25539dbb86))
* correct the Czech, Cypriot, Italian and Lithuanian checks ([0f6fb94](https://github.com/JoseGoncalves/european-vat/commit/0f6fb94c8e52b3916205c871d417f948e51ed92c))
