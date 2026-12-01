<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { projects, caseMetrics } from '../config/portfolio'
import ProjectCard from './ProjectCard.vue'
const base = import.meta.env.BASE_URL
const categories = ['全部', ...new Set(projects.map(p => p.category))]
const filter = ref('全部')
const visible = computed(() => projects.filter(p => filter.value === '全部' || p.category === filter.value))
const selected = ref<(typeof projects)[number]>()
const modal = ref<HTMLDialogElement>()
const heading = ref<HTMLElement>()
const closing = ref(false)
let closeTimer = 0
let opener: HTMLElement | null = null
async function syncHash() {
  window.clearTimeout(closeTimer)
  closing.value = false
  const item = projects.find(p => location.hash === '#work-' + p.id)
  if (item) {
    if (!selected.value) opener = document.activeElement as HTMLElement
    selected.value = item
    await nextTick()
    if (!modal.value?.open) modal.value?.showModal()
    heading.value?.focus({ preventScroll:true })
    if (modal.value) modal.value.scrollTop = 0
    document.body.classList.add('modal-open')
  } else {
    modal.value?.close()
    if (selected.value) {
      if (opener && opener !== document.body) opener.focus({ preventScroll: true })
      else document.getElementById('projects')?.focus()
    }
    selected.value = undefined
    document.body.classList.remove('modal-open')
  }
}
function closeProject() {
  if (closing.value) return
  const finish = () => {
    history.replaceState(null, '', location.pathname + location.search + '#projects')
    void syncHash()
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish()
  else {
    closing.value = true
    closeTimer = window.setTimeout(finish, 140)
  }
}
onMounted(() => {
  void syncHash()
  window.addEventListener('hashchange', syncHash)
})
onUnmounted(() => {
  window.clearTimeout(closeTimer)
  document.body.classList.remove('modal-open')
  window.removeEventListener('hashchange', syncHash)
})
</script>
<template>
  <div class="archive">
      <div class="filters" aria-label="项目类别"><button v-for="c in categories" :key="c" :aria-pressed="filter === c" @click="filter = c">{{ c }} <small v-if="c === '全部'">{{ projects.length }}</small></button></div>
    <div class="project-layout">
      <template v-for="p in visible" :key="p.id">
        <a v-if="p.id === 'orbital'" class="game-feature" href="#work-orbital">
          <img :src="base + 'media/orbital-cover.webp'" alt="月明泉 · 轨道归航游戏海报" loading="lazy">
          <div>
            <p class="eyebrow">Orbital Homecoming</p>
            <h3>{{ p.title }}</h3>
            <p>{{ p.role }}</p>
            <p>{{ p.description }}</p>
            <b>观看 24 秒实机片段 →</b>
          </div>
        </a>
        <ProjectCard v-else :project="p" featured />
      </template>
    </div>
  <dialog ref="modal" :class="{ closing }" aria-labelledby="project-title" @cancel.prevent="closeProject" @click="(event) => {if(event.target === modal) closeProject()}">
    <div v-if="selected" class="case">
      <div class="case-bar"><span>{{ selected.category }}</span><button @click="closeProject" aria-label="关闭项目详情">关闭 ×</button></div>
      <h2 id="project-title" ref="heading" tabindex="-1">{{ selected.title }}</h2><p class="case-sub">{{ selected.subtitle }}</p>
      <div class="case-meta"><span>{{ selected.role }}</span><span>{{ selected.date }}</span></div>
      <template v-if="selected.id === 'orbital'"><figure><video controls playsinline preload="metadata" :poster="base + 'media/orbital-cover.webp'" :src="base + 'media/orbital-gameplay.mp4'" aria-label="轨道归航最终版游戏实录"></video><figcaption>最终版实机片段 · 月明泉庭院、空间站任务、Morgan 终战与校园烟花</figcaption></figure></template>
      <p class="case-lead">{{ selected.description }}</p>
      <dl v-if="caseMetrics[selected.id]" class="case-numbers"><div v-for="[value,label] in caseMetrics[selected.id]" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div></dl><h3 class="case-heading">项目实践</h3><ul class="case-list"><li v-for="point in selected.highlights" :key="point">{{ point }}</li></ul>
      <div class="tags"><span v-for="tag in selected.tags" :key="tag">{{ tag }}</span></div>
      <a v-if="selected.link" class="button solid" :href="selected.link.url" target="_blank" rel="noreferrer">{{ selected.link.label }}</a>
    </div>
  </dialog>
  </div>
</template>
