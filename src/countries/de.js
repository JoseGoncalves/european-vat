import { digitArray } from '../digits.js';

// Germany: DE + 9 digits — recursive check MOD 11
function checkDE(n) {
	let product = 10;
	digitArray(n.slice(0, 8)).forEach((d) => {
		let sum = (d + product) % 10;
		if (sum === 0) sum = 10;
		product = (sum * 2) % 11;
	});
	const check = 11 - product === 10 ? 0 : 11 - product;
	return check === parseInt(n[8]);
}

export default {
	name: 'Germany',
	regex: /^DE([1-9]\d{8})$/,
	check: checkDE,
};
