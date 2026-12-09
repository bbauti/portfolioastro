import { pagePaths, textRoutes } from './shared/markdown'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  css: ['~/assets/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'preload', href: '/fonts/inter-4.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      meta: [
        // Home screen label; iOS would otherwise truncate the page title.
        { name: 'apple-mobile-web-app-title', content: 'Bautista' },
        { name: 'theme-color', content: '#fcfcfd', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#0b0b0c', media: '(prefers-color-scheme: dark)' },
      ],
    },
  },
  // Plain HTML with no framework JavaScript; app.vue adds one small inline script.
  routeRules: { '/**': { noScripts: true } },
  // Template comments ship, so <!--email_off--> reaches Cloudflare: its email obfuscation
  // would otherwise swap the mailto link for one that needs a decoding script.
  vue: { compilerOptions: { comments: true } },
  features: { inlineStyles: true },
  experimental: { payloadExtraction: false, prerenderErrorPages: true },
  // Cloudflare Pages already publishes dist/. Production only: `nuxt dev` empties its output dir.
  $production: { nitro: { output: { publicDir: 'dist' } } },
  nitro: {
    prerender: {
      autoSubfolderIndex: false,
      routes: [...pagePaths, ...Object.keys(textRoutes)],
      // No SPA fallback: every page is prerendered, and 404.html comes from error.vue.
      ignore: ['/200.html'],
    },
  },
})
