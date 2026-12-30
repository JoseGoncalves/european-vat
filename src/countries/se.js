import { isDate } from '../dates.js';
import { digitArray } from '../digits.js';

// Sweden: SE + 10 digits + "01" — Luhn on 10 digits. The last two are always 01:
// https://www.skatteverket.se/skatter/mervardesskattmoms/momsregistreringsnummer.4.18e1b10334ebe8bc80002649.html
function checkSE(n) {
	// n is full 12 chars ending in "01"
	let total = 0;
	digitArray(n.slice(0, 10)).forEach((d, i) => {
		if (i % 2 === 0) {
			const t = d * 2;
			total += t > 9 ? t - 9 : t;
		} else {
			total += d;
		}
	});
	return total % 10 === 0;
}

// The third digit is 2 or more in an organisation number, and 0 or 1 in a personal
// one, which starts with the birth date (YYMMDD), 60 being added to the day in a
// coordination number (for those not registered as residents):
// - https://www4.skatteverket.se/rattsligvagledning/edition/2026.14/326447.html
// - https://www.skatteverket.se/privat/folkbokforing/samordningsnummer.4.5c281c7015abecc2e201130b.html
function isWellFormedSE(n) {
	if (n[2] >= '2') return true;
	// The century isn't given: 2000 has the 29 February of every year it can be
	const day = Number(n.slice(4, 6));
	return isDate(2000 + Number(n.slice(0, 2)), Number(n.slice(2, 4)), day > 60 ? day - 60 : day);
}

export default {
	name: 'Sweden',
	regex: /^SE(\d{10}01)$/,
	isWellFormed: isWellFormedSE,
	check: checkSE,
};
