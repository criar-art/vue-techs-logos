import { fileURLToPath } from 'node:url'
import { mergeConfig } from 'vite'
import { configDefaults, defineConfig } from 'vitest/config'
import viteConfig from './vite-module.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      setupFiles: ['./setupTests.ts'],
      exclude: [...configDefaults.exclude, 'e2e/*', 'docs'],
      root: fileURLToPath(new URL('./', import.meta.url))
    }
  })
)
