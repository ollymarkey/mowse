import { NextConfig } from 'next';
export { default as MowseProvider } from './provider.cjs';
import 'react/jsx-runtime';
import 'react';

interface MowseNextPluginOptions {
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
declare function withMowse(nextConfig?: NextConfig, options?: MowseNextPluginOptions): NextConfig;

export { type MowseNextPluginOptions, withMowse as default, withMowse };
