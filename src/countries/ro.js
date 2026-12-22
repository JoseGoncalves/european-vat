import { digitArray } from '../digits.js';

// Romania: RO + 2-10 digits — variable weights MOD 11
function checkRO(n) {
	const weights = [7, 5, 3, 2, 1, 7, 5, 3, 2];
	const startIdx = 10 - n.length;
	let total = 0;
	digitArray(n.slice(0, -1)).forEach((d, i) => {
		total += d * weights[startIdx + i];
	});
	const check = ((total * 10) % 11) % 10;
	return check === parseInt(n[n.length - 1]);
}

export default {
	name: 'Romania',
	regex: /^RO([1-9]\d{1,9})$/,
	check: checkRO,
};
