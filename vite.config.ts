import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves from /tcf-web/ (the deploy workflow sets BASE_PATH).
  // Vercel, Netlify, Railway, Wasmer etc. serve from the root.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: { target: 'es2020', chunkSizeWarningLimit: 900 },
});
