import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — Capacitor (Android) ichida fayllar nisbiy yo'l bilan yuklanishi uchun.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    // math.js katta kutubxona; ilova oflayn ishlaydi, shuning uchun bitta bo'lak normal.
    chunkSizeWarningLimit: 1500,
  },
  server: {
    host: true,
    port: 5173,
  },
});
