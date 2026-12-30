import { isNumber } from '@sindresorhus/is';
import { isDate } from '../dates.js';
import { digitArray } from '../digits.js';

// Bulgaria: BG + 9 or 10 digits — three different checksum schemes.
// Since 2024 individuals' VAT numbers are made from a service number of the National
// Revenue Agency, no longer from their EGN or foreigner's number (PNF). Those are still
// accepted, as no official check digit rule was found for the service numbers:
// https://nra.bg/wps/portal/nra/actualno/NAP-promenia-slujebno-DDS-nomer-naFL
function checkBG(n) {
	if (n.length === 9) {
		// Legal entities
		const d = digitArray(n);
		let total = 0;
		d.slice(0, 8).forEach((digit, i) => {
			total += digit * (i + 1);
		});
		let check = total % 11;
		if (check === 10) {
			total = 0;
			d.slice(0, 8).forEach((digit, i) => {
				total += digit * (i + 3);
			});
			check = total % 11;
			if (check === 10) check = 0;
		}
		return check === d[8];
	}
	// 10-digit: physical persons (EGN), foreigners (PNF), or misc
	const d = digitArray(n);
	// EGN: YYMMDD + 4 digits, the month with 20 added for the 1800s, 40 for the 2000s
	const month = Number(n.slice(2, 4));
	const century = { 0: 1900, 1: 1800, 2: 2000 }[Math.floor(month / 20)];
	if (isNumber(century) && isDate(century + Number(n.slice(0, 2)), month % 20, Number(n.slice(4, 6)))) {
		const mults = [2, 4, 8, 5, 10, 9, 7, 3, 6];
		let total = 0;
		d.slice(0, 9).forEach((digit, i) => {
			total += digit * mults[i];
		});
		let check = total % 11;
		if (check === 10) check = 0;
		if (check === d[9]) return true;
	}
	// PNF (foreigners)
	{
		const mults = [21, 19, 17, 13, 11, 9, 7, 3, 1];
		let total = 0;
		d.slice(0, 9).forEach((digit, i) => {
			total += digit * mults[i];
		});
		if (total % 10 === d[9]) return true;
	}
	// Misc
	{
		const mults = [4, 3, 2, 7, 6, 5, 4, 3, 2];
		let total = 0;
		d.slice(0, 9).forEach((digit, i) => {
			total += digit * mults[i];
		});
		const check = 11 - (total % 11);
		if (check === 10) return false;
		return check % 11 === d[9];
	}
}

export default {
	name: 'Bulgaria',
	regex: /^BG(\d{9,10})$/,
	check: checkBG,
};
