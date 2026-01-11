"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  default: () => index_default,
  withMowse: () => withMowse
});
module.exports = __toCommonJS(index_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  withMowse
});
