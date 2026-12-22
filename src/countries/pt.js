import { digitArray } from '../digits.js';

// Portugal: PT + 9 digits (never starting with 0) — MOD 11
function checkPT(n) {
	const mults = [9, 8, 7, 6, 5, 4, 3, 2];
	let total = 0;
	digitArray(n.slice(0, 8)).forEach((d, i) => {
		total += d * mults[i];
	});
	const remainder = total % 11;
	const check = remainder < 2 ? 0 : 11 - remainder;
	return check === parseInt(n[8]);
}

export default {
	name: 'Portugal',
	regex: /^PT([1-9]\d{8})$/,
	check: checkPT,
};
