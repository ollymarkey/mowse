import type { PluginObj, types as t } from '@babel/core';
import path from 'path';

export interface MowsePluginOptions {
  /**
   * Root directory for file paths. If not specified, uses absolute paths.
   * @deprecated Use absolute paths for more reliable file resolution
   */
  rootDir?: string;

  /**
   * Use absolute file paths instead of relative paths
   * @default true
   */
  absolutePaths?: boolean;
}

export default function mowseBabelPlugin(
  { types: t }: { types: typeof import('@babel/core').types }
): PluginObj {
  return {
    name: 'mowse-source-location',
    visitor: {
      JSXOpeningElement(nodePath, state) {
        const { node } = nodePath;
        const filename = state.filename || state.file?.opts?.filename;
        const opts = state.opts as MowsePluginOptions;

        // Skip if no location info
        const { loc } = node;
        if (!loc || !filename) {
          return;
        }

        // Skip if already has mowse attributes
        const hasAttribute = node.attributes.some(
          (attr) =>
            t.isJSXAttribute(attr) &&
            t.isJSXIdentifier(attr.name) &&
            attr.name.name.startsWith('data-mowse-')
        );
        if (hasAttribute) {
          return;
        }

        // Skip Fragment and other special elements
        if (t.isJSXIdentifier(node.name)) {
          const name = node.name.name;
          // Skip React.Fragment, Fragment, and lowercase built-in elements that don't render
          if (name === 'Fragment') {
            return;
          }
        }

        // Determine the file path to use
        let filePath: string;
        const useAbsolutePaths = opts.absolutePaths !== false; // Default to true

        if (useAbsolutePaths) {
          // Use absolute path, normalize to forward slashes for cross-platform consistency
          filePath = path.resolve(filename).replace(/\\/g, '/');
        } else if (opts.rootDir) {
          // Use relative path from rootDir (legacy behavior)
          filePath = path.relative(opts.rootDir, filename).replace(/\\/g, '/');
        } else {
          // Fallback to absolute path
          filePath = path.resolve(filename).replace(/\\/g, '/');
        }

        // Create and inject attributes
        const fileAttr = t.jsxAttribute(
          t.jsxIdentifier('data-mowse-file'),
          t.stringLiteral(filePath)
        );

        const lineAttr = t.jsxAttribute(
          t.jsxIdentifier('data-mowse-line'),
          t.stringLiteral(String(loc.start.line))
        );

        const columnAttr = t.jsxAttribute(
          t.jsxIdentifier('data-mowse-column'),
          t.stringLiteral(String(loc.start.column))
        );

        node.attributes.push(fileAttr, lineAttr, columnAttr);
      },
    },
  };
}

// Named export for compatibility
export { mowseBabelPlugin };
