import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  // GitHub Pages serves this project site under /Win11Debloat-CN/,
  // so asset URLs must be relative instead of root-absolute.
  base: './',
  plugins: [tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
});
