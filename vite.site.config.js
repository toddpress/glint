import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('./site', import.meta.url));

export default defineConfig({
  root,
  base: '/',
  build: {
    outDir: '../site-dist',
    emptyOutDir: true,
  },
});
