// Luxembourg: LU + 8 digits — first 6 digits MOD 89 == last 2
function checkLU(n) {
	return parseInt(n.slice(0, 6), 10) % 89 === parseInt(n.slice(6, 8), 10);
}

export default {
	name: 'Luxembourg',
	regex: /^LU(\d{8})$/,
	check: checkLU,
};
