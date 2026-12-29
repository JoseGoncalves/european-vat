// What counts as a VAT number, as the table in the README gives it.
// The numbers of private persons are made up: right check digits, but no one's.
import { describe, expect, test } from 'vitest';
import { validateVAT } from '../src/index.js';

describe('accepts', () => {
	test.each(['PT502011378', 'ESB79110482', 'IT01404480202', 'NL001241643B01', 'SE556433592401'])(
		"a company's number: %s",
		(vat) => {
			expect(validateVAT(vat).valid).toBe(true);
		},
	);

	test.each(['PT700000003', 'PT720000009', 'PT770000002', 'PT780000005'])(
		'a Portuguese number of the other ranges starting with 7: %s',
		(vat) => {
			expect(validateVAT(vat).valid).toBe(true);
		},
	);

	test.each([
		['NL100000000B23', 'Dutch number since 2020, not made from the BSN'],
		['IE1234567FA', 'Irish number since 2013'],
		['IE1234567OB', 'Irish number with another second letter'],
		['SK1020000003', 'Slovak tax number, not a birth number'],
	])("a sole trader's number: %s (%s)", (vat) => {
		expect(validateVAT(vat).valid).toBe(true);
	});

	test.each([
		['CZ8001010006', 'Czech birth number'],
		['EL123456783', 'Greek AFM'],
		['ES12345678Z', 'Spanish DNI'],
		['ESX1234567L', 'Spanish NIE'],
		['ESK1234567L', 'Spanish NIF of a child'],
		['ESL1234567L', 'Spanish NIF of a non-resident'],
		['ESM1234567L', 'Spanish NIF of a foreigner'],
		['HR12345678903', 'Croatian OIB'],
		['IE1234567FA', 'Irish PPS number'],
		['LV01018010000', 'Latvian personal code'],
		['PT100000002', 'Portuguese NIF'],
		['SE800101000101', 'Swedish personal number + 01'],
		['SI12345679', 'Slovenian tax number'],
	])('a personal identifier used as a VAT number: %s (%s)', (vat) => {
		expect(validateVAT(vat).valid).toBe(true);
	});

	// Replaced in 2024, but the check digit rule of the new numbers isn't known: see bg.js
	test('a Bulgarian EGN, no longer used as a VAT number: BG8001010000', () => {
		expect(validateVAT('BG8001010000').valid).toBe(true);
	});
});

describe('rejects', () => {
	test.each([
		['BE80010100107', 'Belgian national number'],
		['DE11234567890', 'German Steuer-ID'],
		['EE38001010009', 'Estonian personal code'],
		['FI0101809004', 'Finnish personal identity code'],
		['FR0100000000366', 'French SPI number'],
		['HU8000000008', 'Hungarian personal tax number'],
		['ITMRTMTT25D09F205Z', 'Italian codice fiscale'],
		['PL80010100000', 'Polish PESEL'],
		['PT450000001', 'Portuguese NIF of non-residents taxed by withholding only'],
		['RO1800101010007', 'Romanian CNP'],
		['SK8001010006', 'Slovak birth number'],
	])('a personal identifier not used as a VAT number: %s (%s)', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: false, error: 'Invalid format' });
	});

	test.each([
		['PT024895075', 'starts with 0'],
		['PT710000006', 'Portuguese entity taxed by withholding only'],
		['DK07440359', 'starts with 0'],
		['SE556433592402', "doesn't end in 01"],
		['AT14243102', 'has no U'],
		['PT000000000', 'all zeros'],
	])('right check digits in the wrong format: %s (%s)', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: false, error: 'Invalid format' });
	});

	test.each([
		['NL009122746B00', 'B00'],
		['CY12000000F', 'starts with 12'],
		['IT12345672013', 'office code 201'],
		['CZ8013010071', 'month 13'],
		['LV30028010006', '30 February'],
		['SE801301000701', 'month 13'],
		['SE800230000501', '30 February'],
	])('right check digits, but a part never issued: %s (%s)', (vat) => {
		expect(validateVAT(vat)).toMatchObject({ valid: false, error: 'Invalid format' });
	});

	test('an EU OSS number', () => {
		expect(validateVAT('EU372022452')).toEqual({ valid: false, error: 'Unknown country prefix: EU' });
	});
});
