<script setup lang="ts">
// One line of a list: title, description, hairline, meta. Internal links get →, external ones ↗.
const props = defineProps<{ title: string; desc?: string; meta?: string; href?: string; vt?: string; preview?: string }>()
const external = props.href?.startsWith('http')
</script>

<template>
  <component :is="href ? 'a' : 'div'" class="row" :href="href" :data-preview="preview">
    <span class="row-title" :style="vt ? { viewTransitionName: vt } : undefined">{{ title }}</span>
    <span v-if="desc" class="row-desc">{{ desc }}</span>
    <span class="row-rule" aria-hidden="true" />
    <span class="row-meta">{{ meta }}</span>
    <span class="row-go" :class="{ ne: external }" aria-hidden="true">{{ href ? (external ? '↗' : '→') : '' }}</span>
  </component>
</template>
