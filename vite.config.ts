import { defineConfig } from 'vite'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      // Multi-page build: each plan is its own HTML entry, so it is served at
      // its URL on any static host without rewrite rules.
      input: {
        main: path.resolve(__dirname, 'index.html'),
        glute_reconstruction: path.resolve(__dirname, 'glute_reconstruction/index.html'),
      },
    },
  },
})
