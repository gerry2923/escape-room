/// <reference types='vitest' />

// эта строка подключает типаы для import.meta.env
/// <reference types='vite/client' />

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

// https://vitejs.dev/config/

const FRONT_PATH = 'src';

export default defineConfig({
  root: FRONT_PATH,
  publicDir: resolve(__dirname, 'public'),
  envDir: resolve(__dirname, './'),

  plugins: [
    react(),
    ViteImageOptimizer({
      jpg: {quality: 75},
      png: {quality: 75},
      jpeg: {quality: 75},
    }),
  ],

  build: {
    outDir: resolve(__dirname, 'dist'),
    rollupOptions: {
      input: {
        index: resolve(__dirname, `${FRONT_PATH}/index.html`),
      }
    },
    minify: true,
    sourcemap: true,
  },

  test: {
    globals: true,
    environment: 'jsdom',
    // setupFiles: ['./src/setupTests.ts'],
    setupFiles: resolve(__dirname, `${FRONT_PATH}/setupTests.ts`),
  },
});
