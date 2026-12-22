import { digitArray } from '../digits.js';

// Croatia: HR + 11 digits — MOD 11, 10 recursive
function checkHR(n) {
	let product = 10;
	digitArray(n.slice(0, 10)).forEach((d) => {
		let sum = (d + product) % 10;
		if (sum === 0) sum = 10;
		product = (sum * 2) % 11;
	});
	const check = 11 - product === 10 ? 0 : 11 - product;
	return check === parseInt(n[10]);
}

export default {
	name: 'Croatia',
	regex: /^HR(\d{11})$/,
	check: checkHR,
};
