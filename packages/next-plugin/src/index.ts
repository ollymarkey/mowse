import type { NextConfig } from 'next';

export interface MowseNextPluginOptions {
  /**
   * Whether to enable the plugin
   * @default true in development, false in production
   */
  enabled?: boolean;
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
  const { enabled = process.env.NODE_ENV === 'development' } = options;

  if (!enabled) {
    return nextConfig;
  }

  return {
    ...nextConfig,

    // Use Next.js's built-in babel configuration
    experimental: {
      ...nextConfig.experimental,
    },

    webpack(config, context) {
      // Only modify in development
      if (context.dev) {
        // Find and modify Next.js's existing babel-loader rules
        const rules = config.module.rules;

        for (const rule of rules) {
          if (!rule || typeof rule !== 'object') continue;

          // Next.js nests rules in oneOf
          if (rule.oneOf) {
            for (const oneOfRule of rule.oneOf) {
              if (!oneOfRule || typeof oneOfRule !== 'object') continue;

              // Find rules that use next-swc-loader or babel-loader
              if (oneOfRule.use) {
                const uses = Array.isArray(oneOfRule.use) ? oneOfRule.use : [oneOfRule.use];

                for (const use of uses) {
                  if (!use || typeof use !== 'object') continue;

                  // Check if this is a babel-loader or next-swc-loader
                  const loaderName = typeof use.loader === 'string' ? use.loader : '';

                  if (loaderName.includes('babel-loader') || loaderName.includes('next-swc-loader')) {
                    // Add our plugin to the loader options
                    if (!use.options) use.options = {};
                    if (!use.options.plugins) use.options.plugins = [];

                    // Add mowse babel plugin if not already present
                    const hasPlugin = use.options.plugins.some((p: unknown) =>
                      (typeof p === 'string' && p.includes('mowse')) ||
                      (Array.isArray(p) && typeof p[0] === 'string' && p[0].includes('mowse'))
                    );

                    if (!hasPlugin) {
                      use.options.plugins.push('@mowse/babel-plugin');
                    }
                  }
                }
              }
            }
          }
        }
      }

      // Call the original webpack function if it exists
      if (typeof nextConfig.webpack === 'function') {
        return nextConfig.webpack(config, context);
      }

      return config;
    },
  };
}

export default withMowse;
