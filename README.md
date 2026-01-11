# Mowse

A visual editor for React applications that enables Webflow/Framer-style element selection and Tailwind CSS manipulation. Works with any React framework (Next.js, Vite, React Router, TanStack).

## Features

- **Visual Element Selection**: Click on any element to select it
- **Real-time Class Editing**: Add, remove, or modify Tailwind CSS classes
- **Instant Preview**: See changes immediately in the browser
- **Source File Updates**: Changes are persisted to your source code
- **Framework Agnostic**: Works with Next.js, Vite, and any React setup

## Quick Start

### Installation

```bash
# Install the packages
bun add -D @mowse/babel-plugin @mowse/overlay

# For Vite projects
bun add -D @mowse/vite-plugin

# For Next.js projects
bun add -D @mowse/next-plugin
```

### Vite Setup

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mowse from '@mowse/vite-plugin';

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ['@mowse/babel-plugin'],
      },
    }),
    mowse(),
  ],
});
```

### Next.js Setup

```javascript
// next.config.js
const { withMowse } = require('@mowse/next-plugin');

module.exports = withMowse({
  // your Next.js config
});
```

```tsx
// app/layout.tsx
import { MowseProvider } from '@mowse/next-plugin/provider';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <MowseProvider>{children}</MowseProvider>
      </body>
    </html>
  );
}
```

### Running

1. Start the Mowse server (in a separate terminal):
```bash
bunx @mowse/server
```

2. Start your dev server:
```bash
bun run dev
```

3. Press `Cmd+Shift+E` (Mac) or `Ctrl+Shift+E` (Windows) to toggle the visual editor.

## Usage

1. **Toggle Editor**: Press `Cmd+Shift+E` to activate/deactivate the editor
2. **Select Element**: Hover over elements to highlight them, click to select
3. **Edit Classes**: Use the property panel to add/remove Tailwind classes
4. **Instant Updates**: Changes appear immediately and are saved to your source files

## Development

```bash
# Install dependencies
bun install

# Build all packages
bun run build

# Run the example app
cd examples/vite-app
bun install
bun run dev

# In another terminal, start the Mowse server
bun run mowse
```

## Packages

| Package | Description |
|---------|-------------|
| `@mowse/shared` | Shared types and WebSocket protocol |
| `@mowse/babel-plugin` | Babel plugin for source location injection |
| `@mowse/overlay` | Browser-side visual editor UI |
| `@mowse/server` | Bun WebSocket server for file operations |
| `@mowse/vite-plugin` | Vite integration |
| `@mowse/next-plugin` | Next.js integration |

## How It Works

1. **Babel Plugin**: Injects `data-mowse-*` attributes into JSX elements with source file locations
2. **Overlay UI**: Renders a visual editor in a shadow DOM that detects element selection
3. **WebSocket Server**: Receives class update requests and modifies source files using AST manipulation
4. **Real-time Updates**: Changes are applied to the DOM immediately and persisted to source files

## License

MIT
