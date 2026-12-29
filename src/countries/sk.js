// Slovakia: SK + 10 digits, divisible by 11.
// Personal birth numbers (YYMMDD + 4 digits) also have 10 digits and are divisible
// by 11. Their third digit is always 0, 1, 5 or 6, because the month is 01-12 for
// men and 51-62 for women. The regex refuses those digits, so that a birth number
// is not taken for a VAT number.
function checkSK(n) {
	return parseInt(n, 10) % 11 === 0;
}

export default {
	name: 'Slovakia',
	regex: /^SK([1-9]\d[234789]\d{7})$/,
	check: checkSK,
};
