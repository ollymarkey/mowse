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
