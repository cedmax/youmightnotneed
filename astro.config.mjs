import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://youmightnotneed.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
})
