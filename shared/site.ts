// Single source of truth: the HTML pages, the Markdown twins, llms.txt and the sitemap all read from here.

export const site = {
  url: 'https://bbauti.ar',
  name: 'Bautista Igarzabal',
  role: 'Frontend engineer',
  location: 'Buenos Aires, Argentina',
  timeZone: 'America/Argentina/Buenos_Aires',
  email: 'bautistaigarzabal11@gmail.com',
  description:
    'Frontend engineer in Buenos Aires, working with Vue, Nuxt and TypeScript. Primary frontend engineer of Iberojet’s flight-booking platform.',
  intro: [
    'I’m a frontend engineer in Buenos Aires. Since 2024 I’ve been the primary frontend engineer of Iberojet’s flight-booking platform: I wrote its first commit, and more than half of the ones since, with Vue, Nuxt and TypeScript.',
    'I care about fast server rendering, accessible interfaces and the small details people feel before they notice them.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/bbauti' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bbauti' },
    { label: 'CV', href: '/cv.pdf' },
  ],
  source: 'https://github.com/bbauti/portfolioastro',
}

export type Section = { heading: string; text?: string[]; list?: string[] }

export type Work = {
  name: string
  summary: string
  years: string
  slug?: string
  // Case-study fields, only for entries with a slug.
  title?: string
  role?: string
  period?: string
  stack?: string[]
  url?: string
  image?: { src: string; alt: string }
  sections?: Section[]
}

export const work: Work[] = [
  {
    name: 'Iberojet',
    summary: 'Flight booking for Ávoris Travel',
    years: '2024 – now',
    slug: 'iberojet',
    title: 'Flight booking for an airline, from the first commit',
    role: 'Primary frontend engineer, placed by Varcreative',
    period: 'Feb 2024 – now',
    stack: ['Nuxt', 'Vue 3', 'TypeScript', 'Pinia', 'Vitest', 'Playwright'],
    url: 'https://www.iberojet.com/',
    image: { src: 'iberojet', alt: 'Iberojet’s home page with the flight search form over a spring campaign banner.' },
    sections: [
      {
        heading: 'Overview',
        text: [
          'Iberojet is the airline of Ávoris Travel, part of Spain’s Grupo Barceló. In February 2024 I bootstrapped the codebase of its new booking site. I’ve been its primary frontend engineer since, with more than half of its commits, working remotely on Spain hours with a distributed team.',
          'One Nuxt codebase serves several country sites in Spanish, English and Portuguese, with CMS-driven content, per-domain SEO and API response caching.',
        ],
      },
      {
        heading: 'What I built',
        list: [
          'The booking funnel: one-way and multi-destination search, fare calendar, passenger forms with validation, an interactive seat map, extras and payment confirmation.',
          'Online check-in and manage-my-booking: seat changes, cabin upgrades and special-assistance requests, integrated with the airline’s reservation system through internal APIs.',
          'Multi-site and i18n plumbing shared by every country site.',
        ],
      },
      {
        heading: 'Keeping it fast and reliable',
        text: [
          'I own SSR performance and production observability. I integrated Instana APM, traced server-rendered pages stalling for about 75 seconds across Instana and OpenShift, and shipped render-queue saturation protection. I also added retries for flaky upstream services.',
          'Quality runs through Vitest, Testing Library and Playwright end-to-end tests, SonarQube, Bitbucket Pipelines and Docker/Helm deployments on OpenShift.',
        ],
      },
      {
        heading: 'Also at Ávoris',
        list: [
          'Iberojet CMS: built the initial codebase for multi-domain content (offers, banners, menus), per-domain SEO and a preview-and-publish workflow. Vue 3, TanStack Query, Tiptap.',
          'Flight punctuality dashboard: top contributor to this internal operations tool. Vue 3, Vuetify.',
          'Crew mobile app: FusionAuth login, catering and in-flight Wi-Fi features. React Native, Expo.',
        ],
      },
    ],
  },
  {
    name: 'PlanB',
    summary: 'Experiences booking and back-office',
    years: '2024 – 2025',
    slug: 'planb',
    title: 'A booking site and the back-office behind it',
    role: 'Frontend engineer, placed by Varcreative',
    period: 'Aug 2024 – Nov 2025',
    stack: ['Nuxt', 'Vue 3', 'TypeScript', 'FusionAuth'],
    image: { src: 'planb', alt: 'PlanB’s home page with a search bar and experience categories.' },
    sections: [
      {
        heading: 'Overview',
        text: [
          'PlanB is Ávoris’ experiences and gift-box company. I built both of its apps: the public booking site in Nuxt and the back-office in Vue 3, authoring about 80% of the commits in each. The public site has since gone offline.',
        ],
      },
      {
        heading: 'Back-office',
        list: [
          'Role-based access with provider-specific roles and FusionAuth single sign-on.',
          'SAP integration for exports and cancellations.',
          'Stock control, orders, an availability calendar and experience publishing.',
        ],
      },
    ],
  },
  { name: 'Agency clients', summary: 'Vue and Nuxt apps at Varcreative', years: '2023 – 2024' },
  { name: 'Molino Chacabuco', summary: 'Intern, invoice OCR pipeline', years: '2023' },
]

