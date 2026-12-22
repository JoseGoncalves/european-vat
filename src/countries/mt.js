import { digitArray } from '../digits.js';

// Malta: MT + 8 digits — MOD 37, the last two digits completing the weighted sum
function checkMT(n) {
	const mults = [3, 4, 6, 7, 8, 9, 10, 1];
	return digitArray(n).reduce((sum, d, i) => sum + d * mults[i], 0) % 37 === 0;
}

export default {
	name: 'Malta',
	regex: /^MT([1-9]\d{7})$/,
	check: checkMT,
};
