import { isArray, isNonEmptyStringAndNotWhitespace, isPlainObject, isString } from '@sindresorhus/is';
import { COUNTRIES } from './countries/index.js';

/**
 * Validate a VAT number given as one string, its country prefix first.
 * Spaces and the punctuation - . : / ( ) are ignored, and so is case.
 *
 * @param {string} vat - e.g. "PT502011378", "PT 502 011 378", "de345789003"
 * @returns {import('../index.js').VATResult}
 */
export function validateVAT(vat) {
	if (!isNonEmptyStringAndNotWhitespace(vat)) {
		return { valid: false, error: 'Input is empty or not a string' };
	}

	const normalised = vat.toUpperCase().replace(/[\s\-.:/()]/g, '');
	const prefix = normalised.slice(0, 2);
	const country = COUNTRIES[prefix];

	if (!isPlainObject(country)) {
		return { valid: false, error: `Unknown country prefix: ${prefix}` };
	}

	const match = normalised.match(country.regex);
	if (!isArray(match)) {
		// Swiss numbers are written with more than the two characters: CHE
		const written = isString(country.prefix) && normalised.startsWith(country.prefix) ? country.prefix : prefix;
		return {
			valid: false,
			country: prefix,
			countryName: country.name,
			number: normalised.slice(written.length),
			error: 'Invalid format',
		};
	}

	const number = match[1];
	// All zeros passes most checksums, but no country issues it
	if (/^0+$/.test(number) || country.isWellFormed?.(number) === false) {
		return { valid: false, country: prefix, countryName: country.name, number, error: 'Invalid format' };
	}
	if (!country.check(number)) {
		return { valid: false, country: prefix, countryName: country.name, number, error: 'Invalid checksum' };
	}

	return {
		valid: true,
		country: prefix,
		countryName: country.name,
		number,
		vat: country.canonical?.(number) ?? normalised,
	};
}

/**
 * Validate a VAT number given as its country and the rest, separately.
 *
 * @param {string} country - its VAT prefix or ISO 3166-1 alpha-2 code, e.g. "PT", "EL" or "GR" (case-insensitive)
 * @param {string} number - the number without its country prefix
 * @returns {import('../index.js').VATResult}
 */
export function validateVATNumber(country, number) {
	if (!isNonEmptyStringAndNotWhitespace(country) || !isNonEmptyStringAndNotWhitespace(number)) {
		return { valid: false, error: 'Input is empty or not a string' };
	}

	const prefix = vatPrefix(country.trim());
	// CHE is the only prefix taken that is longer than its key in COUNTRIES
	if (prefix !== 'CHE' && !Object.hasOwn(COUNTRIES, prefix)) {
		return { valid: false, error: `Unknown country prefix: ${prefix}` };
	}
	return validateVAT(prefix + number);
}

// The prefix a VAT number is written with, where it differs from the ISO code
const VAT_PREFIXES = new Map([
	['GR', 'EL'],
	['CH', 'CHE'],
]);

/**
 * The VAT prefix of a country, by its ISO 3166-1 alpha-2 code.
 * Greece uses EL (VAT Directive art. 215), Switzerland CHE (the UID's alpha-3).
 *
 * @param {string} iso2 - e.g. "PT", "GR", "CH" (case-insensitive)
 * @returns {string} e.g. "PT", "EL", "CHE"
 */
export function vatPrefix(iso2) {
	if (!isString(iso2)) return iso2;
	const code = iso2.toUpperCase();
	return VAT_PREFIXES.get(code) ?? code;
}

/**
 * The supported countries, by the two characters their VAT numbers start with.
 *
 * @returns {{ code: string, name: string }[]}
 */
export function supportedCountries() {
	return Object.entries(COUNTRIES).map(([code, { name }]) => ({ code, name }));
}
