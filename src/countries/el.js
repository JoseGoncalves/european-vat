import { digitArray } from '../digits.js';

// Greece: EL + 9 digits, or 8 with the leading 0 left out — MOD 11
function checkEL(n) {
	if (n.length === 8) n = `0${n}`;
	const mults = [256, 128, 64, 32, 16, 8, 4, 2];
	let total = 0;
	digitArray(n.slice(0, 8)).forEach((d, i) => {
		total += d * mults[i];
	});
	const check = (total % 11) % 10;
	return check === parseInt(n[8]);
}

export default {
	name: 'Greece',
	regex: /^EL(\d{8,9})$/,
	check: checkEL,
	canonical: (n) => `EL${n.padStart(9, '0')}`,
};
