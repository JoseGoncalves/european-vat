import { digitArray } from '../digits.js';

// Finland: FI + 8 digits — MOD 11-2
function checkFI(n) {
	const mults = [7, 9, 10, 5, 8, 4, 2, 1];
	const total = digitArray(n).reduce((acc, d, i) => acc + d * mults[i], 0);
	return total % 11 === 0;
}

export default {
	name: 'Finland',
	regex: /^FI(\d{8})$/,
	check: checkFI,
};
