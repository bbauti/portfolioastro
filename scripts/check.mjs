// Build gate: every page has a Markdown twin agents can reach, the CV URLs survive, and no framework JS ships.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { markdownFor } from '../shared/negotiate.ts'

const dist = new URL('../dist/', import.meta.url).pathname
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
const files = walk(dist).map((f) => `/${relative(dist, f)}`)
const read = (f) => readFileSync(join(dist, f), 'utf8')

const browser = 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
assert.equal(markdownFor('/', 'text/markdown, text/html;q=0.9'), '/index.md')
assert.equal(markdownFor('/work/iberojet', 'text/markdown'), '/work/iberojet.md')
assert.equal(markdownFor('/work/iberojet/', 'text/markdown'), '/work/iberojet.md')
assert.equal(markdownFor('/', browser), null)
assert.equal(markdownFor('/', 'text/html, text/markdown;q=0.5'), null)
assert.equal(markdownFor('/', '*/*', 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)'), '/index.md')
assert.equal(markdownFor('/', browser, 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'), null)
assert.equal(markdownFor('/cv.pdf', 'text/markdown'), null)
// Link-preview fetchers need the HTML for its og: tags.
for (const ua of ['Twitterbot/1.0', 'facebookexternalhit/1.1', 'WhatsApp/2.23.20.0', 'LinkedInBot/1.0', 'Slackbot-LinkExpanding 1.0', 'Discordbot/2.0', 'TelegramBot (like TwitterBot)']) {
  assert.equal(markdownFor('/', '*/*', ua), null, `${ua} must get HTML`)
}

const pages = files.filter((f) => f.endsWith('.html') && !['/200.html', '/404.html', '/cv-relay.html'].includes(f))
assert.ok(pages.length >= 3, `expected the home and case studies, got ${pages}`)
const llms = read('llms.txt')
for (const page of pages) {
  const md = markdownFor(page === '/index.html' ? '/' : page.replace(/\.html$/, ''), 'text/markdown')
  assert.ok(files.includes(md), `missing ${md}`)
  assert.ok(llms.includes(`https://bbauti.ar${md}`), `llms.txt does not list ${md}`)
  const html = read(page)
  const links = html.match(/<link[^>]+>/g) ?? []
  assert.ok(links.some((l) => l.includes('type="text/markdown"') && l.includes(`href="${md}"`)), `${page} lacks its alternate link`)
  const og = html.match(/property="og:image" content="https:\/\/bbauti\.ar(\/[^"]+)"/)?.[1]
  assert.ok(og && files.includes(og), `${page} points og:image at a missing file: ${og}`)
  assert.ok(!/<script[^>]+src=/.test(html) && !html.includes('/_nuxt/'), `${page} ships framework JavaScript or links build assets`)
}

for (const f of ['/favicon.ico', '/icon.svg', '/apple-touch-icon.png', '/cv.pdf', '/cv-relay.html', '/_headers', '/_routes.json', '/robots.txt', '/sitemap.xml', '/llms-full.txt', '/404.html']) {
  assert.ok(files.includes(f), `missing ${f}`)
}
assert.match(read('_headers'), /\/cv\.pdf\s+Access-Control-Allow-Origin: \*/)
assert.match(read('404.html'), /Nothing here/, '404.html must be the prerendered error page')
assert.ok(!files.includes('/200.html') && !files.some((f) => f.startsWith('/_nuxt/')), 'SPA fallback or unused build assets shipped')

console.log(`check ok: ${pages.length} pages, each with a Markdown twin`)
