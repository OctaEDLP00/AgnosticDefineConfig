import { describe, expect, it } from 'vitest'
import { defineConfig } from '../src'

describe('defineConfig', () => {
	it('should return the provided configuration', () => {
		const config = defineConfig<{
			port: number
		}>({
			port: 3000,
		})

		expect(config.port).toBe(3000)
	})

	it('should include base configuration values', () => {
		const config = defineConfig({})

		// Verificamos que la config base (por ejemplo, 'env') exista
		expect(config).toHaveProperty('env')
		expect(config.version).toBeDefined()
	})

	it('should allow overriding base configuration', () => {
		const config = defineConfig({
			env: 'production',
		})

		expect(config.env).toBe('production')
	})
})
