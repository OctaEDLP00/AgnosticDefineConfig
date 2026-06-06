import { ConfigEnvType } from './config.js'

/**
 * Helper to preserve autocomplete while allowing any string
 */
type LiteralUnion<T extends string> = T | (string & { _?: never })

/**
 * Base configuration that every project will have
 */
export interface BaseConfig {
	/**
	 * Provides autocomplete for ConfigEnv values but accepts any string
	 */
	env: LiteralUnion<ConfigEnvType>
	/**
	 *
	 */
	version: string
}

/**
 * Options for the configuration loader
 */
export interface LoadConfigOptions {
	/**
	 *
	 */
	name: string
	/**
	 *
	 */
	cwd?: string
	/**
	 *
	 */
	defaults?: Partial<BaseConfig>
}
