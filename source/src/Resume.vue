<script setup lang="ts">
import { achievements, profile, projects, timeline } from './config/portfolio'
const base = import.meta.env.BASE_URL
const ids = ['tutor','traffic','hybrid']
const cvProjects = ids.map(id => projects.find(p => p.id === id)!)
function printResume() { window.print() }
</script>
<template>
  <div class="resume">
    <header class="resume-nav"><a :href="base">返回作品集</a><button @click="printResume">打印简历</button></header>
    <main class="resume-sheet">
      <header class="resume-head"><div><p class="resume-kicker">求职简历 / Résumé</p><h1>孙士博 <em>Sun Shibo</em></h1>
        <p>香港大学 · 工业工程与物流管理硕士在读</p><p class="cv-availability"><span v-for="part in profile.availability.split(' · ')" :key="part">{{ part }}</span></p><a :href="'mailto:' + profile.email">{{ profile.email }}</a></div>
        <img :src="base + 'media/avatar-poster.jpg'" alt="个人卡通形象"></header>
      <section><h2>个人简介</h2><p>东南大学土木工程本科，曾任国企设计院结构设计师，有较强的抗压能力，拥有近四年工程设计与项目交付经验。善于围绕实际需求与设计约束拆解问题，开展方案比选、建模计算与结果验证，并通过跨专业协作推动方案落地。</p>
      <p>现就读于香港大学工业工程与物流管理硕士项目。对 AI 技术保持强烈好奇心，具备 AI 辅助应用开发与数据建模竞赛实践。希望将工程判断、量化验证与 AI 工具应用经验用于实际工作，提升分析与解决问题的效率。</p></section>
      <section><h2>教育经历</h2><article v-for="item in timeline.filter(t => t.category === '教育')" :key="item.title"><div class="cv-title"><h3>{{ item.title }}</h3><small>{{ item.period }}</small></div><b>{{ item.organization }}</b><p>{{ item.sortOrder === 201808 ? "土木工程学院 · 全日制 · 南京" : "工学院数据与系统工程系 · 全日制 · 香港" }}</p><p>{{ item.description[0] }}</p><p v-if="item.sortOrder === 201808">GPA 3.31/4.0，主修力学和结构设计方向。</p></article></section>
      <section><h2>工作经历</h2><div class="cv-title"><h3>成都市建筑设计研究院 · 结构设计师</h3><small>2022.07 — 2026.04</small></div><b>全职 · 成都</b><p>参与高层住宅、商业综合体及结构加固等多类型工程项目，负责方案设计、建模分析及施工图设计。围绕项目需求和设计约束开展方案比选、参数调整与计算验证，基于工程数据定位问题并优化方案。</p><p>参与“未来城 126 亩”从设计至竣工验收全过程，项目获 GHAD 环球人居大奖。参与实用新型专利《一种不同建筑主体间的连接组件》研发。</p></section>
      <section><h2>项目经历</h2><article v-for="p in cvProjects" :key="p.id"><div class="cv-title"><h3><a :href="base + '#work-' + p.id">{{ p.title }} · {{ p.subtitle }}</a></h3><small>{{ p.date }}</small></div><b>{{ p.role }}</b><p>{{ p.description }}</p><ul><li v-for="point in p.highlights" :key="point">{{ point }}</li></ul></article>
      <p class="cv-more"><a :href="base + '#projects'">查看完整项目作品集（含亚太数模与 A+ 课程游戏）</a></p></section>
      <section><h2>荣誉与专利</h2><div v-for="a in achievements.filter(i => i.type !== '专业资质')" :key="a.name" class="cv-award"><b>{{ a.type }} · {{ a.name }}</b><span>{{ a.description }}<template v-if="a.issuer === '共同发明人'"> · 共同发明人</template></span></div></section>
      <section><h2>技能、证书与语言</h2><p><b>技能</b>　Excel、Python、SQL、Maya（3D 扫描建模）、CAD（工程制图）、YJK / PKPM（结构建模与计算分析）、Origin（数据分析与绘图）、AI 工具应用。</p><p><b>证书</b>　注册结构工程师基础考试合格、助理工程师职称。</p><p><b>语言</b>　雅思 6.0、大学英语四级 543 分、六级 435 分。</p></section>
    </main>
  </div>
</template>
<style scoped>
.resume{max-width:900px;margin:auto;padding:1rem 1.2rem 3rem}.resume-nav{justify-content:space-between;color:var(--accent);padding:.35rem .2rem 1rem}.resume-nav button{padding:.35rem .75rem;border:1px solid var(--line);border-radius:5px}
.resume-sheet{background:var(--surface);padding:clamp(1.25rem,5vw,3.5rem);border:1px solid var(--line);border-top:5px solid #284c5b}.resume-head,.cv-title{display:flex;justify-content:space-between;align-items:baseline;gap:1rem}.resume-head{align-items:center}.resume-head img{width:88px;height:110px;object-fit:cover;border-radius:8px}.resume-kicker,.cv-title small{color:var(--muted);font-size:.85rem}.resume h1{font-size:2.75rem;line-height:1.25;margin:.25rem 0 .5rem}.resume h1 em{font:italic 1.6rem var(--serif);color:#41626d}.resume a{color:var(--accent)}.resume a:hover{text-decoration:underline}.resume-sheet section{padding-top:1.2rem}.resume h2{font-size:1.22rem;margin-bottom:.6rem;padding-bottom:.32rem;border-bottom:1px solid var(--line);color:#274e60}.resume h3{font-size:1.03rem}.resume article+article,.cv-award+.cv-award{margin-top:.85rem}.resume p+p{margin-top:.35rem}.resume ul{padding-left:1.2rem;margin:.25rem 0}.resume small{white-space:nowrap}.cv-award span{display:block}.cv-more{margin-top:1rem}.cv-availability{display:flex;gap:0 .7rem;flex-wrap:wrap}.cv-availability span{white-space:nowrap}.resume-head a{text-decoration:underline;text-underline-offset:.2rem}
@media(max-width:550px){.resume{padding:.65rem}.resume h1{font-size:2.15rem}.resume h1 em{display:block;font-size:1.35rem}.resume-head img{width:60px;height:76px}.cv-title{display:block}.resume-sheet{padding:1rem}}
@media print{@page{margin:13mm}.resume{max-width:none;padding:0;font-size:10pt;line-height:1.45}.resume-nav,.cv-more{display:none}.resume-sheet{padding:0;border:0}.resume-head img{display:none}.resume section{padding-top:.65rem}.resume h2,.cv-title{break-after:avoid}.resume article,.cv-award{break-inside:avoid}.resume a{color:inherit}.resume-sheet h2{margin-bottom:.25rem}}
</style>
