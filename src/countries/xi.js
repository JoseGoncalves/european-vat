import gb from './gb.js';

// Northern Ireland: XI + a UK number, for trade in goods with the EU since 2021
export default {
	name: 'Northern Ireland',
	regex: /^XI(\d{9}|\d{12}|GD\d{3}|HA\d{3})$/,
	check: gb.check,
};
