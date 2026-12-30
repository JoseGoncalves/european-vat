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

// Retries what may be a passing outage (network errors, 429 and 5xx), so that a
// failed run means a number to look into; any other status fails at once.
async function fetchText(name) {
	for (let retries = 3, delay = 2000; ; retries--, delay *= 3) {
		let failure;
		try {
			const res = await fetch(BASE + name, { signal: AbortSignal.timeout(30000) });
			if (res.ok) return await res.text();
			failure = new Error(`${name}: HTTP ${res.status}`);
			failure.permanent = res.status !== 429 && res.status < 500;
		} catch (error) {
			failure = new Error(`${name}: ${error.message}`, { cause: error });
		}
		if (failure.permanent || retries === 0) throw failure;
		console.warn(`${failure.message}, retrying in ${delay / 1000} s`);
		await new Promise((resolve) => setTimeout(resolve, delay));
	}
}

// A file's lists. One without numbers has changed format: fail, as comparing nothing would pass
async function fetchLists(name) {
	const found = lists(await fetchText(name));
	if (!found.some(({ numbers }) => numbers.length)) throw new Error(`${name}: no test numbers found`);
	return found;
}

const valid = [];
const invalid = [];
for (const { test, numbers } of await fetchLists('test_eu_vat.doctest')) {
	// Each test lists the numbers that go against what is expected: `not vat.is_valid(x)` is
	// for valid numbers, `not caught(x, …)` and `vat.is_valid(x)` for invalid ones
	(/not vat\.is_valid/.test(test) ? valid : invalid).push(...numbers);
}
for (const [file, prefix] of [
	['test_gb_vat.doctest', 'GB'],
	['test_ch_vat.doctest', ''],
]) {
	for (const { numbers } of await fetchLists(file)) {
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
