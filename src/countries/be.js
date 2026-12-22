// Belgium: BE + 10 digits (9-digit legacy gets 0 prepended) — MOD 97
function checkBE(n) {
	if (n.length === 9) n = `0${n}`;
	const check = 97 - (parseInt(n.slice(0, 8), 10) % 97);
	return check === parseInt(n.slice(8, 10), 10);
}

export default {
	name: 'Belgium',
	regex: /^BE([01]?\d{9})$/,
	check: checkBE,
	canonical: (n) => `BE${n.padStart(10, '0')}`,
};
