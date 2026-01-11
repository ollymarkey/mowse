import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';

interface MowseProviderProps {
    children: React.ReactNode;
    /**
     * Whether to enable Mowse
     * @default true in development
     */
    enabled?: boolean;
}
/**
 * Add this provider to your root layout to enable Mowse
 *
 * @example
 * ```tsx
 * // app/layout.tsx
 * import { MowseProvider } from '@mowse/next-plugin/provider';
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         <MowseProvider>{children}</MowseProvider>
 *       </body>
 *     </html>
 *   );
 * }
 * ```
 */
declare function MowseProvider({ children, enabled }: MowseProviderProps): react_jsx_runtime.JSX.Element;

export { MowseProvider, MowseProvider as default };
