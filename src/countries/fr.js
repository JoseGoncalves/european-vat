import { digitArray } from '../digits.js';

// France: FR + 2-char key + 9 digits (SIREN). The SIREN is Luhn-checked, except
// Monaco's, which start 000.
function checkFR(n) {
	const siren = n.slice(2);
	const luhn = digitArray(siren)
		.reverse()
		.reduce((sum, d, i) => sum + (i % 2 ? ((d * 2) % 10) + Math.floor(d / 5) : d), 0);
	if (!siren.startsWith('000') && luhn % 10 !== 0) return false;
	if (/^\d{11}$/.test(n)) {
		const key = parseInt(n.slice(0, 2), 10);
		return (12 + 3 * (parseInt(siren, 10) % 97)) % 97 === key;
	}
	// Alphanumeric key: its two characters' values, over an alphabet without I or O
	const alphabet = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ';
	const [a, b] = [alphabet.indexOf(n[0]), alphabet.indexOf(n[1])];
	const check = /\d/.test(n[0]) ? a * 24 + b - 10 : a * 34 + b - 100;
	return (parseInt(siren, 10) + 1 + Math.floor(check / 11)) % 11 === check % 11;
}

export default {
	name: 'France',
	regex: /^FR([A-HJ-NP-Z\d][A-HJ-NP-Z\d]\d{9})$/,
	check: checkFR,
};
