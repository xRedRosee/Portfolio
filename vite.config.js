import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'node:fs'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const projectsData = JSON.parse(
  readFileSync(new URL('./src/data/projects.json', import.meta.url), 'utf-8')
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  ssr: {
    // Bundle GSAP's ES module build during pre-rendering; Node's CommonJS
    // interop otherwise breaks its default export (gsap.registerPlugin)
    noExternal: ['gsap', 'split-type'],
  },
  ssgOptions: {
    // Writes /projects/<name>.html, which Cloudflare Pages serves at
    // /projects/<name> (no trailing slash, matching the sitemap and canonicals)
    dirStyle: 'flat',
    // Pre-render the homepage plus one page per project
    includedRoutes() {
      return ['/', ...projectsData.projects.map((project) => project.slug)]
    },
  },
})
