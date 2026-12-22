import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'
import pkg from './package.json' with { type: 'json' }

// Everything the consumer provides (peer) or installs alongside (dependencies)
// must stay out of the bundle, otherwise the app ends up with two copies.
const externalPackages = ['vue', ...Object.keys((pkg as { dependencies?: Record<string, string> }).dependencies ?? {})]
// Stylesheets are bundled and injected via JS.
const isStyle = (id: string) => /\.(css|scss|sass)$/.test(id)
const isExternal = (id: string) =>
  !isStyle(id) &&
  externalPackages.some((name) => id === name || id.startsWith(`${name}/`))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    cssInjectedByJsPlugin(),
    vue(),
    svgLoader({
      svgo: false,
      defaultImport: 'component'
    })
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/main-module.ts'),
      name: 'VueTechsLogos',
      // the proper extensions will be added
      fileName: 'vue-techs-logos'
    },
    rollupOptions: {
      external: isExternal,
      // ES and CommonJS builds; every logo becomes its own file in logos/,
      // downloaded only when that logo is rendered.
      output: (['es', 'cjs'] as const).map((format) => {
        const ext = format === 'es' ? 'js' : 'cjs'
        return {
          format,
          exports: 'named' as const,
          entryFileNames: `vue-techs-logos.${ext}`,
          chunkFileNames: (chunk: { name: string }) => `logos/${chunk.name.replace(/\.svg$/, '')}.${ext}`,
        }
      }),
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
