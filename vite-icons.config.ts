import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'

// Individual logos: `import { ClaudeLogo } from 'vue-techs-logos/icons'`.
// One export per logo and no side effects, so bundlers keep only what is imported.
export default defineConfig({
  plugins: [vue(), svgLoader({ svgo: false, defaultImport: 'component' })],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    emptyOutDir: false,
    lib: {
      entry: resolve(import.meta.dirname, 'src/icons.ts'),
      formats: ['es', 'cjs'],
      fileName: 'icons',
    },
    rollupOptions: {
      external: ['vue'],
    },
  },
})
