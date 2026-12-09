// Cloudflare Pages Function: same URL, Markdown for agents, HTML for browsers.
// Runs only for the page routes listed in public/_routes.json.
import { markdownFor } from '../shared/negotiate'

type Context = {
  request: Request
  next: () => Promise<Response>
  env: { ASSETS: { fetch: (input: URL | Request) => Promise<Response> } }
}

export const onRequest = async ({ request, next, env }: Context) => {
  const url = new URL(request.url)
  // Previews and v2 must not compete with the live site in search results.
  const staging = url.hostname !== 'bbauti.ar'
  const md = ['GET', 'HEAD'].includes(request.method)
    ? markdownFor(url.pathname, request.headers.get('accept') ?? '', request.headers.get('user-agent') ?? '')
    : null

  if (md) {
    const asset = await env.ASSETS.fetch(new URL(md, url))
    if (asset.ok) {
      const headers = new Headers(asset.headers)
      headers.set('Content-Type', 'text/markdown; charset=utf-8')
      headers.set('Vary', 'Accept, User-Agent')
      headers.set('Content-Location', md)
      if (staging) headers.set('X-Robots-Tag', 'noindex')
      return new Response(request.method === 'HEAD' ? null : asset.body, { status: 200, headers })
    }
  }

  const res = await next()
  const headers = new Headers(res.headers)
  headers.append('Vary', 'Accept, User-Agent')
  const twin = markdownFor(url.pathname, 'text/markdown')
  if (twin && res.ok) headers.append('Link', `<${twin}>; rel="alternate"; type="text/markdown"`)
  if (staging) headers.set('X-Robots-Tag', 'noindex')
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers })
}
