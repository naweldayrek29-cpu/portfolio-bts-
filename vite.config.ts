import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio-bts-/',   // ⚠️ très important : correspond au nom du dépôt GitHub
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
