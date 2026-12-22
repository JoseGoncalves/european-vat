import { digitArray } from '../digits.js';

// Cyprus: CY + 8 digits (never starting with 12) + letter — checksum on the
// digits. Any first digit is accepted: numbers issued since 2023 start with 6.
function checkCY(n) {
	if (n.startsWith('12')) return false;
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
	regex: /^CY(\d{8}[A-Z])$/,
	check: checkCY,
};
