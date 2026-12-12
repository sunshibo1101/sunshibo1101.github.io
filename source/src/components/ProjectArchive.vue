<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { projects, caseMetrics } from '../config/portfolio'
import Icon from './Icon.vue'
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
    modal.value?.querySelector('video')?.pause()
    modal.value?.close()
    if (selected.value) {
      if (opener && opener !== document.body && opener.isConnected) opener.focus({ preventScroll: true })
      else {
        const archive=document.getElementById('projects')
        archive?.focus({preventScroll:true})
        archive?.scrollIntoView({behavior:'instant'})
      }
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
  <div class="archive-top">
    <h2>项目作品</h2>
    <div class="filters" role="group" aria-label="按类别筛选项目">
      <button v-for="c in categories" :key="c" :aria-pressed="filter===c" @click="filter=c">{{c==='数字孪生与工程'?'数字孪生':c}}</button>
    </div>
  </div>
  <div class="project-layout" :class="{complete:filter==='全部'}">
    <ProjectCard v-for="p in visible" :key="p.id" :project="p"/>
  </div>
  <dialog ref="modal" :class="{ closing }" aria-labelledby="project-title" @cancel.prevent="closeProject" @click="(e)=>{if(e.target===modal)closeProject()}">
    <article v-if="selected" class="case">
      <div class="case-bar">
        <span>{{selected.category}}</span><time>{{selected.date}}</time>
        <button class="iconbtn" @click="closeProject" aria-label="关闭项目详情"><Icon name="close"/></button>
      </div>
      <div class="case-body">
        <h2 id="project-title" ref="heading" tabindex="-1">{{ selected.title }}</h2>
        <p class="case-sub">{{selected.subtitle}}</p>
        <figure v-if="selected.id==='orbital'">
          <video controls playsinline preload="metadata" :poster="base+'media/orbital-cover.webp'" :src="base+'media/orbital-gameplay.mp4'" aria-label="轨道归航最终版游戏实录"></video>
          <figcaption>最终版实机片段 · 月明泉庭院、空间站任务、Morgan 终战与校园烟花</figcaption>
        </figure>
        <figure v-else class="illustration" :data-art="selected.id">
          <img :src="base+'media/'+selected.id+'.webp'" alt=""><figcaption>项目示意图 · AI 生成</figcaption>
        </figure>
        <p class="case-role"><Icon name="layers"/>{{selected.role}}</p>
        <p>{{selected.description}}</p>
        <dl v-if="caseMetrics[selected.id]" class="numbers"><div v-for="[value,label] in caseMetrics[selected.id]" :key="label"><dt>{{label}}</dt><dd>{{value}}</dd></div></dl>
        <h3>项目实践</h3><ul><li v-for="point in selected.highlights" :key="point">{{point}}</li></ul>
        <div class="case-foot"><span>{{selected.tags.join(' · ')}}</span>
          <a v-if="selected.link" class="button primary" :href="selected.link.url" target="_blank" rel="noreferrer"><Icon :name="selected.id==='tutor'?'github':'link'"/>{{selected.link.label}}</a>
        </div>
      </div>
    </article>
  </dialog>
</template>
