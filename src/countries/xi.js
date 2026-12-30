import gb from './gb.js';

// Northern Ireland: XI + a UK number, for trade in goods with the EU since 2021
export default {
	name: 'Northern Ireland',
	regex: /^XI(\d{9}|\d{12}|GD[0-4]\d{2}|HA[5-9]\d{2})$/,
	isWellFormed: gb.isWellFormed,
	check: gb.check,
};
