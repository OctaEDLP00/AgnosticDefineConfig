import { createJiti } from 'jiti'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { BaseConfig, LoadConfigOptions } from './index.js'

/**
 * Loads a configuration file from the file system.
 * Supports `.ts`, `.mts`, `.cts`, `.js`, `.mjs`, and `.cjs` extensions.
 * @param {LoadConfigOptions} options - Loader configuration
 * @returns {Promise<T & BaseConfig>} The resolved and merged configuration
 */
async function loadConfig<T extends Record<string, unknown>>(
	options: LoadConfigOptions
): Promise<T & BaseConfig> {
	const { name, cwd = process.cwd(), defaults = {} } = options

	// Supported extensions in order of priority
	const extensions = ['.ts', '.mts', '.cts', '.js', '.mjs', '.cjs']
	let configPath = ''

	for (const ext of extensions) {
		const fullPath = join(cwd, `${name}.config${ext}`)
		if (existsSync(fullPath)) {
			configPath = fullPath
			break
		}
	}

	if (!configPath) {
		throw new Error(`Config file ${name}.config not found in ${cwd}`)
	}

	// Jiti allows us to import TS files on the fly in ESM/CJS
	const jiti = createJiti(import.meta.url)
	const imported = await jiti.import(configPath)

	// Handle default exports (typical in defineConfig usage)
	const config = (imported as any).default || imported

	return {
		...defaults,
		...config,
	} as T & BaseConfig
}

export { loadConfig }
export default { loadConfig }
