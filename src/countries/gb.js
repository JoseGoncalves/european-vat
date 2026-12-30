import { digitArray } from '../digits.js';

// United Kingdom: GB + 9 digits (12 for a branch trader, whose last 3 are not
// checked), or GD/HA + 3 digits (government departments / health authorities).
// MOD 97, or MOD 9755 for numbers issued from 2010 (first 3 digits ≥ 100).
export function checkGB(n) {
	if (/^(GD|HA)/.test(n)) return true; // no check digits
	const mults = [8, 7, 6, 5, 4, 3, 2];
	let total = parseInt(n.slice(7, 9), 10);
	digitArray(n.slice(0, 7)).forEach((d, i) => {
		total += d * mults[i];
	});
	const remainder = total % 97;
	if (parseInt(n.slice(0, 3), 10) >= 100) return [0, 42, 55].includes(remainder);
	return remainder === 0;
}

// The first 9 digits are above 000000000, and a branch trader's last 3 above 000 (p. 8):
// https://bmf.gv.at/dam/jcr:d6794f8f-d321-43df-9840-1a841f9bf5dc/BMF_UID_Konstruktionsregeln_Stand_November%202020.pdf
function isWellFormedGB(n) {
	if (n.startsWith('000000000')) return false;
	return n.length !== 12 || !n.endsWith('000');
}

export default {
	name: 'United Kingdom',
	regex: /^GB(\d{9}|\d{12}|GD[0-4]\d{2}|HA[5-9]\d{2})$/,
	isWellFormed: isWellFormedGB,
	check: checkGB,
};
