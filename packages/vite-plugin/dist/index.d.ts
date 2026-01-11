import { Plugin } from 'vite';

interface MowsePluginOptions {
    /**
     * Port for the Mowse server
     * @default 4567
     */
    port?: number;
    /**
     * Whether to inject the overlay in production builds
     * @default false
     */
    production?: boolean;
}
declare function mowseVitePlugin(options?: MowsePluginOptions): Plugin[];

export { type MowsePluginOptions, mowseVitePlugin as default, mowseVitePlugin };
