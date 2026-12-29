import { digitArray } from '../digits.js';

// Portugal: PT + 9 digits (never starting with 0) — MOD 11.
// Two ranges are refused, given to non-residents whose only income in Portugal is
// taxed by final withholding, so that they have no activity to register for VAT:
// - 45, individuals: Decreto-Lei 14/2013, art. 4(3)
//   https://diariodarepublica.pt/dr/detalhe/decreto-lei/14-2013-257001
// - 71, entities: the same decree, art. 11(2)(a) and (3), which sets only the 7;
//   the 71 is in the tax authority's Manual de Operações – Início de Atividade
//   (2012), p. 6, of which this is a copy:
//   https://www.apeca.pt/docs/apeca-documentos/manual_oper_IA_2012.pdf
function checkPT(n) {
	const mults = [9, 8, 7, 6, 5, 4, 3, 2];
	let total = 0;
	digitArray(n.slice(0, 8)).forEach((d, i) => {
		total += d * mults[i];
	});
	const remainder = total % 11;
	const check = remainder < 2 ? 0 : 11 - remainder;
	return check === parseInt(n[8]);
}

export default {
	name: 'Portugal',
	regex: /^PT((?!45|71)[1-9]\d{8})$/,
	check: checkPT,
};
