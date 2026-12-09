<script setup lang="ts">
import { caseStudies, projects, site, stack, work, workPath } from '#shared/site'

usePage({ path: '/', title: `${site.name} · ${site.role}`, description: site.description })

const person = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    url: `${site.url}/`,
    email: `mailto:${site.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Buenos Aires', addressCountry: 'AR' },
    worksFor: { '@type': 'Organization', name: 'Varcreative' },
    knowsAbout: ['Vue', 'Nuxt', 'TypeScript', 'Web performance', 'Accessibility'],
    sameAs: site.links.filter((l) => l.href.startsWith('http')).map((l) => l.href),
  },
}
// Case studies are a few KB of HTML: fetch them up front so a tap opens them at once, even on touch.
const prefetch = { prefetch: [{ urls: caseStudies.map((c) => workPath(c.slug)), eagerness: 'immediate' }] }
useHead({
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(person) },
    { type: 'speculationrules', innerHTML: JSON.stringify(prefetch) },
  ],
})
</script>

<template>
  <div class="page">
    <header class="masthead enter" style="--i: 0">
      <div>
        <h1 class="name">{{ site.name }}</h1>
        <p class="muted">{{ site.role }}</p>
      </div>
      <p class="muted place">Buenos Aires <time class="clock tip" :data-clock="site.timeZone" /></p>
    </header>

    <main id="content" class="stack-xl">
      <section class="stack-lg" aria-label="About">
        <div class="intro enter" style="--i: 1">
          <p v-for="p in site.intro" :key="p">{{ p }}</p>
        </div>
        <ul class="links enter" style="--i: 2" aria-label="Contact">
          <li class="email">
            <!--email_off--><a class="pill" :href="`mailto:${site.email}`">Email</a><!--/email_off-->
            <button type="button" class="pill copy" :data-copy="site.email" aria-label="Copy email address">
              <svg class="i i-copy" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="2" /><path d="M10.5 3.5v-.25A1.75 1.75 0 0 0 8.75 1.5h-5.5A1.75 1.75 0 0 0 1.5 3.25v5.5c0 .97.78 1.75 1.75 1.75h.25" /></svg>
              <svg class="i i-check" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>
            </button>
            <span class="sr-only" role="status" data-copy-status />
          </li>
          <li v-for="l in site.links" :key="l.label">
            <a class="pill" :href="l.href">{{ l.label }} <span class="pill-arrow ne" aria-hidden="true">↗</span></a>
          </li>
        </ul>
      </section>

      <section class="enter" style="--i: 3" aria-labelledby="work">
        <h2 id="work" class="label">Work</h2>
        <ul class="rows">
          <li v-for="w in work" :key="w.name">
            <Row
              :title="w.name"
              :desc="w.summary"
              :meta="w.years"
              :href="w.slug ? workPath(w.slug) : undefined"
              :vt="w.slug ? `title-${w.slug}` : undefined"
              :preview="w.image ? `/img/${w.image.src}-640.avif` : undefined"
            />
          </li>
        </ul>
      </section>

      <section class="enter" style="--i: 4" aria-labelledby="projects">
        <h2 id="projects" class="label">Projects</h2>
        <ul class="rows">
          <li v-for="p in projects" :key="p.name">
            <Row :title="p.name" :desc="p.summary" :meta="p.tech" :href="p.href" :preview="p.image ? `/img/${p.image}-640.avif` : undefined" />
          </li>
        </ul>
      </section>

      <section class="enter" style="--i: 5" aria-labelledby="stack">
        <h2 id="stack" class="label">Stack</h2>
        <dl class="pairs">
          <template v-for="s in stack" :key="s.label">
            <dt>{{ s.label }}</dt>
            <dd>{{ s.items }}</dd>
          </template>
        </dl>
      </section>
    </main>

    <SiteFooter class="enter" style="--i: 6" path="/" />
  </div>
</template>
