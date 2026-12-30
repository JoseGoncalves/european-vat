import { digitArray } from '../digits.js';

// Lithuania: LT + 9 digits (entities registered before 14 March 2004) or 12 (all
// others, companies and individuals), the last but one always 1:
// https://e-seimas.lrs.lt/rs/legalact/TAD/TAIS.230814/ (points 37 and 38)
function checkLT(n) {
	// A 9-digit number uses the first 8 weights. The second ones are for when the first give 10
	const mults1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2];
	const mults2 = [3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4];
	const d = digitArray(n.slice(0, -1));
	let check = d.reduce((sum, digit, i) => sum + digit * mults1[i], 0) % 11;
	if (check === 10) {
		check = d.reduce((sum, digit, i) => sum + digit * mults2[i], 0) % 11;
		if (check === 10) check = 0;
	}
	return check === Number(n.at(-1));
}

export default {
	name: 'Lithuania',
	regex: /^LT(\d{7}1\d|\d{10}1\d)$/,
	check: checkLT,
};
