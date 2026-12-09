<script setup lang="ts">
import { caseStudies, site, workPath } from '#shared/site'

const route = useRoute()
const index = caseStudies.findIndex((w) => w.slug === route.params.slug)
if (index < 0) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const study = caseStudies[index]!
const next = caseStudies[(index + 1) % caseStudies.length]!
const host = study.url ? new URL(study.url).host.replace(/^www\./, '') : ''

usePage({
  path: workPath(study.slug),
  title: `${study.name} · ${site.name}`,
  description: `${study.title}. ${study.role}, ${study.period}.`,
  image: { src: `og-${study.slug}.jpg`, alt: `${study.name}: ${study.title}, next to a screenshot of the site.` },
})
</script>

<template>
  <div>
    <header class="topbar">
      <a href="/" class="back"><span class="pill-arrow w" aria-hidden="true">←</span> {{ site.name }}</a>
    </header>

    <div class="page page-study">
      <main id="content">
        <article class="stack-xl study">
          <header class="stack-lg">
            <div class="enter" style="--i: 0">
              <h1 class="study-name" :style="{ viewTransitionName: `title-${study.slug}` }">{{ study.name }}</h1>
              <p class="study-title">{{ study.title }}</p>
            </div>
            <dl class="pairs enter" style="--i: 1">
              <dt>Role</dt>
              <dd>{{ study.role }}</dd>
              <dt>Period</dt>
              <dd>{{ study.period }}</dd>
              <dt>Stack</dt>
              <dd>{{ study.stack?.join(', ') }}</dd>
              <template v-if="study.url">
                <dt>Site</dt>
                <dd><a class="link" :href="study.url">{{ host }}</a> <span class="ne muted" aria-hidden="true">↗</span></dd>
              </template>
            </dl>
          </header>

          <figure v-if="study.image" class="shot enter" style="--i: 2">
            <picture>
              <source type="image/avif" :srcset="`/img/${study.image.src}-640.avif 640w, /img/${study.image.src}-1280.avif 1280w`" sizes="(min-width: 700px) 624px, calc(100vw - 40px)" />
              <img
                :src="`/img/${study.image.src}-1280.webp`"
                :srcset="`/img/${study.image.src}-640.webp 640w, /img/${study.image.src}-1280.webp 1280w`"
                sizes="(min-width: 700px) 624px, calc(100vw - 40px)"
                width="1280"
                height="960"
                :alt="study.image.alt"
                fetchpriority="high"
                decoding="async"
              />
            </picture>
          </figure>

          <section v-for="s in study.sections" :key="s.heading" class="prose enter" style="--i: 3">
            <h2>{{ s.heading }}</h2>
            <p v-for="p in s.text" :key="p">{{ p }}</p>
            <ul v-if="s.list">
              <li v-for="item in s.list" :key="item">{{ item }}</li>
            </ul>
          </section>
        </article>

        <section class="next" aria-labelledby="next">
          <h2 id="next" class="label">Next</h2>
          <Row :title="next.name" :desc="next.summary" :meta="next.years" :href="workPath(next.slug)" />
        </section>
      </main>

      <SiteFooter :path="workPath(study.slug)" />
    </div>
  </div>
</template>
