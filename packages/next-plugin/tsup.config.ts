import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts', 'src/provider.tsx'],
  format: ['esm', 'cjs'],
  dts: true,
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    'next',
    '@mowse/overlay',
    '@mowse/shared',
  ],
  // Don't bundle dependencies - let the consuming app handle them
  noExternal: [],
});
