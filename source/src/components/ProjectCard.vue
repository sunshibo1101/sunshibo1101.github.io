<script setup lang="ts">
import type { Project } from '../types/portfolio'
import { trafficStanding } from '../config/portfolio'
defineProps<{ project: Project; featured?: boolean }>()
</script>
<template>
  <article :class="['archive-card', { featured }]">
    <a :href="'#work-' + project.id" :aria-label="'查看项目：' + project.title">
      <div v-if="featured" :class="['card-art', project.id]" aria-hidden="true">
        <template v-if="project.id === 'traffic'">
          <small>KAGGLE / IEEE BIG DATA CUP</small><div class="rank rank-percent">{{ trafficStanding }}</div><span class="art-note">团队最终排名</span>
          <div class="road"><i></i><i></i><i></i><i></i></div>
        </template>
        <template v-else-if="project.id === 'tutor'">
          <div class="doc-sheet back"></div><div class="doc-sheet"><b>Course Tutor</b><em></em><em></em><strong>查看引用原页</strong><em></em></div>
          <small class="art-foot">PDF / AI 学习工作台</small>
        </template>
        <template v-else-if="project.id === 'hybrid'">
          <small>实时混合模拟 · 误差补偿</small>
          <strong class="patent-title">发明专利</strong>
          <span class="art-note">ZL 2020 1 0333037.1</span>
        </template>
      </div>
      <div class="project-copy">
        <div class="project-meta"><span>{{ project.category }}</span><span>{{ project.date }}</span></div>
        <h3>{{ project.title }}</h3><p class="subtitle">{{ project.subtitle }}</p>
        <p v-if="featured" class="description">{{ project.description }}</p>
        <div class="project-end"><span>{{ project.role }}</span><span class="plus" aria-hidden="true">＋</span></div>
      </div>
    </a>
  </article>
</template>
