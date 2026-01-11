'use client';

import React, { useEffect, useState } from 'react';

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
export function MowseProvider({ children, enabled }: MowseProviderProps) {
  const [mounted, setMounted] = useState(false);

  // Default to enabled in development
  const isEnabled = enabled ?? process.env.NODE_ENV === 'development';

  useEffect(() => {
    if (!isEnabled || mounted) return;

    // Dynamically import the overlay
    import('@mowse/overlay')
      .then(() => {
        setMounted(true);
        console.log('[mowse] Overlay loaded');
      })
      .catch((err) => {
        console.error('[mowse] Failed to load overlay:', err);
      });
  }, [isEnabled, mounted]);

  return <>{children}</>;
}

export default MowseProvider;
