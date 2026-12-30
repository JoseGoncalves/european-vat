import { digitArray } from '../digits.js';

// Hungary: HU + 8 digits — MOD 10 weighted
function checkHU(n) {
	const mults = [9, 7, 3, 1, 9, 7, 3, 1];
	const total = digitArray(n).reduce((acc, d, i) => acc + d * mults[i], 0);
	return total % 10 === 0;
}

export default {
	name: 'Hungary',
	regex: /^HU(\d{8})$/,
	check: checkHU,
};
