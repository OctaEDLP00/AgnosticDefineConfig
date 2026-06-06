/// <reference types="node" />
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadConfig } from '../src'

describe('loadConfig', () => {
	it('should throw an error if config file does not exist', async () => {
		const config = loadConfig({ name: 'non-existent' })
		await expect(config).rejects.toThrow(/not found/)
	})

	it('should load a mock configuration file', async () => {
		const config = await loadConfig({
			name: 'myproject',
			cwd: join(new URL(import.meta.url).pathname, '..', '..', 'example'),
		})

		expect(config).toBeDefined()
	})
})
