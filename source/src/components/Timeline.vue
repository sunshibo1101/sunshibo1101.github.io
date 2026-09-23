<script setup lang="ts">
import { computed } from 'vue'
import type { TimelineItem } from '../types/portfolio'
const props = defineProps<{ items: TimelineItem[] }>()
const sortedItems = computed(() => [...props.items].sort((a, b) => b.sortOrder - a.sortOrder))
</script>

<template>
  <div class="timeline">
    <article v-for="item in sortedItems" :key="`${item.period}-${item.title}`" class="timeline-item" data-reveal>
      <div class="timeline-meta"><span>{{ item.period }}</span><span>{{ item.category }}</span></div>
      <div class="timeline-marker"></div>
      <div class="timeline-content">
        <h3>{{ item.title }}</h3>
        <p class="organization">{{ item.organization }}</p>
        <p class="timeline-summary">{{ item.description[0] }}</p>
        <div class="timeline-branches" aria-label="该阶段的项目与成果">
          <article v-for="branch in item.branches" :key="branch.title" class="timeline-branch">
            <span>{{ branch.label }}</span>
            <div><h4>{{ branch.title }}</h4><p>{{ branch.description }}</p></div>
          </article>
        </div>
      </div>
    </article>
  </div>
</template>