import eslint from '@eslint/js';
import globals from 'globals';

export default [
	eslint.configs.recommended,
	{
		languageOptions: { globals: { ...globals.node } },
		// The project's own rules are warn, to tell them from the recommended ones;
		// the lint script's --max-warnings=0 still fails on them.
		rules: {
			'camelcase': 'warn',
			'eqeqeq': 'warn',
			'no-duplicate-imports': 'warn',
			'no-shadow': 'warn',
			'no-unused-vars': ['error', { ignoreRestSiblings: true }],
			'no-var': 'warn',
			'object-shorthand': 'warn',
			'prefer-const': 'warn',
			'prefer-template': 'warn',
			'require-await': 'warn',
		},
	},
	{
		// A library prints nothing
		files: ['src/**'],
		rules: {
			'no-console': 'warn',
		},
	},
];
