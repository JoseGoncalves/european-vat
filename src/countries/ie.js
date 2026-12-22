import { digitArray } from '../digits.js';

// Ireland: IE — 7 digits + check letter, plus a second letter since 2013; or
// the old format, digit + letter/*/+ + 5 digits + check letter. One check for
// all: the old format reads as 0 + its 5 digits + its first digit (the second
// character is ignored), and a 2013 second letter adds 9 × its value.
function checkIE(n) {
	const letters = 'WABCDEFGHIJKLMNOPQRSTUV';
	const number = /^\d[A-Z*+]/.test(n) ? `0${n.slice(2, 7)}${n[0]}${n.slice(7)}` : n;
	const total = digitArray(number.slice(0, 7)).reduce(
		(sum, d, i) => sum + d * (8 - i),
		9 * letters.indexOf(number[8] ?? 'W'),
	);
	return number[7] === letters[total % 23];
}

export default {
	name: 'Ireland',
	regex: /^IE(\d{7}[A-W]|\d{7}[A-W][AH]|\d[A-Z*+]\d{5}[A-W])$/,
	check: checkIE,
};
