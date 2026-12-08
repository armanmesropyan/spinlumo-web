import { defineConfig } from 'vite'
export default defineConfig({
  base: '/spinlumo-web/',
  build: { rollupOptions: { input: { main: 'index.html', privacy: 'privacy-policy/index.html', terms: 'terms-of-use/index.html' } } },
  esbuild: { jsx: 'automatic' },
})
