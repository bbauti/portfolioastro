import { textRoutes } from '#shared/markdown'

// Serves the Markdown twins, llms.txt and sitemap.xml; prerendered to static files at build.
export default defineEventHandler((event) => {
  const route = textRoutes[event.path.split('?')[0]!]
  if (!route) return
  setHeader(event, 'content-type', route.type)
  return route.body()
})
