import { digitArray } from '../digits.js';

// Czech Republic: CZ + 8-10 digits — complex, three types
function checkCZ(n) {
	if (n.length === 8) {
		// Legal entities (never starting with 9)
		if (n[0] === '9') return false;
		const mults = [8, 7, 6, 5, 4, 3, 2];
		const d = digitArray(n);
		let total = 0;
		d.slice(0, 7).forEach((digit, i) => {
			total += digit * mults[i];
		});
		let check = 11 - (total % 11);
		if (check === 10) check = 0;
		if (check === 11) check = 1;
		return check === d[7];
	}
	if (n.length === 9 && n[0] === '6') {
		// Special cases: weights 8..2 over digits 2-8, the first digit skipped
		const total = digitArray(n.slice(1, 8)).reduce((sum, d, i) => sum + d * (8 - i), 0);
		return (((8 - ((10 - (total % 11)) % 11)) % 10) + 10) % 10 === Number(n[8]);
	}
	if (n.length === 9) {
		// Individuals type 1: YYMMDD + 3 (mod 11 check)
		let month = parseInt(n.slice(2, 4));
		const day = parseInt(n.slice(4, 6));
		if (month > 50) month -= 50;
		if (month < 1 || month > 12) return false;
		if (day < 1 || day > 31) return false;
		const mults = [0, 8, 7, 6, 5, 4, 3, 2];
		const d = digitArray(n);
		let total = 0;
		d.slice(1, 8).forEach((digit, i) => {
			total += digit * mults[i + 1];
		});
		const check = (11 - (total % 11)) % 10;
		return check === d[8];
	}
	if (n.length === 10) {
		// Individuals type 2 (born after 1954): divisible by 11
		return parseInt(n, 10) % 11 === 0;
	}
	return false;
}

export default {
	name: 'Czech Republic',
	regex: /^CZ(\d{8,10})$/,
	check: checkCZ,
};
