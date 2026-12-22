import { digitArray } from '../digits.js';

// Netherlands: NL + 9 digits + B + 2 digits (never B00). MOD 11 on the first 9
// digits, or — sole traders' numbers since 2020 — MOD 97 over "NL" + the number,
// letters counting as 10-35. Leading zeros may be left out.
function checkNL(n) {
	n = n.padStart(12, '0');
	if (n.endsWith('B00') || n.startsWith('000000000')) return false; // B00 and all zeros are never issued
	const mults = [9, 8, 7, 6, 5, 4, 3, 2];
	const total = digitArray(n.slice(0, 8)).reduce((sum, d, i) => sum + d * mults[i], 0);
	if (total % 11 === Number(n[8])) return true;
	return [...`NL${n}`].reduce((r, c) => Number(`${r}${parseInt(c, 36)}`) % 97, 0) === 1;
}

export default {
	name: 'Netherlands',
	regex: /^NL(\d{7,9}B\d{2})$/,
	check: checkNL,
	canonical: (n) => `NL${n.padStart(12, '0')}`,
};
