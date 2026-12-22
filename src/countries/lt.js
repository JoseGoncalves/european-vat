import { digitArray } from '../digits.js';

// Lithuania: LT + 9 or 12 digits, the last but one always 1
function checkLT(n) {
	if (n.at(-2) !== '1') return false;
	if (n.length === 9) {
		// Legal entities
		const mults1 = [1, 2, 3, 4, 5, 6, 7, 8, 0];
		const mults2 = [3, 4, 5, 6, 7, 8, 9, 1, 0];
		const d = digitArray(n);
		let total = 0;
		d.slice(0, 8).forEach((digit, i) => {
			total += digit * mults1[i];
		});
		let check = total % 11;
		if (check === 10) {
			total = 0;
			d.slice(0, 8).forEach((digit, i) => {
				total += digit * mults2[i];
			});
			check = total % 11 === 10 ? 0 : total % 11;
		}
		return check === d[8];
	}
	if (n.length === 12) {
		// Temporarily registered
		const mults1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2];
		const mults2 = [3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4];
		const d = digitArray(n);
		let total = 0;
		d.slice(0, 11).forEach((digit, i) => {
			total += digit * mults1[i];
		});
		let check = total % 11;
		if (check === 10) {
			total = 0;
			d.slice(0, 11).forEach((digit, i) => {
				total += digit * mults2[i];
			});
			check = total % 11 === 10 ? 0 : total % 11;
		}
		return check === d[11];
	}
	return false;
}

export default {
	name: 'Lithuania',
	regex: /^LT(\d{9}|\d{12})$/,
	check: checkLT,
};
