import { digitArray } from '../digits.js';

// Estonia: EE + 9 digits (starts with 10) — MOD 10 weighted
function checkEE(n) {
	const mults = [3, 7, 1, 3, 7, 1, 3, 7, 1];
	let total = 0;
	digitArray(n).forEach((d, i) => {
		total += d * mults[i];
	});
	return total % 10 === 0;
}

export default {
	name: 'Estonia',
	regex: /^EE(10\d{7})$/,
	check: checkEE,
};
