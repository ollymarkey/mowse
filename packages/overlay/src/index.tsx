import React from 'react';
import { createRoot } from 'react-dom/client';
import { Overlay } from './components/Overlay';
import { OVERLAY_STYLES } from './styles';

// Prevent multiple initializations
if (typeof window !== 'undefined' && !(window as any).__MOWSE_INITIALIZED__) {
  (window as any).__MOWSE_INITIALIZED__ = true;

  // Wait for DOM to be ready
  const init = () => {
    // Create container
    const container = document.createElement('div');
    container.id = 'mowse-overlay-root';
    container.style.cssText = 'position: fixed; inset: 0; pointer-events: none; z-index: 99999;';
    document.body.appendChild(container);

    // Create shadow DOM for style isolation
    const shadow = container.attachShadow({ mode: 'open' });

    // Inject styles
    const styleSheet = document.createElement('style');
    styleSheet.textContent = OVERLAY_STYLES;
    shadow.appendChild(styleSheet);

    // Create React root inside shadow
    const reactRoot = document.createElement('div');
    reactRoot.id = 'mowse-react-root';
    shadow.appendChild(reactRoot);

    // Mount React app
    const root = createRoot(reactRoot);
    root.render(<Overlay />);

    console.log('[mowse] Overlay initialized. Press Cmd+Shift+E (Mac) or Ctrl+Shift+E (Windows) to toggle.');
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

export { Overlay } from './components/Overlay';
