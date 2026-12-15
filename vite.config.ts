import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { seo } from './seo';

export default defineConfig({
  // GitHub Pages serves from /tcf-web/ (the deploy workflow sets BASE_PATH).
  // Vercel, Netlify, Railway, Wasmer etc. serve from the root.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), seo('https://thecitizensfoundation.vercel.app')],
  build: { target: 'es2020', chunkSizeWarningLimit: 900 },
});
