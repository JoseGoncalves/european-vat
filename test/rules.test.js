import { describe, expect, test } from 'vitest';
import { validateVAT } from '../src/index.js';

describe('accepts', () => {
	test.each(['PT700000003', 'PT720000009', 'PT770000002', 'PT780000005'])(
		'a Portuguese number of the other ranges starting with 7: %s',
		(vat) => {
			expect(validateVAT(vat).valid).toBe(true);
		},
	);
});

describe('rejects', () => {
	test.each([
		['PT450000001', 'Portuguese NIF of non-residents taxed by withholding only'],
		['PT710000006', 'Portuguese entity taxed by withholding only'],
	])('right check digits in the wrong format: %s (%s)', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: false, error: 'Invalid format' });
	});
});
