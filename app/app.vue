<script setup lang="ts">
import enhance from '~/enhance.js?raw'

useHead({
  script: [
    // During a cross-document view transition the crossfade is the entrance, so skip the staggered one.
    { innerHTML: "addEventListener('pagereveal',e=>{if(e.viewTransition)document.documentElement.dataset.vt=''})" },
    { innerHTML: enhance, tagPosition: 'bodyClose' },
  ],
})
</script>

<template>
  <a class="skip" href="#content">Skip to content</a>
  <NuxtPage />
</template>
