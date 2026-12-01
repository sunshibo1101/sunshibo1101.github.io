<script setup lang="ts">
import { computed } from 'vue'
import type { TimelineItem } from '../types/portfolio'
const props = defineProps<{ items: TimelineItem[] }>()
const chronological = computed(() => [...props.items].sort((a, b) => a.sortOrder - b.sortOrder))
</script>

<template>
  <ol class="career-track" aria-label="教育与工作经历，按时间先后排列">
    <li v-for="item in chronological" :key="item.sortOrder">
      <p class="period">{{ item.period }}</p>
      <h3>{{ item.organization.split(' · ')[0] }}</h3>
      <p class="position">{{ item.title }}</p>
      <p class="summary">{{ item.summary }}</p>
    </li>
  </ol>
</template>

<style scoped>
.career-track { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 0; margin: 0; list-style: none }
.career-track li { position: relative; padding: 1.1rem 1.5rem 0 0; border-top: 1px solid var(--line-strong) }
.career-track li::before { content: ''; position: absolute; top: -5px; left: 0; width: 8px; height: 8px; border-radius: 50%; background: var(--bg); border: 1px solid var(--aqua-dim) }
.career-track li:last-child::before { background: var(--aqua); box-shadow: 0 0 10px var(--aqua-dim) }
.period { margin: 0 0 .4rem; font: 500 .88rem var(--font-mono); color: var(--aqua) }
.career-track h3 { margin: 0; font-size: 1.18rem }
.position { margin: .2rem 0; color: var(--text-dim) }
.summary { margin: .35rem 0 0; color: var(--muted); font-size: .93rem }
@media(max-width:700px) {
  .career-track { grid-template-columns: 1fr }
  .career-track li { padding: 0 0 1.3rem 1.2rem; border-top: 0; border-left: 1px solid var(--line-strong) }
  .career-track li::before { left: -5px; top: .25rem }
  .career-track li:last-child { padding-bottom: 0; border-color: transparent }
}
</style>
