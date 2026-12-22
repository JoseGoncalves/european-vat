// Checks this library against python-stdnum's current test numbers, which it
// downloads: a regression test against a well-kept independent implementation.
import { validateVAT } from '../src/index.js';

const BASE = 'https://raw.githubusercontent.com/arthurdejong/python-stdnum/master/tests/';

// Number kinds python-stdnum accepts that this library does not support (yet)
const UNSUPPORTED = [
	[/^EU/, 'EU OSS scheme number'],
	[/^RO\d{13}$/, 'Romanian personal numeric code (CNP)'],
];

// Each `numbers = '''…'''` list of a doctest, with the expression testing it
function lists(doctest) {
	return [...doctest.matchAll(/>>> numbers = '''\n([\s\S]*?)\n\.\.\. '''\n>>> (.*)\n/g)].map(([, body, test]) => ({
		test,
		numbers: body
			.split('\n')
			.map((line) => line.replace(/^\.\.\.\s?/, '').trim())
			.filter((line) => line && !line.startsWith('#')),
	}));
}

async function fetchText(name) {
	const res = await fetch(BASE + name);
	if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
	return res.text();
}

const valid = [];
const invalid = [];
for (const { test, numbers } of lists(await fetchText('test_eu_vat.doctest'))) {
	// Lists tested with `not vat.is_valid(x)` or `not caught(x, …)` hold numbers expected to fail
	(/not vat\.is_valid/.test(test) ? valid : invalid).push(...numbers);
}
for (const [file, prefix] of [
	['test_gb_vat.doctest', 'GB'],
	['test_ch_vat.doctest', ''],
]) {
	for (const { numbers } of lists(await fetchText(file))) {
		valid.push(...numbers.map((n) => (/^[A-Z]/i.test(n) ? n : prefix + n)));
	}
}

const compact = (vat) => vat.toUpperCase().replace(/[\s\-.:/()]/g, '');
const unsupported = (vat) => UNSUPPORTED.find(([re]) => re.test(compact(vat)))?.[1];

const rejected = valid.filter((vat) => !validateVAT(vat).valid && !unsupported(vat));
const accepted = invalid.filter((vat) => validateVAT(vat).valid);
const skipped = valid.filter(unsupported);

console.log(`python-stdnum: ${valid.length} valid and ${invalid.length} invalid numbers`);
if (skipped.length) console.log(`skipped, not supported: ${skipped.map((v) => `${v} (${unsupported(v)})`).join(', ')}`);
for (const vat of rejected) console.log(`valid but rejected: ${vat} (${validateVAT(vat).error})`);
for (const vat of accepted) console.log(`invalid but accepted: ${vat}`);

if (rejected.length || accepted.length) process.exit(1);
console.log('all agree');
