import { describe, expect, test } from 'vitest';
import { supportedCountries, validateVAT } from '../src/index.js';
import numbers from './numbers.js';

describe.each(supportedCountries())('$code ($name)', ({ code, name }) => {
	const { valid = [], invalid = [], malformed = [] } = numbers[code] ?? {};

	test('has test numbers', () => {
		expect(valid.length).toBeGreaterThan(0);
		expect(invalid.length).toBeGreaterThan(0);
	});

	test.each(valid)('accepts %s', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: true, country: code, countryName: name });
	});

	test.each(invalid)('rejects %s', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: false, country: code, error: 'Invalid checksum' });
	});

	if (malformed.length) {
		test.each(malformed)('rejects the format of %s', (vat) => {
			expect(validateVAT(vat)).toMatchObject({ valid: false, country: code, error: 'Invalid format' });
		});
	}
});
