<script setup lang="ts">
import type { SkillGroup } from '../types/portfolio'
defineProps<{ groups: SkillGroup[] }>()
</script>
<template>
  <div class="skills-grid">
    <article v-for="group in groups" :key="group.title" class="skill-group" data-reveal>
      <p class="eyebrow">{{ group.description }}</p><h3>{{ group.title }}</h3>
      <ul class="tags"><li v-for="skill in group.skills" :key="skill">{{ skill }}</li></ul>
    </article>
  </div>
</template>
