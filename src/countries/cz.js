import { isDate } from '../dates.js';
import { digitArray } from '../digits.js';

// Czech Republic: CZ + 8-10 digits — legal entities (8), special cases (9,
// starting with 6) and individuals' birth numbers (9 or 10)
// An individual's number is their birth number, or a 9-digit one of the tax office's
// (vlastní číslo plátce), which they can ask for since 2021:
// - https://adisspr.mfcr.cz/adis/jepo/schema/dphkh1_epo2.xsd
// - https://financnisprava.gov.cz/assets/cs/prilohy/d-placeni-dani/Jak-spravne-zaplatit-dan-v-roce-2022.pdf
function checkCZ(n) {
	if (n.length === 8) return checkLegalEntity(n);
	if (n.length === 9 && n[0] === '6') return checkSpecialCase(n);
	return checkBirthNumber(n);
}

function checkLegalEntity(n) {
	const mults = [8, 7, 6, 5, 4, 3, 2];
	const d = digitArray(n);
	let total = 0;
	d.slice(0, 7).forEach((digit, i) => {
		total += digit * mults[i];
	});
	let check = 11 - (total % 11);
	if (check === 10) check = 0;
	if (check === 11) check = 1;
	return check === d[7];
}

// Weights 8..2 over digits 2-8, the first digit skipped
function checkSpecialCase(n) {
	const total = digitArray(n.slice(1, 8)).reduce((sum, d, i) => sum + d * (8 - i), 0);
	return (((8 - ((10 - (total % 11)) % 11)) % 10) + 10) % 10 === Number(n[8]);
}

function isWellFormedCZ(n) {
	// Never starting with 9
	if (n.length === 8) return n[0] !== '9';
	return (n.length === 9 && n[0] === '6') || hasBirthDate(n);
}

// Birth numbers: YYMMDD + 3 digits for those born before 1954, or + 4 digits
// since. The month has 50 added for women, and 20 more when a day's numbers run
// out (since 2004).
function hasBirthDate(n) {
	const old = n.length === 9;
	let year = 1900 + Number(n.slice(0, 2));
	let month = Number(n.slice(2, 4));
	const day = Number(n.slice(4, 6));

	if (old && year >= 1980) year -= 100;
	if (old && year >= 1954) return false;
	if (!old && year < 1954) year += 100;

	if (month > 50) month -= 50;
	if (!old && month > 20) month -= 20;
	return isDate(year, month, day);
}

// MOD 11, a remainder of 10 giving 0 (in some older numbers). Those with 9 digits
// have no check digit.
function checkBirthNumber(n) {
	return n.length === 9 || (Number(n.slice(0, 9)) % 11) % 10 === Number(n[9]);
}

export default {
	name: 'Czech Republic',
	regex: /^CZ(\d{8,10})$/,
	isWellFormed: isWellFormedCZ,
	check: checkCZ,
};
