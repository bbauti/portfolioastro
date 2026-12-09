<script setup lang="ts">
import { mdPath, site } from '#shared/site'

defineProps<{ path: string }>()
</script>

<template>
  <footer class="footer">
    <span>{{ site.name }}, {{ site.location.split(',')[0] }}</span>
    <span class="footer-links">
      <a :href="mdPath(path)" class="tip" data-tip="Same page, for agents">Markdown</a>
      <a href="/llms.txt">llms.txt</a>
      <a :href="site.source">Source</a>
    </span>
  </footer>
</template>
