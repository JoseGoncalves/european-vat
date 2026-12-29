import { digitArray } from '../digits.js';

// Italy: IT + 7 digits + 3-digit office code + check digit — Luhn
function checkIT(n) {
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

function isWellFormedIT(n) {
	if (n.startsWith('0000000')) return false;
	// Provincial offices are 001-100, the others special codes
	const office = parseInt(n.slice(7, 10), 10);
	return (office >= 1 && office <= 100) || [120, 121, 888, 999].includes(office);
}

export default {
	name: 'Italy',
	regex: /^IT(\d{11})$/,
	isWellFormed: isWellFormedIT,
	check: checkIT,
};
