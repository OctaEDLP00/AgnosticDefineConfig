/**
 * Configuration environment constants
 */
export const ConfigEnv = {
	DEVELOPMENT: 'development',
	PRODUCTION: 'production',
	TEST: 'test',
} as const

/**
 * Type extracted from the values of ConfigEnv
 */
export type ConfigEnvType = (typeof ConfigEnv)[keyof typeof ConfigEnv]
