import type { BaseConfig } from './index.d.js'

/**
 * Default base values for the configuration
 */
const DEFAULT_BASE_CONFIG: BaseConfig = {
	env: 'development',
	version: '1.0.0',
}

/**
 * Agnostic configuration helper to provide types and base defaults
 * @param {T extends Record<string, unknown>} config - The user specific configuration
 * @returns {T & BaseConfig} The merged configuration object
 */
function defineConfig<T extends Record<string, unknown>>(config: T): T & BaseConfig {
	return {
		...DEFAULT_BASE_CONFIG,
		...config,
	}
}

export { defineConfig }
export default { defineConfig }
