import { digitArray } from '../digits.js';

// Slovenia: SI + 8 digits — MOD 11
function checkSI(n) {
	const mults = [8, 7, 6, 5, 4, 3, 2];
	let total = 0;
	digitArray(n.slice(0, 7)).forEach((d, i) => {
		total += d * mults[i];
	});
	// 10 stands as 0; 11 has no single-digit form, so the number is invalid
	const check = 11 - (total % 11);
	if (check === 11) return false;
	return check % 10 === parseInt(n[7]);
}

export default {
	name: 'Slovenia',
	regex: /^SI([1-9]\d{7})$/,
	check: checkSI,
};
