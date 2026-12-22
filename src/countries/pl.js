import { digitArray } from '../digits.js';

// Poland: PL + 10 digits — MOD 11, result >= 10 is invalid number
function checkPL(n) {
	const mults = [6, 5, 7, 2, 3, 4, 5, 6, 7];
	let total = 0;
	digitArray(n.slice(0, 9)).forEach((d, i) => {
		total += d * mults[i];
	});
	const check = total % 11;
	if (check >= 10) return false;
	return check === parseInt(n[9]);
}

export default {
	name: 'Poland',
	regex: /^PL(\d{10})$/,
	check: checkPL,
};
