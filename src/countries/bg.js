import { digitArray } from '../digits.js';

// Bulgaria: BG + 9 or 10 digits — three different checksum schemes
function checkBG(n) {
	if (n.length === 9) {
		// Legal entities
		const d = digitArray(n);
		let total = 0;
		d.slice(0, 8).forEach((digit, i) => {
			total += digit * (i + 1);
		});
		let check = total % 11;
		if (check === 10) {
			total = 0;
			d.slice(0, 8).forEach((digit, i) => {
				total += digit * (i + 3);
			});
			check = total % 11;
			if (check === 10) check = 0;
		}
		return check === d[8];
	}
	// 10-digit: physical persons (EGN), foreigners (PNF), or misc
	const d = digitArray(n);
	// EGN
	const month = parseInt(n.slice(2, 4));
	if ((month >= 1 && month <= 12) || (month >= 21 && month <= 32) || (month >= 41 && month <= 52)) {
		const mults = [2, 4, 8, 5, 10, 9, 7, 3, 6];
		let total = 0;
		d.slice(0, 9).forEach((digit, i) => {
			total += digit * mults[i];
		});
		let check = total % 11;
		if (check === 10) check = 0;
		if (check === d[9]) return true;
	}
	// PNF (foreigners)
	{
		const mults = [21, 19, 17, 13, 11, 9, 7, 3, 1];
		let total = 0;
		d.slice(0, 9).forEach((digit, i) => {
			total += digit * mults[i];
		});
		if (total % 10 === d[9]) return true;
	}
	// Misc
	{
		const mults = [4, 3, 2, 7, 6, 5, 4, 3, 2];
		let total = 0;
		d.slice(0, 9).forEach((digit, i) => {
			total += digit * mults[i];
		});
		const check = 11 - (total % 11);
		if (check === 10) return false;
		if (check === 11 && d[9] === 0) return true;
		return check % 11 === d[9];
	}
}

export default {
	name: 'Bulgaria',
	regex: /^BG(\d{9,10})$/,
	check: checkBG,
};
