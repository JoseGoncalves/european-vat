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
