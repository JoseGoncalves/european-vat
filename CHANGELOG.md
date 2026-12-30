## [3.1.1](https://github.com/JoseGoncalves/european-vat/compare/v3.1.0...v3.1.1) (2026-12-30)

### Bug Fixes

* reject UK branch numbers ending in 000 ([ad9c725](https://github.com/JoseGoncalves/european-vat/commit/ad9c7251f7812031cd074191b4191010199c6c65))
* reject UK branch numbers made of zeros ([8cf366e](https://github.com/JoseGoncalves/european-vat/commit/8cf366e338de02745dffe3f024684c3b3899362f))

### Internal

* remove unreachable code from the checksums ([fc046a2](https://github.com/JoseGoncalves/european-vat/commit/fc046a23faf823314ed29d0c1f66b9bcfdf75be6))

## [3.1.0](https://github.com/JoseGoncalves/european-vat/compare/v3.0.0...v3.1.0) (2026-12-29)

### Features

* report numbers with a part never issued as an invalid format ([1c4b876](https://github.com/JoseGoncalves/european-vat/commit/1c4b8769ee67e236ff61ea9c14e9ccd08c9e97de))

### Bug Fixes

* accept all Latvian personal codes without a birth date ([cef20de](https://github.com/JoseGoncalves/european-vat/commit/cef20dedbe3bd31981f5a8fc4e42aa859c930a11))
* accept Irish numbers with any second letter from A to I ([8276aef](https://github.com/JoseGoncalves/european-vat/commit/8276aefcb285ad72e8919cc45227eea3418f344f))
* reject Portuguese numbers starting with 45 or 71 ([16bc8d2](https://github.com/JoseGoncalves/european-vat/commit/16bc8d2b4e5e752de835b2632c0b625af5cc0794))
* reject Swedish personal numbers with an impossible birth date ([f6718c6](https://github.com/JoseGoncalves/european-vat/commit/f6718c6315c3e9e8897d68ed2d4a0488e7a9c5d7))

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
