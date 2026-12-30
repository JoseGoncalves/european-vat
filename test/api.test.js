import { describe, expect, test } from 'vitest';
import { supportedCountries, validateVAT, validateVATNumber, vatPrefix } from '../src/index.js';
import numbers from './numbers.js';

describe('validateVAT', () => {
	test('returns the parts of a valid number', () => {
		expect(validateVAT('PT502011378')).toEqual({
			valid: true,
			country: 'PT',
			countryName: 'Portugal',
			number: '502011378',
			vat: 'PT502011378',
		});
	});

	test('ignores spaces, hyphens, dots and case', () => {
		expect(validateVAT(' pt 502-011.378 ')).toMatchObject({ valid: true, vat: 'PT502011378' });
	});

	test.each([
		['DK: 21599336', 'DK21599336'],
		['CZ 800101/0006', 'CZ8001010006'],
		['BE (0)468.561.072', 'BE0468561072'],
	])('ignores the punctuation in %s', (input, vat) => {
		expect(validateVAT(input)).toMatchObject({ valid: true, vat });
	});

	test.each([undefined, null, 42, '', '   '])('refuses %j', (input) => {
		expect(validateVAT(input)).toEqual({ valid: false, error: 'Input is empty or not a string' });
	});

	test('refuses an unknown prefix', () => {
		expect(validateVAT('XX123')).toEqual({ valid: false, error: 'Unknown country prefix: XX' });
	});

	test('tells a wrong format from a wrong check digit', () => {
		expect(validateVAT('PT50201137')).toEqual({
			valid: false,
			country: 'PT',
			countryName: 'Portugal',
			number: '50201137',
			error: 'Invalid format',
		});
		expect(validateVAT('PT502011379')).toMatchObject({
			valid: false,
			number: '502011379',
			error: 'Invalid checksum',
		});
	});

	test.each(['PL0000000000', 'PT000000000', 'GB000000000', 'CHE000000000', 'NL000000000B01', 'SE000000000001'])(
		'rejects %s, made of zeros',
		(vat) => {
			expect(validateVAT(vat).valid).toBe(false);
		},
	);

	test.each(['GB000000000001', 'XI000000000001'])('rejects %s, a branch of a number made of zeros', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: false, error: 'Invalid format' });
	});

	test.each(['GBGD000', 'XIGD000'])('accepts %s, as government departments start at 000', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: true, vat });
	});

	test.each(['PT024895075', 'DK07440359'])('rejects %s, which starts with 0', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: false, error: 'Invalid format' });
	});

	test.each(['SK8001010006', 'SK8010010008', 'SK8051010000', 'SK8060010002'])(
		'rejects %s, with the third digit of a Slovak birth number',
		(vat) => {
			expect(validateVAT(vat)).toMatchObject({ valid: false, error: 'Invalid format' });
		},
	);

	test.each([
		['CHE10596917', '10596917'],
		['CH105969179', '105969179'],
		['ATU1424310', 'U1424310'],
		['AT14243102', '14243102'],
	])('leaves the prefix out of the number of the invalid %s', (vat, number) => {
		expect(validateVAT(vat)).toMatchObject({ valid: false, number, error: 'Invalid format' });
	});

	test('drops the Swiss MWST/TVA/IVA/TPV suffix from the canonical spelling', () => {
		expect(validateVAT('CHE-105.969.179 TVA')).toMatchObject({
			valid: true,
			number: '105969179',
			vat: 'CHE105969179',
		});
	});

	test('restores the leading 0 of a 9-digit Belgian number', () => {
		expect(validateVAT('BE 444.503.092')).toMatchObject({ valid: true, number: '444503092', vat: 'BE0444503092' });
		expect(validateVAT('BE0444503092').vat).toBe('BE0444503092');
	});

	test('restores the leading 0 of an 8-digit Greek number', () => {
		expect(validateVAT('EL 94051189')).toMatchObject({ valid: true, number: '94051189', vat: 'EL094051189' });
	});

	test('restores the leading zeros of a short Dutch number', () => {
		expect(validateVAT('NL4495445B01')).toMatchObject({ valid: true, number: '4495445B01', vat: 'NL004495445B01' });
	});

	test.each([...'ABCDEFGHJUV'])('writes the check character of a Spanish %s number as a digit', (type) => {
		for (const number of [`${type}28015865`, `${type}2801586E`]) {
			expect(validateVAT(`ES${number}`)).toMatchObject({ valid: true, number, vat: `ES${type}28015865` });
		}
	});

	test.each([...'NPQRSW'])('writes the check character of a Spanish %s number as a letter', (type) => {
		for (const number of [`${type}08019002`, `${type}0801900B`]) {
			expect(validateVAT(`ES${number}`)).toMatchObject({ valid: true, number, vat: `ES${type}0801900B` });
		}
	});

	test('writes a Spanish check of 0 as 0 or J', () => {
		expect(validateVAT('ESA1000004J').vat).toBe('ESA10000040');
		expect(validateVAT('ESP10000040').vat).toBe('ESP1000004J');
	});

	test.each(['ES12345678Z', 'ESX1234567L', 'ESK1234567L'])('keeps the personal Spanish number %s', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: true, vat });
	});

	test('gives the U of an Austrian number as part of it', () => {
		expect(validateVAT('ATU14243102')).toMatchObject({ valid: true, number: 'U14243102', vat: 'ATU14243102' });
	});
});

