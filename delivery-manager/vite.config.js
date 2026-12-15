import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import seoPlugin from './seo-plugin.js';

// Served from /Mohit/delivery-manager/ on GitHub Pages. Change `base` if the site moves to another path or a custom domain.
export default defineConfig({
  plugins: [react(), seoPlugin('delivery-manager')],
  base: '/Mohit/delivery-manager/',
});
