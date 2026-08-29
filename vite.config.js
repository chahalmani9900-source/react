import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    host: true,
    // Allow the hosted preview domains to reach the dev server.
    allowedHosts: ['.vercel.run', '.vercel.app', 'localhost']
  }
});