describe('validateVATNumber', () => {
	test('takes the prefix and the number separately', () => {
		expect(validateVATNumber('pt', '502 011 378')).toEqual(validateVAT('PT502011378'));
	});

	test.each([
		['CH', '105969179', 'CHE105969179'],
		['CHE', '105969179', 'CHE105969179'],
		['GR', '094051189', 'EL094051189'],
		['EL', '094051189', 'EL094051189'],
		[' gr ', '094051189', 'EL094051189'],
	])('takes the country as a VAT prefix or an ISO code: %j', (country, number, vat) => {
		expect(validateVATNumber(country, number)).toMatchObject({ valid: true, vat });
	});

	test.each(supportedCountries())('takes the country and number validateVAT returns for $code', ({ code }) => {
		for (const input of numbers[code].valid) {
			const { country, number, vat } = validateVAT(input);
			expect(validateVATNumber(country, number)).toMatchObject({ valid: true, vat });
		}
	});

	test('refuses an Austrian number without its U, as VIES does', () => {
		expect(validateVATNumber('AT', '14243102')).toMatchObject({ valid: false, error: 'Invalid format' });
	});

	test.each([
		['ATU', '14243102', 'ATU'],
		['P', 'T505002892', 'P'],
		['pt5', '05002892', 'PT5'],
		['XX', '123', 'XX'],
	])('refuses the unknown country %j', (country, number, prefix) => {
		expect(validateVATNumber(country, number)).toEqual({
			valid: false,
			error: `Unknown country prefix: ${prefix}`,
		});
	});

	test.each([
		['PT', undefined],
		['PT', null],
		['PT', ' '],
		[undefined, '502011378'],
		['', '502011378'],
	])('refuses %j, %j', (country, number) => {
		expect(validateVATNumber(country, number)).toEqual({ valid: false, error: 'Input is empty or not a string' });
	});
});

describe('vatPrefix', () => {
	test.each([
		['PT', 'PT'],
		['GR', 'EL'],
		['CH', 'CHE'],
		['gr', 'EL'],
		['pt', 'PT'],
		['constructor', 'CONSTRUCTOR'],
	])('%s → %s', (iso2, prefix) => {
		expect(vatPrefix(iso2)).toBe(prefix);
	});

	test.each([undefined, null, 42])('returns %s, not a string, as it is', (iso2) => {
		expect(vatPrefix(iso2)).toBe(iso2);
	});
});

describe('supportedCountries', () => {
	test('lists the 27 EU member states, the United Kingdom, Northern Ireland and Switzerland', () => {
		const codes = supportedCountries().map(({ code }) => code);
		expect(codes).toHaveLength(30);
		expect(codes).toEqual(expect.arrayContaining(['EL', 'GB', 'XI', 'CH']));
		expect(codes).not.toContain('GR');
	});
});
