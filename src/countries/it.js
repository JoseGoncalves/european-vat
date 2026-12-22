import { digitArray } from '../digits.js';

// Italy: IT + 11 digits — Luhn-like
function checkIT(n) {
	// Validate office code
	const office = parseInt(n.slice(7, 10));
	if (office === 0 || (office > 100 && office < 120) || office > 999) return false;
	// Checksum
	let total = 0;
	digitArray(n.slice(0, 10)).forEach((d, i) => {
		if (i % 2 === 0) {
			total += d;
		} else {
			const t = d * 2;
			total += t > 9 ? t - 9 : t;
		}
	});
	const check = (10 - (total % 10)) % 10;
	return check === parseInt(n[10]);
}

export default {
	name: 'Italy',
	regex: /^IT(\d{11})$/,
	check: checkIT,
};
