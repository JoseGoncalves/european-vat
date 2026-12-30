// Numbers for each country. `valid` pass, `invalid` have the right format but a
// wrong check digit. Most are from python-stdnum's test data
// (https://github.com/arthurdejong/python-stdnum/tree/master/tests), a few
// invalid ones are a valid number with a digit changed. Kinds that identify a
// private person (birth-date numbers, personal tax ids) are made up instead:
// they pass or fail the checksum, but are no one's. `malformed`, where a country has
// them, have a part that is never issued, whatever their check digits.
export default {
	AT: { valid: ['ATU14243102', 'ATU54299806', 'ATU65020906'], invalid: ['ATU14343102'] },
	BE: { valid: ['BE0202239951', 'BE0441928931', 'BE444503092'], invalid: ['BE0406139583'] },
	BG: {
		valid: [
			'BG103873594',
			'BG131202360',
			'BG200182590',
			// Second weights, needed when the first give 10; then these giving 10 too
			'BG100000086',
			'BG100000550',
			// Personal (EGN), the second with a remainder of 10
			'BG8001010000',
			'BG8001010040',
			// Foreigners (PNF)
			'BG9999000000',
			// Others, the second with a remainder of 0
			'BG9999000018',
			'BG9999000050',
		],
		// BG9999000006 has the check digit of an EGN, but no date
		invalid: ['BG131172009', 'BG100000080', 'BG8001010001', 'BG5621937531', 'BG9999000001', 'BG9999000006'],
	},
	CH: {
		valid: ['CHE176814975MWST', 'CHE108113335MWST', 'CHE112487804MWST'],
		// The second has a check of 10, which is never issued
		invalid: ['CHE276814975MWST', 'CHE100000160'],
	},
	CY: {
		valid: ['CY10246672X', 'CY10285193Z', 'CY10189098G', 'CY66302441V'],
		invalid: ['CY10246672F'],
		malformed: ['CY12404017B'],
	},
	CZ: {
		valid: [
			'CZ25123891',
			'CZ61467839',
			'CZ26780259',
			// A check of 10, giving 0
			'CZ10000020',
			// Born in 1890
			'CZ900101000',
			'CZ530101000',
			'CZ530101001',
			'CZ8001010006',
			'CZ8001010040',
			'CZ8021010041',
			// Women, the second with the 20 more
			'CZ8051010000',
			'CZ8071010013',
			'CZ600000008',
		],
		invalid: ['CZ25557481', 'CZ8001010000', 'CZ600000000'],
		malformed: ['CZ90000005', 'CZ540101000', 'CZ531301000', 'CZ8013010071', 'CZ5302300091'],
	},
	DE: { valid: ['DE113866163', 'DE168347747', 'DE811125440', 'DE100000008'], invalid: ['DE125014855'] },
	DK: { valid: ['DK10503280', 'DK26097789', 'DK20045272'], invalid: ['DK11965658'] },
	EE: { valid: ['EE100931558', 'EE100594102', 'EE101031389'], invalid: ['EE100941558'] },
	EL: { valid: ['EL039868210', 'EL094263543', 'EL999107669', 'EL94051189'], invalid: ['EL094013834'] },
	ES: {
		valid: [
			'ESQ0818001J',
			'ESB79110482',
			'ESW4003922D',
			'ES12345678Z',
			'ESX1234567L',
			'ESY1234567X',
			'ESZ1234567R',
			'ESK1234567L',
		],
		invalid: ['ESA48951310', 'ES12345678A', 'ESX1234567A', 'ESY1234567L', 'ESK1234567A'],
		malformed: ['ESI12345674'],
	},
	FI: { valid: ['FI02459042', 'FI20194885', 'FI22291259'], invalid: ['FI12459042'] },
	FR: {
		valid: ['FR04409414364', 'FR63334214293', 'FR40303265045', 'FR0A100000009'],
		invalid: ['FR04409414264', 'FR0B100000009'],
	},
	GB: {
		// Government departments are GD000-GD499, health authorities HA500-HA999
		valid: ['GB002425728', 'GB521676352', 'GB829959459', 'GB002425728001', 'GBGD499', 'GBHA500'],
		invalid: ['GB102425728', 'GB102425728001'],
		malformed: ['GBGD500', 'GBHA499', 'GB002425728000'],
	},
	HR: { valid: ['HR33392005961', 'HR81793146560'], invalid: ['HR33392005962'] },
	HU: { valid: ['HU12509403', 'HU12840937', 'HU10402434'], invalid: ['HU22509403'] },
	IE: {
		valid: ['IE1234567T', 'IE1234567FA', 'IE1234567OB', 'IE1A23456W'],
		invalid: ['IE1234567A', 'IE1234567AA', 'IE1234567AB', 'IE1A23456A'],
	},
	IT: {
		valid: ['IT01404480202', 'IT01687870137', 'IT05460820961'],
		invalid: ['IT11404480202'],
		malformed: ['IT12420705597', 'IT34776898628', 'IT00000000018'],
	},
	LT: {
		valid: [
			'LT119511515',
			'LT250266219',
			'LT354991917',
			'LT100000000013',
			// Second weights, needed when the first give 10; then these giving 10 too
			'LT100001414',
			'LT100000810',
			'LT100000000716',
			'LT100000006810',
		],
		invalid: ['LT219511515', 'LT100001410', 'LT100000000010', 'LT100000000710'],
		malformed: ['LT904601726', 'LT100000000001'],
	},
	LU: { valid: ['LU10059929', 'LU15027442', 'LU21989666'], invalid: ['LU20059929'] },
	LV: {
		valid: [
			'LV40003521600',
			'LV40003777428',
			'LV44103040262',
			'LV01018010000',
			'LV32000000000',
			'LV33000000001',
			'LV39000000002',
		],
		invalid: ['LV40003189715', 'LV01018010001'],
		malformed: ['LV30028010006'],
	},
	MT: { valid: ['MT10396417', 'MT16134207', 'MT19661023'], invalid: ['MT20396417'] },
	NL: {
		valid: ['NL001241643B01', 'NL001162938B28', 'NL007394913B01', 'NL4495445B01', 'NL68357370B01'],
		invalid: ['NL101241643B01'],
		malformed: ['NL009122746B00'],
	},
	PL: { valid: ['PL5211355116', 'PL7010098470', 'PL7881154591'], invalid: ['PL6211355116'] },
	PT: { valid: ['PT500019720', 'PT502971142', 'PT507859146'], invalid: ['PT600019720'] },
	RO: { valid: ['RO11358544', 'RO18779508', 'RO4257679'], invalid: ['RO21358544'] },
	SE: {
		valid: ['SE202100500001', 'SE556433592401', 'SE556644662001', 'SE800101000101', 'SE800161000801'],
		invalid: ['SE302100500001', 'SE800101000001'],
		malformed: ['SE801301000701', 'SE800230000501'],
	},
	SI: { valid: ['SI26808498', 'SI50223054', 'SI73567906'], invalid: ['SI36808498'] },
	SK: {
		valid: ['SK2022749619', 'SK2020257679', 'SK2021853504', 'SK1020000003'],
		invalid: ['SK3022749619', 'SK1020000000'],
	},
	XI: {
		// The forms of a GB number
		valid: ['XI432525179', 'XI002425728', 'XI432525179001', 'XIGD499', 'XIHA500'],
		invalid: ['XI532525179', 'XI532525179001'],
		malformed: ['XIGD500', 'XIHA499', 'XI432525179000'],
	},
};
