import { defineConfig } from 'tsup'

export default defineConfig({
	entry: ['./src/index.ts'],
	format: ['esm'],
	dts: false,
	bundle: true,
	clean: false,
	minify: false,
	sourcemap: false,
	splitting: false,
	tsconfig: './tsconfig.json',
})
