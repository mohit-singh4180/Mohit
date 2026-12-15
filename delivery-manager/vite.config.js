import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import seoPlugin from './seo-plugin.js';

// base './' + HashRouter = works on GitHub Pages, Netlify, Vercel or any static host, at any path.
export default defineConfig({
  plugins: [react(), seoPlugin('delivery-manager')],
  base: './',
});
