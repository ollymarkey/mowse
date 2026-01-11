"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  default: () => index_default,
  withMowse: () => withMowse
});
module.exports = __toCommonJS(index_exports);
var import_path = __toESM(require("path"), 1);
function getPluginPath() {
  const possiblePaths = [
    // From node_modules (when installed as a package)
    import_path.default.resolve(process.cwd(), "node_modules/@mowse/swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm"),
    // From linked package (development/monorepo)
    import_path.default.resolve(__dirname, "../../swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm"),
    // Relative to next-plugin dist
    import_path.default.resolve(__dirname, "../../../swc-plugin/target/wasm32-unknown-unknown/release/mowse_swc_plugin.wasm")
  ];
  for (const p of possiblePaths) {
    try {
      require("fs").accessSync(p);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  withMowse
});
