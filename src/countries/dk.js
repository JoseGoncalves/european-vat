import { digitArray } from '../digits.js';

// Denmark: DK + 8 digits (never starting with 0) — MOD 11
function checkDK(n) {
	const mults = [2, 7, 6, 5, 4, 3, 2, 1];
	const total = digitArray(n).reduce((acc, d, i) => acc + d * mults[i], 0);
	return total % 11 === 0;
}

export default {
	name: 'Denmark',
	regex: /^DK([1-9]\d{7})$/,
	check: checkDK,
};
