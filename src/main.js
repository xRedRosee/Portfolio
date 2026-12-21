import './assets/main.css'

import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router'

// vite-ssg pre-renders every route to static HTML at build time,
// then hydrates it in the browser like a normal Vue app.
export const createApp = ViteSSG(App, {
  routes,
  base: import.meta.env.BASE_URL,
})
