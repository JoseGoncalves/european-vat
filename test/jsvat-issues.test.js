// Numbers jsvat gets wrong (https://github.com/se-panfilov/jsvat, archived with
// these unfixed), so this library doesn't repeat them.
import { expect, test } from 'vitest';
import { validateVAT } from '../src/index.js';

test.each([
	['BE1006023325', 'jsvat #135'],
	['BE1001686633', 'jsvat #129'],
	['FRK7399859412', 'jsvat #134'],
	['XI432525179', 'jsvat #118'],
])('accepts %s (%s)', (vat) => {
	expect(validateVAT(vat).valid).toBe(true);
});

test.each([
	['FRK7399859312', 'jsvat #134'],
	['FRL7399859412', 'jsvat #134'],
	['PL1234567890', 'jsvat #131'],
	['PL0000000000', 'jsvat #131'],
	['LV01018010001', 'jsvat accepts it'],
	['NL009122746B00', 'jsvat accepts it'],
])('rejects %s (%s)', (vat) => {
	expect(validateVAT(vat).valid).toBe(false);
});

test('rejects an Italian codice fiscale, which is not a VAT number (jsvat #110)', () => {
	expect(validateVAT('ITMRTMTT25D09F205Z')).toMatchObject({ valid: false, error: 'Invalid format' });
});
