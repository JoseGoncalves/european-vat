import { digitArray } from '../digits.js';

// Sweden: SE + 10 digits + "01" — Luhn on 10 digits
function checkSE(n) {
	if (n.startsWith('0000000000')) return false; // all zeros, never issued
	// n is full 12 chars ending in "01"
	let total = 0;
	digitArray(n.slice(0, 10)).forEach((d, i) => {
		if (i % 2 === 0) {
			const t = d * 2;
			total += t > 9 ? t - 9 : t;
		} else {
			total += d;
		}
	});
	return total % 10 === 0;
}

export default {
	name: 'Sweden',
	regex: /^SE(\d{10}01)$/,
	check: checkSE,
};
