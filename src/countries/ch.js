import { digitArray } from '../digits.js';

// Switzerland: CHE + 9 digits (UID) — MOD 11, a check of 10 is never issued
function checkCH(n) {
	const mults = [5, 4, 3, 2, 7, 6, 5, 4];
	let total = 0;
	digitArray(n.slice(0, 8)).forEach((d, i) => {
		total += d * mults[i];
	});
	const check = (11 - (total % 11)) % 11;
	if (check === 10) return false;
	return check === parseInt(n[8]);
}

export default {
	name: 'Switzerland',
	prefix: 'CHE',
	regex: /^CHE(\d{9})(?:MWST|TVA|IVA|TPV)?$/,
	check: checkCH,
	canonical: (n) => `CHE${n}`,
};
