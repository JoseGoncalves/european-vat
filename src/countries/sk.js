// Slovakia: SK + 10 digits — divisible by 11
function checkSK(n) {
	return parseInt(n, 10) % 11 === 0;
}

export default {
	name: 'Slovakia',
	regex: /^SK([1-9]\d[2346-9]\d{7})$/,
	check: checkSK,
};
