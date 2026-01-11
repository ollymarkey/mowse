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
  default: () => mowseBabelPlugin,
  mowseBabelPlugin: () => mowseBabelPlugin
});
module.exports = __toCommonJS(index_exports);
var import_path = __toESM(require("path"), 1);
function mowseBabelPlugin({ types: t }) {
  return {
    name: "mowse-source-location",
    visitor: {
      JSXOpeningElement(nodePath, state) {
        const { node } = nodePath;
        const filename = state.filename || state.file?.opts?.filename;
        const opts = state.opts;
        const { loc } = node;
        if (!loc || !filename) {
          return;
        }
        const hasAttribute = node.attributes.some(
          (attr) => t.isJSXAttribute(attr) && t.isJSXIdentifier(attr.name) && attr.name.name.startsWith("data-mowse-")
        );
        if (hasAttribute) {
          return;
        }
        if (t.isJSXIdentifier(node.name)) {
          const name = node.name.name;
          if (name === "Fragment") {
            return;
          }
        }
        let filePath;
        const useAbsolutePaths = opts.absolutePaths !== false;
        if (useAbsolutePaths) {
          filePath = import_path.default.resolve(filename).replace(/\\/g, "/");
        } else if (opts.rootDir) {
          filePath = import_path.default.relative(opts.rootDir, filename).replace(/\\/g, "/");
        } else {
          filePath = import_path.default.resolve(filename).replace(/\\/g, "/");
        }
        const fileAttr = t.jsxAttribute(
          t.jsxIdentifier("data-mowse-file"),
          t.stringLiteral(filePath)
        );
        const lineAttr = t.jsxAttribute(
          t.jsxIdentifier("data-mowse-line"),
          t.stringLiteral(String(loc.start.line))
        );
        const columnAttr = t.jsxAttribute(
          t.jsxIdentifier("data-mowse-column"),
          t.stringLiteral(String(loc.start.column))
        );
        node.attributes.push(fileAttr, lineAttr, columnAttr);
      }
    }
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  mowseBabelPlugin
});
