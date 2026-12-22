import { digitArray } from '../digits.js';

// United Kingdom: GB + 9 digits (12 for a branch trader, whose last 3 are not
// checked), or GD/HA + 3 digits (government departments / health authorities).
// MOD 97, or MOD 9755 for numbers issued from 2010 (first 3 digits ≥ 100).
export function checkGB(n) {
	if (n.startsWith('GD')) return parseInt(n.slice(2), 10) < 500;
	if (n.startsWith('HA')) return parseInt(n.slice(2), 10) >= 500;
	const mults = [8, 7, 6, 5, 4, 3, 2];
	let total = parseInt(n.slice(7, 9), 10);
	digitArray(n.slice(0, 7)).forEach((d, i) => {
		total += d * mults[i];
	});
	const remainder = total % 97;
	if (parseInt(n.slice(0, 3), 10) >= 100) return [0, 42, 55].includes(remainder);
	return remainder === 0;
}

export default {
	name: 'United Kingdom',
	regex: /^GB(\d{9}|\d{12}|GD\d{3}|HA\d{3})$/,
	check: checkGB,
};
