import type { Plugin, HtmlTagDescriptor } from 'vite';

export interface MowsePluginOptions {
  /**
   * Port for the Mowse server
   * @default 4567
   */
  port?: number;

  /**
   * Whether to inject the overlay in production builds
   * @default false
   */
  production?: boolean;
}

export default function mowseVitePlugin(options: MowsePluginOptions = {}): Plugin[] {
  const { port = 4567, production = false } = options;

  return [
    {
      name: 'mowse:inject-babel-plugin',
      enforce: 'pre',

      config(config, { command }) {
        // Only apply in development (unless production is explicitly enabled)
        if (command === 'build' && !production) {
          return;
        }

        // Add our Babel plugin to the React plugin's babel config
        return {
          optimizeDeps: {
            exclude: ['@mowse/overlay'],
          },
        };
      },
    },
    {
      name: 'mowse:inject-overlay',
      enforce: 'post',

      transformIndexHtml(html, ctx) {
        // Only inject in development (unless production is explicitly enabled)
        if (ctx.server === undefined && !production) {
          return html;
        }

        const tags: HtmlTagDescriptor[] = [
          {
            tag: 'script',
            attrs: {
              type: 'module',
              src: '/@mowse/overlay.js',
            },
            injectTo: 'body',
          },
        ];

        return {
          html,
          tags,
        };
      },

      configureServer(server) {
        // Serve the overlay bundle
        server.middlewares.use('/@mowse/overlay.js', async (req, res, next) => {
          try {
            // In development, we need to serve the overlay
            // Try to resolve the overlay package
            const overlayPath = await server.pluginContainer.resolveId('@mowse/overlay');

            if (overlayPath) {
              const result = await server.transformRequest(overlayPath.id);
              if (result) {
                res.setHeader('Content-Type', 'application/javascript');
                res.end(result.code);
                return;
              }
            }

            // Fallback: serve a simple script that loads the overlay
            res.setHeader('Content-Type', 'application/javascript');
            res.end(`
              import('@mowse/overlay').catch(err => {
                console.error('[mowse] Failed to load overlay:', err);
              });
            `);
          } catch (error) {
            console.error('[mowse] Error serving overlay:', error);
            next();
          }
        });

        console.log(`
[mowse] Plugin loaded
  - Overlay will be injected automatically
  - Make sure to run: bunx @mowse/server
  - Press Cmd+Shift+E to toggle the editor
`);
      },
    },
  ];
}

export { mowseVitePlugin };
