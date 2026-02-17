import type { NextConfig } from 'next';
import path from 'path';

// Re-export provider for easier imports
export { MowseProvider } from './provider';

export interface MowseNextPluginOptions {
  /**
   * Whether to enable the plugin
   * @default true in development, false in production
   */
  enabled?: boolean;

  /**
   * Use absolute file paths in source location attributes
   * @default true
   */
  absolutePaths?: boolean;
}

/**
 * Resolve the path to the SWC plugin WASM file
 */
function getPluginPath(): string {
  // Try multiple resolution strategies
  const possiblePaths = [
    // From node_modules (when installed as a package)
    path.resolve(process.cwd(), 'node_modules/@mowse/swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm'),
    // From linked package (development/monorepo)
    path.resolve(__dirname, '../../swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm'),
    // Relative to next-plugin dist
    path.resolve(__dirname, '../../../swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm'),
  ];

  // Try to find the file
  for (const p of possiblePaths) {
    try {
      require('fs').accessSync(p);
      return p;
    } catch {
      // Continue to next path
    }
  }

  // If we can't find it, return the first path and let Next.js report the error
  console.warn('[mowse] Could not find SWC plugin at any of the expected paths:', possiblePaths);
  return possiblePaths[0];
}

/**
 * Wrap your Next.js config with this function to enable Mowse
 *
 * @example
 * ```js
 * // next.config.js
 * const { withMowse } = require('@mowse/next-plugin');
 *
 * module.exports = withMowse({
 *   // your Next.js config
 * });
 * ```
 */
export function withMowse(
  nextConfig: NextConfig = {},
  options: MowseNextPluginOptions = {}
): NextConfig {
  const { enabled = process.env.NODE_ENV === 'development', absolutePaths = true } = options;

  if (!enabled) {
    return nextConfig;
  }

  const pluginPath = getPluginPath();

  return {
    ...nextConfig,

    experimental: {
      ...nextConfig.experimental,
      // Add SWC plugin for source location injection
      swcPlugins: [
        [pluginPath, { absolutePaths }] as [string, Record<string, unknown>],
        ...(nextConfig.experimental?.swcPlugins ?? []),
      ],
    },
  };
}

export default withMowse;
