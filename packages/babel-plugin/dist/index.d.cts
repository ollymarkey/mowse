import * as _babel_core from '@babel/core';
import { PluginObj } from '@babel/core';

interface MowsePluginOptions {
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
declare function mowseBabelPlugin({ types: t }: {
    types: typeof _babel_core.types;
}): PluginObj;

export { type MowsePluginOptions, mowseBabelPlugin as default, mowseBabelPlugin };
