// Agent and LLM crawler user agents that get Markdown even without asking for it. Search engines are deliberately absent.
const AGENTS = /ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|ChatGPT-User|GPTBot|OAI-SearchBot|PerplexityBot|Perplexity-User|MistralAI-User|cohere-ai|Meta-ExternalAgent|DuckAssistBot/i

function quality(accept: string, type: string) {
  let q = 0
  for (const part of accept.split(',')) {
    const [media, ...params] = part.toLowerCase().split(';').map((s) => s.trim())
    if (media !== type) continue
    const qParam = params.find((p) => p.trim().startsWith('q='))
    q = Math.max(q, qParam ? Number(qParam.trim().slice(2)) || 0 : 1)
  }
  return q
}

// Returns the Markdown twin to serve for a page request, or null to serve the HTML.
export function markdownFor(pathname: string, accept = '', userAgent = ''): string | null {
  if (/\.[a-z0-9]+$/i.test(pathname)) return null
  const md = quality(accept, 'text/markdown')
  const wants = (md > 0 && md >= quality(accept, 'text/html')) || AGENTS.test(userAgent)
  if (!wants) return null
  const clean = pathname.replace(/\/+$/, '')
  return clean ? `${clean}.md` : '/index.md'
}
