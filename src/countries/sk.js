// Slovakia: SK + 10 digits, the third 2, 3, 4, 7, 8 or 9 — divisible by 11
function checkSK(n) {
	return parseInt(n, 10) % 11 === 0;
}

export default {
	name: 'Slovakia',
	regex: /^SK([1-9]\d[234789]\d{7})$/,
	check: checkSK,
};