// `detail` only appears in the Markdown twin, where there is room for it.
// image: base name of a 640×480 screenshot in public/img, shown beside the row on hover.
export type Project = { name: string; summary: string; tech: string; href: string; detail: string; image?: string }

export const projects: Project[] = [
  { name: 'Impostor', summary: 'Real-time multiplayer party game', tech: 'Nuxt, WebSockets', href: 'https://impostor.bbauti.ar/', detail: 'Live social-deduction game for groups. Nuxt 4, WebSockets, Supabase, Sentry, PWA, Cloudflare Workers. Source: https://github.com/bbauti/impostor', image: 'impostor' },
  { name: 'warframe-mcp', summary: 'MCP server for game data, on npm', tech: 'TypeScript, Zod', href: 'https://github.com/bbauti/warframe-mcp', detail: 'MCP server published on npm as @bbauti/warframe-mcp. Gives LLM clients typed tools over game data: items, market prices, drops and world state. TypeScript, Zod.', image: 'warframe-mcp' },
  { name: 'Gym Tracker', summary: 'Offline-first workout tracker', tech: 'Expo, SQLite', href: 'https://github.com/bbauti/gym-tracker', detail: 'Offline-first workout tracker for iOS and Android with progression suggestions, personal records, timers and notifications. Expo, React Native, Drizzle ORM, SQLite, Skia.', image: 'gym' },
  { name: 'modtracker', summary: 'Live tracking for Modrinth modpacks', tech: 'Nuxt, Nitro', href: 'https://github.com/bbauti/modtracker', detail: 'Tracks Modrinth mods and modpacks, detects changes and streams live updates over WebSockets. Nuxt, Nitro, Drizzle, a background worker, Vitest.', image: 'modtracker' },
  { name: 'AtlassianBot', summary: 'Daily reports from Jira and Bitbucket', tech: 'Bun, AI SDK', href: 'https://github.com/bbauti/atlassian-bot', detail: 'CLI that turns Bitbucket and Jira activity into daily reports summarized by language models. Bun, TypeScript, AI SDK.', image: 'atlassianbot' },
  { name: 'QPC-TUI', summary: 'Terminal news reader over SSH', tech: 'Go, Bubble Tea', href: 'https://github.com/bbauti/qpc-tui', detail: 'Terminal UI news reader for a local news site, served over SSH. Go, Bubble Tea.', image: 'qpc' },
  { name: 'Punto Bazar', summary: 'Inventory and sales dashboard', tech: 'SvelteKit, Supabase', href: 'https://github.com/bbauti/dashboard', detail: 'Inventory and sales dashboard built for a programming diploma: stock, cart with tax and shipping, analytics and low-stock alerts. SvelteKit, Supabase.', image: 'bazar' },
]

export const stack: { label: string; items: string }[] = [
  { label: 'Frontend', items: 'Vue 3, Nuxt, TypeScript, Pinia, TanStack Query, Tailwind' },
  { label: 'Testing', items: 'Vitest, Testing Library, Playwright' },
  { label: 'Platform', items: 'Node, Nitro, Docker, OpenShift, Instana, Kibana' },
  { label: 'AI tooling', items: 'Agentic coding, MCP servers, AI SDK' },
]

export const caseStudies = work.filter((w): w is Work & { slug: string } => Boolean(w.slug))

export const workPath = (slug: string) => `/work/${slug}`

// '/' -> '/index.md', '/work/x' -> '/work/x.md'
export const mdPath = (path: string) => (path === '/' ? '/index.md' : `${path}.md`)
