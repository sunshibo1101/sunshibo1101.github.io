<script setup lang="ts">
import type { Achievement } from '../types/portfolio'
defineProps<{ items: Achievement[] }>()
</script>
<template>
  <div class="achievement-list">
    <article v-for="item in items" :key="item.name" class="achievement" data-reveal>
      <span class="achievement-type">{{ item.type }}</span>
      <div><h3>{{ item.name }}</h3><p>{{ item.description }}</p></div>
      <div class="achievement-meta"><span>{{ item.issuer }}</span><span>{{ item.date }}</span></div>
    </article>
  </div>
</template>
