import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { contactApi } from './server/vitePlugin.js';

export default defineConfig(({ isPreview }) => ({
  // "preview" serves the finished pages in dist, exactly like the real host does.
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), contactApi()],
  build: { target: 'es2022', cssCodeSplit: false, modulePreload: { polyfill: false } },
}));
