import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		// Only the library: test/numbers.js would be reported too
		coverage: { include: ['src/**/*.js'] },
	},
});
