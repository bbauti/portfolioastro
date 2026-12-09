<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } }>()
const missing = props.error.statusCode === 404

useHead({ title: missing ? 'Page not found' : 'Something went wrong', meta: [{ name: 'robots', content: 'noindex' }] })
useSeoMeta({ description: 'This page doesn’t exist. Bautista Igarzabal’s portfolio is at bbauti.ar.' })
</script>

<template>
  <div class="page">
    <main id="content" class="stack-lg">
      <div class="enter" style="--i: 0">
        <h1 class="name">{{ missing ? 'Nothing here' : 'Something went wrong' }}</h1>
        <p class="muted">{{ missing ? 'This page doesn’t exist, or it moved.' : 'Try again in a moment.' }}</p>
      </div>
      <p class="enter" style="--i: 1">
        <a href="/" class="pill"><span class="pill-arrow w" aria-hidden="true">←</span> Back home</a>
      </p>
    </main>
  </div>
</template>
