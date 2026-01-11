// src/index.ts
function mowseVitePlugin(options = {}) {
  const { port = 4567, production = false } = options;
  return [
    {
      name: "mowse:inject-babel-plugin",
      enforce: "pre",
      config(config, { command }) {
        if (command === "build" && !production) {
          return;
        }
        return {
          optimizeDeps: {
            exclude: ["@mowse/overlay"]
          }
        };
      }
    },
    {
      name: "mowse:inject-overlay",
      enforce: "post",
      transformIndexHtml(html, ctx) {
        if (ctx.server === void 0 && !production) {
          return html;
        }
        const tags = [
          {
            tag: "script",
            attrs: {
              type: "module",
              src: "/@mowse/overlay.js"
            },
            injectTo: "body"
          }
        ];
        return {
          html,
          tags
        };
      },
      configureServer(server) {
        server.middlewares.use("/@mowse/overlay.js", async (req, res, next) => {
          try {
            const overlayPath = await server.pluginContainer.resolveId("@mowse/overlay");
            if (overlayPath) {
              const result = await server.transformRequest(overlayPath.id);
              if (result) {
                res.setHeader("Content-Type", "application/javascript");
                res.end(result.code);
                return;
              }
            }
            res.setHeader("Content-Type", "application/javascript");
            res.end(`
              import('@mowse/overlay').catch(err => {
                console.error('[mowse] Failed to load overlay:', err);
              });
            `);
          } catch (error) {
            console.error("[mowse] Error serving overlay:", error);
            next();
          }
        });
        console.log(`
[mowse] Plugin loaded
  - Overlay will be injected automatically
  - Make sure to run: bunx @mowse/server
  - Press Cmd+Shift+E to toggle the editor
`);
      }
    }
  ];
}
export {
  mowseVitePlugin as default,
  mowseVitePlugin
};
