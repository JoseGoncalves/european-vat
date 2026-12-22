import { digitArray } from '../digits.js';

// Cyprus: CY + 1 digit (0-5) + 7 digits + letter — checksum on 8 digits
function checkCY(n) {
	// n = 8 chars + 1 letter = 9 total; digits are n[0..7], letter is n[8]
	const letter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	const odd = [1, 0, 5, 7, 9, 13, 15, 17, 19, 21];
	let sum = 0;
	digitArray(n.slice(0, 8)).forEach((d, i) => {
		if (i % 2 === 0) {
			sum += odd[d];
		} else {
			sum += d;
		}
	});
	const check = letter[sum % 26];
	return check === n[8];
}

export default {
	name: 'Cyprus',
	regex: /^CY([0-59]\d{7}[A-Z])$/,
	check: checkCY,
};
