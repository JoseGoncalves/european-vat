export interface VATResult {
	/** Whether the number has its country's format and check digits. */
	valid: boolean;
	/** The two characters the number starts with, e.g. "PT", "EL", "CH". Absent for an unknown prefix. */
	country?: string;
	/** The country's English name. Absent for an unknown prefix. */
	countryName?: string;
	/** The number without its prefix and separators. Absent for an unknown prefix. */
	number?: string;
	/** The whole number in one canonical spelling. Only on a valid result. */
	vat?: string;
	/** Why the number is not valid. Only on an invalid result. */
	error?: string;
}

/** Validate a VAT number given as one string, its country prefix first. */
export function validateVAT(vat: string): VATResult;

/** Validate a VAT number given as its country (VAT prefix or ISO 3166-1 alpha-2 code) and the rest, separately. */
export function validateVATNumber(country: string, number: string): VATResult;

/** The VAT prefix of a country, by its ISO 3166-1 alpha-2 code ("GR" → "EL", "CH" → "CHE"). */
export function vatPrefix(iso2: string): string;

/** The supported countries, by the two characters their VAT numbers start with. */
export function supportedCountries(): { code: string; name: string }[];
