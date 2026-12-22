import { digitArray } from '../digits.js';

// Spain: ES — complex, multiple entity types
function checkES(n) {
	const controlLetters = 'TRWAGMYFPDXBNJZSQVHLCKE';
	const first = n[0];
	const last = n[n.length - 1];

	// Juridical entities (CIF): letter + 7 digits + check digit or letter
	if (/^[ABCDEFGHJNPQRSUVW]\d{7}[A-J\d]$/.test(n)) {
		return checkESCIF(n);
	}
	// Physical persons (NIF): 8 digits + check letter
	if (/^\d{8}[A-Z]$/.test(n)) {
		return last === controlLetters[parseInt(n.slice(0, 8), 10) % 23];
	}
	// NIE (foreigners): X/Y/Z + 7 digits + letter
	if (/^[XYZ]\d{7}[A-Z]$/.test(n)) {
		const prefix = first === 'X' ? '0' : first === 'Y' ? '1' : '2';
		const num = parseInt(prefix + n.slice(1, 8), 10);
		return last === controlLetters[num % 23];
	}
	// Personal K L M: the NIF check letter over the 7 digits
	if (/^[KLM]\d{7}[A-Z]$/.test(n)) {
		return last === controlLetters[parseInt(n.slice(1, 8), 10) % 23];
	}
	return false;
}

function checkESCIF(n) {
	// n = type letter (1) + 7 digits + check char (1) = 9 chars total
	const letters = 'JABCDEFGHI';
	const control = 'ABCDEFGHJNPQRSUVW';
	let sum = 0;
	// Iterate over the 7 middle digits (positions 1..7)
	digitArray(n.slice(1, 8)).forEach((d, idx) => {
		const i = idx + 1;
		if (i % 2 === 1) {
			// odd positions (1,3,5,7): double, then sum the two digits
			const t = d * 2;
			sum += Math.floor(t / 10) + (t % 10);
		} else {
			// even positions (2,4,6): add directly
			sum += d;
		}
	});
	const check = (10 - (sum % 10)) % 10;
	const checkLetter = letters[check];
	const last = n[n.length - 1];
	if (control.includes(n[0])) {
		return last === checkLetter || last === String(check);
	}
	return last === String(check);
}

export default {
	name: 'Spain',
	regex: /^ES([A-Z]\d{7}[A-Z\d]|[A-Z\d]\d{7}[A-Z])$/,
	check: checkES,
};
