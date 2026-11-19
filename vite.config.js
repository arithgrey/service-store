import { defineConfig } from 'vite';
import Vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [Vue()],
  // Se sirve por IP/dominio/localhost detrás de nginx: sin lista fija de hosts.
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
  resolve: {
    alias: {
      '@': '/src', 
    },
  }, 
});