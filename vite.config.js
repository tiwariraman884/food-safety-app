import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': `${__dirname}/src`,
    },
  },
  server: {
    host: 'localhost',
    port: 5180,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      '::1',
      'ramanpc'
    ]
  }
});
