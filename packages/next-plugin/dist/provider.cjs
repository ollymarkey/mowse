"use strict";
"use client";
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

// src/provider.tsx
var provider_exports = {};
__export(provider_exports, {
  MowseProvider: () => MowseProvider,
  default: () => provider_default
});
module.exports = __toCommonJS(provider_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function MowseProvider({ children, enabled }) {
  const [mounted, setMounted] = (0, import_react.useState)(false);
  const isEnabled = enabled ?? process.env.NODE_ENV === "development";
  (0, import_react.useEffect)(() => {
    if (!isEnabled || mounted) return;
    import("@mowse/overlay").then(() => {
      setMounted(true);
      console.log("[mowse] Overlay loaded");
    }).catch((err) => {
      console.error("[mowse] Failed to load overlay:", err);
    });
  }, [isEnabled, mounted]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var provider_default = MowseProvider;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MowseProvider
});
