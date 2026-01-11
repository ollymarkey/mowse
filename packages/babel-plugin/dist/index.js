// src/index.ts
import path from "path";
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
          filePath = path.resolve(filename).replace(/\\/g, "/");
        } else if (opts.rootDir) {
          filePath = path.relative(opts.rootDir, filename).replace(/\\/g, "/");
        } else {
          filePath = path.resolve(filename).replace(/\\/g, "/");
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
export {
  mowseBabelPlugin as default,
  mowseBabelPlugin
};
