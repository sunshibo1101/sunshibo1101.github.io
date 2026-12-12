<script setup lang="ts">
import type { Project } from '../types/portfolio'
import Icon from './Icon.vue'
defineProps<{project:Project}>()
const base=import.meta.env.BASE_URL
const cards:Record<string,[string,string,string]>={
 orbital:['数字孪生','队长，团队获 A+','从港大月明泉出发，完成一次太空救援。'],
 traffic:['数据建模','团队第 178 名，约前 22%','结合车速与流量，预测未来半小时的持续拥堵。'],
 tutor:['AI 应用','独立开发 · 开源','从 AI 讲解跳回课件原页，核对引用和计算。'],
 penguin:['数据建模','团队参赛','海上噪声如何影响非洲企鹅叫声的传播距离？'],
 hybrid:['工程研究','发明专利 · 共同发明人','测量并补偿作动器的时滞和幅值误差。']
}
</script>
<template>
  <a :data-art="project.id" :href="'#work-'+project.id" class="project" aria-haspopup="dialog">
    <div class="cover">
      <img :src="base+'media/'+(project.id==='orbital'?'orbital-cover':project.id)+'.webp'" :alt="project.id==='orbital'?'月明泉游戏海报':project.title+' 主题示意图'" loading="lazy">
      <span class="film" v-if="project.id==='orbital'"><Icon name="play"/>实机演示</span>
    </div>
    <div class="card-title"><h3>{{project.title}}</h3><Icon name="plus"/></div>
    <p class="card-info">{{cards[project.id][0]}}<i></i>{{cards[project.id][1]}}</p>
    <p class="line">{{cards[project.id][2]}}</p>
  </a>
</template>
