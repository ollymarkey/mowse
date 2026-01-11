// src/index.ts
function withMowse(nextConfig = {}, options = {}) {
  const { enabled = process.env.NODE_ENV === "development" } = options;
  if (!enabled) {
    return nextConfig;
  }
  return {
    ...nextConfig,
    // Use Next.js's built-in babel configuration
    experimental: {
      ...nextConfig.experimental
    },
    webpack(config, context) {
      if (context.dev) {
        const rules = config.module.rules;
        for (const rule of rules) {
          if (!rule || typeof rule !== "object") continue;
          if (rule.oneOf) {
            for (const oneOfRule of rule.oneOf) {
              if (!oneOfRule || typeof oneOfRule !== "object") continue;
              if (oneOfRule.use) {
                const uses = Array.isArray(oneOfRule.use) ? oneOfRule.use : [oneOfRule.use];
                for (const use of uses) {
                  if (!use || typeof use !== "object") continue;
                  const loaderName = typeof use.loader === "string" ? use.loader : "";
                  if (loaderName.includes("babel-loader") || loaderName.includes("next-swc-loader")) {
                    if (!use.options) use.options = {};
                    if (!use.options.plugins) use.options.plugins = [];
                    const hasPlugin = use.options.plugins.some(
                      (p) => typeof p === "string" && p.includes("mowse") || Array.isArray(p) && typeof p[0] === "string" && p[0].includes("mowse")
                    );
                    if (!hasPlugin) {
                      use.options.plugins.push("@mowse/babel-plugin");
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (typeof nextConfig.webpack === "function") {
        return nextConfig.webpack(config, context);
      }
      return config;
    }
  };
}
var index_default = withMowse;
export {
  index_default as default,
  withMowse
};
