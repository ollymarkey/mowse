import {
  MowseProvider,
  __require
} from "./chunk-MLDBKMLF.js";

// src/index.ts
import path from "path";
function getPluginPath() {
  const possiblePaths = [
    // From node_modules (when installed as a package)
    path.resolve(process.cwd(), "node_modules/@mowse/swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm"),
    // From linked package (development/monorepo)
    path.resolve(__dirname, "../../swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm"),
    // Relative to next-plugin dist
    path.resolve(__dirname, "../../../swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm")
  ];
  for (const p of possiblePaths) {
    try {
      __require("fs").accessSync(p);
      return p;
    } catch {
    }
  }
  console.warn("[mowse] Could not find SWC plugin at any of the expected paths:", possiblePaths);
  return possiblePaths[0];
}
function withMowse(nextConfig = {}, options = {}) {
  const { enabled = process.env.NODE_ENV === "development", absolutePaths = true } = options;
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
        [pluginPath, { absolutePaths }],
        ...nextConfig.experimental?.swcPlugins ?? []
      ]
    }
  };
}
var index_default = withMowse;
export {
  MowseProvider,
  index_default as default,
  withMowse
};
