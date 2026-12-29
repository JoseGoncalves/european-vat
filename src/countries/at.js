import { digitArray } from '../digits.js';

// Austria: AT + U + 8 digits, the U being part of the number — Luhn-like with mixed multipliers
function checkAT(n) {
	const d = digitArray(n.slice(1));
	const mults = [1, 2, 1, 2, 1, 2, 1];
	let total = 0;
	d.slice(0, 7).forEach((digit, i) => {
		const t = digit * mults[i];
		total += t > 9 ? Math.floor(t / 10) + (t % 10) : t;
	});
	const check = (10 - ((total + 4) % 10)) % 10;
	return check === d[7];
}

export default {
	name: 'Austria',
	regex: /^AT(U\d{8})$/,
	check: checkAT,
};
