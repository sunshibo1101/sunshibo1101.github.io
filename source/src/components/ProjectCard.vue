<script setup lang="ts">
import type { Project } from '../types/portfolio'

defineProps<{ project: Project; index: number }>()

/** 把 0-based 索引格式化为工程图号：01 / 02 / 03 */
const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <article class="project-card" data-reveal>
    <div class="project-visual" :class="`visual-${index % 3}`">
      <img v-if="project.image" :src="project.image" :alt="project.imageAlt" loading="lazy" />
      <template v-else>
        <span class="visual-index">{{ pad(index) }}</span>
        <span class="visual-grid" aria-hidden="true"></span>
        <span class="visual-label">{{ project.eyebrow }}</span>
      </template>
      <span class="visual-part">FIG. {{ pad(index) }}</span>
    </div>
    <div class="project-body">
      <div class="card-topline">
        <p class="eyebrow">{{ project.eyebrow }}</p>
        <span v-if="project.status" class="status">{{ project.status }}</span>
      </div>
      <h3>{{ project.title }}</h3>
      <p class="project-description">{{ project.description }}</p>
      <ul class="highlights"><li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li></ul>
      <div class="card-footer">
        <ul class="tags"><li v-for="tag in project.tags" :key="tag">{{ tag }}</li></ul>
        <div v-if="project.githubUrl || project.demoUrl" class="project-links">
          <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" rel="noreferrer">Code ↗</a>
          <a v-if="project.demoUrl" :href="project.demoUrl" target="_blank" rel="noreferrer">View ↗</a>
        </div>
      </div>
    </div>
  </article>
</template>
