import { isDate } from '../dates.js';
import { digitArray } from '../digits.js';

// Latvia: LV + 11 digits — two types
// Legal entities (first digit ≥ 4): weighted sum MOD 11 must be 3
// Natural persons (first digit 0-3): DDMMYY + century digit + 3 digits + check,
// or (since 2017) 32 + 8 digits + check, with no birth date
function checkLV(n) {
	if (/^[4-9]/.test(n)) {
		const mults = [9, 1, 4, 8, 3, 10, 2, 5, 7, 6, 1];
		return digitArray(n).reduce((sum, d, i) => sum + d * mults[i], 0) % 11 === 3;
	}
	const mults = [10, 5, 8, 4, 2, 1, 6, 3, 7, 9];
	const total = digitArray(n.slice(0, 10)).reduce((sum, d, i) => sum + d * mults[i], 1);
	return (total % 11) % 10 === Number(n[10]);
}

function isWellFormedLV(n) {
	if (/^([4-9]|32)/.test(n)) return true;
	const year = 1800 + 100 * Number(n[6]) + Number(n.slice(4, 6));
	return isDate(year, Number(n.slice(2, 4)), Number(n.slice(0, 2)));
}

export default {
	name: 'Latvia',
	regex: /^LV(\d{11})$/,
	isWellFormed: isWellFormedLV,
	check: checkLV,
};
