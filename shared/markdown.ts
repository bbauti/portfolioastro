import { caseStudies, mdPath, projects, site, stack, work, workPath, type Work } from './site'

const abs = (path: string) => (path.startsWith('http') ? path : site.url + path)

function contact() {
  return [
    '## Contact',
    '',
    `- Email: ${site.email}`,
    ...site.links.map((l) => `- ${l.label}: ${abs(l.href)}`),
    `- Location: ${site.location} (GMT-3), remote`,
  ].join('\n')
}

export function homeMarkdown() {
  return [
    `# ${site.name}`,
    '',
    `> ${site.role} in ${site.location}. Vue, Nuxt and TypeScript.`,
    '',
    ...site.intro.flatMap((p) => [p, '']),
    '## Work',
    '',
    'Placed by the agency Varcreative with Ávoris Travel (Grupo Barceló, Spain) since 2024.',
    '',
    ...work.map((w) => {
      const name = w.slug ? `[${w.name}](${abs(mdPath(workPath(w.slug)))})` : w.name
      return `- ${name}: ${w.summary}. ${w.years.replace(' – ', '–')}.`
    }),
    '',
    '## Projects',
    '',
    ...projects.map((p) => `- [${p.name}](${p.href}): ${p.detail}`),
    '',
    '## Stack',
    '',
    ...stack.map((s) => `- ${s.label}: ${s.items}`),
    '',
    contact(),
    '',
  ].join('\n')
}

export function caseMarkdown(w: Work & { slug: string }) {
  return [
    `# ${w.name}: ${w.title}`,
    '',
    `> ${w.summary}.`,
    '',
    `- Role: ${w.role}`,
    `- Period: ${w.period}`,
    ...(w.stack ? [`- Stack: ${w.stack.join(', ')}`] : []),
    ...(w.url ? [`- Site: ${w.url}`] : []),
    '',
    ...(w.sections ?? []).flatMap((s) => [
      `## ${s.heading}`,
      '',
      ...(s.text ?? []).flatMap((p) => [p, '']),
      ...(s.list?.length ? [...s.list.map((i) => `- ${i}`), ''] : []),
    ]),
    `Back to the portfolio: ${abs(mdPath('/'))}`,
    '',
  ].join('\n')
}

// Every Markdown twin, keyed by its URL path.
export const documents: Record<string, () => string> = {
  [mdPath('/')]: homeMarkdown,
  ...Object.fromEntries(caseStudies.map((w) => [mdPath(workPath(w.slug)), () => caseMarkdown(w)])),
}

// https://llmstxt.org
export function llmsTxt() {
  return [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Every page also exists as Markdown: request its usual URL with \`Accept: text/markdown\`, or open the \`.md\` files listed below (the home page is ${abs('/index.md')}).`,
    '',
    '## Pages',
    '',
    `- [Portfolio](${abs(mdPath('/'))}): profile, work, projects, stack and contact`,
    ...caseStudies.map((w) => `- [${w.name}](${abs(mdPath(workPath(w.slug)))}): ${w.title}`),
    '',
    '## Optional',
    '',
    `- [Everything in one file](${abs('/llms-full.txt')})`,
    `- [CV (PDF)](${abs('/cv.pdf')})`,
    '',
  ].join('\n')
}

export const llmsFull = () => Object.values(documents).map((d) => d()).join('\n---\n\n')

export const pagePaths = ['/', ...caseStudies.map((w) => workPath(w.slug))]

export function sitemap() {
  const urls = pagePaths.map((p) => `  <url><loc>${abs(p === '/' ? '/' : p)}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

// Text routes rendered at build time next to the HTML pages.
export const textRoutes: Record<string, { type: string; body: () => string }> = {
  ...Object.fromEntries(Object.entries(documents).map(([p, body]) => [p, { type: 'text/markdown; charset=utf-8', body }])),
  '/llms.txt': { type: 'text/plain; charset=utf-8', body: llmsTxt },
  '/llms-full.txt': { type: 'text/plain; charset=utf-8', body: llmsFull },
  '/sitemap.xml': { type: 'application/xml; charset=utf-8', body: sitemap },
}
