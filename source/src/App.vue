<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { achievements, footerText, profile, skillGroups, timeline } from './config/portfolio'
import AvatarStage from './components/AvatarStage.vue'
import ProjectArchive from './components/ProjectArchive.vue'
import Icon from './components/Icon.vue'
import Signature from './components/Signature.vue'

const base=import.meta.env.BASE_URL
const nav=[['top','首页'],['projects','项目作品'],['experience','个人经历'],['skills','技能与荣誉'],['contact','联系我']]
const places=[
  { id:'nanjing', city:'南京', role:'东南大学 · 土木工程学士', story:'本科期间，我连续三年参加结构竞赛，也走进实验室，和团队一起研究实时混合模拟中的误差补偿。' },
  { id:'chengdu', city:'成都', role:'成都市建筑设计研究院 · 结构设计师', story:'近四年里，我做过方案比选、建模验算和施工图设计。在未来城项目，我和建筑等专业的同事一起，从设计跟进到竣工验收。' },
  { id:'hku-campus', city:'香港', role:'香港大学 · 工业工程与物流管理硕士在读', story:'我在设计院做了近四年结构设计，现在研究怎样用大模型预测需求、辅助补货，也在开发开源学习工具 Course Tutor。' },
]
const chapter=ref(2)
const open=ref(false)
const active=ref('top')
const menu=ref<HTMLButtonElement>()
const dark=ref(document.documentElement.dataset.theme!=='light')
const copied=ref('')
let timer=0,scrollFrame=0
function theme(){
  dark.value=!dark.value
  const name=dark.value?'dark':'light'
  document.documentElement.dataset.theme=name
  try{localStorage.setItem('portfolio-theme',name)}catch{}
}
function scroll(){
  if(scrollFrame)return
  scrollFrame=requestAnimationFrame(()=>{
    scrollFrame=0
    const bottom=Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-3
    active.value=bottom?'contact':nav.filter(([id])=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<innerHeight*.34).pop()?.[0]??'top'
  })
}
async function copy(){
  try{await navigator.clipboard.writeText(profile.email);copied.value='邮箱已复制'}
  catch{
    const selection=window.getSelection(),target=document.querySelector('.email')
    if(selection&&target){selection.removeAllRanges();const range=document.createRange();range.selectNodeContents(target);selection.addRange(range)}
    copied.value='请复制选中的邮箱'
  }
  clearTimeout(timer);timer=window.setTimeout(()=>copied.value='',2300)
}
function escape(e:KeyboardEvent){if(open.value&&e.key==='Escape'){open.value=false;menu.value?.focus()}}
function outside(e:Event){if(!(e.target as Element).closest('.site-header'))open.value=false}
onMounted(()=>{
  window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll)
  window.addEventListener('keydown',escape);document.addEventListener('pointerdown',outside)
  if(location.hash&&!location.hash.startsWith('#work-'))document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
  scroll()
})
onUnmounted(()=>{
  window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll)
  window.removeEventListener('keydown',escape);document.removeEventListener('pointerdown',outside)
  clearTimeout(timer);cancelAnimationFrame(scrollFrame)
})
</script>
<template>
  <a class="skip" href="#main">跳到正文</a>
  <header class="site-header">
    <div class="wrap navline">
      <a class="brand" href="#top" @click="chapter=2;open=false"><img :src="base+'favicon.svg'" width="38" height="38" alt="">Sun Shibo</a>
      <nav id="navigation" :class="{open}" aria-label="主导航">
        <a v-for="[key,label] in nav" :key="key" :href="'#'+key" :aria-current="active===key?'location':undefined" @click="open=false">{{ label }}</a>
      </nav>
      <div class="tools">
        <a class="iconbtn git" :href="profile.github" target="_blank" rel="noreferrer" aria-label="GitHub 主页" title="GitHub 主页"><Icon name="github"/></a>
        <button class="iconbtn" @click="theme" :title="dark?'浅色模式':'深色模式'" :aria-label="dark?'切换到浅色模式':'切换到深色模式'"><Icon :name="dark?'sun':'moon'"/></button>
        <a class="cv" :href="profile.resumeUrl"><Icon name="doc"/>个人简历</a>
        <button ref="menu" class="toggle iconbtn" aria-controls="navigation" :aria-expanded="open" aria-label="切换导航菜单" @click="open=!open"><Icon :name="open?'close':'menu'"/></button>
      </div>
    </div>
  </header>
  <main id="main">
    <section id="top" class="hero" aria-labelledby="name">
      <div class="scenes" aria-hidden="true">
        <img v-for="(place,i) in places" :key="place.id" :src="base+'media/'+place.id+'.webp'" :fetchpriority="i===2?'high':'low'" :class="{current:i===chapter}" alt="">
        <div class="glints"><i v-for="i in 18" :key="i" :style="{left:(53+(i*41.648)%46)+'%',top:(5+(i*27.2)%34)+'%',animationDelay:(-i*.71)+'s'}"></i></div>
      </div>
      <img class="hku-mark" :class="{visible:places[chapter].id==='hku-campus'}" :aria-hidden="places[chapter].id!=='hku-campus'" :src="base+'media/hku-logo.svg'" alt="香港大學 The University of Hong Kong" width="560" height="108">
      <div class="wrap intro" id="about">
        <div class="bio">
          <p class="available"><i></i><span>2027 届硕士</span><span>正在寻找实习和全职机会</span></p>
          <h1 id="name">{{ profile.name }}<Signature/></h1>
          <div class="chapter" aria-live="polite" aria-atomic="true"><div :key="chapter">
            <h2>{{ places[chapter].role }}</h2>
            <p>{{ places[chapter].story }}</p>
          </div></div>
          <div class="actions">
            <a class="button primary" href="#projects"><Icon name="folder"/>浏览项目</a>
            <a class="button quiet" href="#contact"><Icon name="mail"/>联系我</a>
          </div>
        </div>
        <nav class="journey" aria-label="按城市切换人生经历">
          <button v-for="(place,i) in places" :key="place.id" :aria-label="'查看'+place.city+'经历，'+timeline[2-i].period" :aria-pressed="i===chapter" @click="chapter=i">
            <Icon v-if="chapter===i" name="location"/><i v-else></i>{{ place.city }}
          </button>
        </nav>
      </div>
    </section>
    <div id="evidence"></div>
    <section id="projects" class="wrap block" tabindex="-1"><ProjectArchive/></section>
    <section id="experience" class="block career">
      <div class="wrap career-grid">
        <div class="portrait"><AvatarStage/></div>
        <div class="career-body">
          <h2>个人经历</h2>
          <ol>
            <li v-for="(item,i) in timeline" :key="item.sortOrder">
              <span class="medal"><Icon :name="i===1?'office':'cap'"/></span>
              <div class="school"><h3>{{item.organization.split(' · ')[0]}}</h3><time>{{item.period}}</time></div>
              <p class="role">{{item.title}}{{i===0?'在读':''}}<span>{{places[2-i].city}}</span></p>
              <p class="summary">{{item.summary}}</p>
            </li>
          </ol>
          <details class="more"><summary>更多关于我<Icon name="plus"/></summary>
            <p v-for="para in profile.intro" :key="para">{{para}}</p>
          </details>
        </div>
      </div>
    </section>
    <div class="wrap block credentials">
      <section id="skills">
        <h2>方法与工具</h2>
        <article class="skill" v-for="(g,i) in skillGroups" :key="g.title">
          <Icon :name="['chart','model','layers','chip'][i]"/>
          <div><h3>{{g.title}}</h3><ul><li v-for="s in g.skills" :key="s">{{s}}</li></ul></div>
        </article>
      </section>
      <section id="achievements">
        <h2>荣誉与资质</h2>
        <template v-for="a in achievements" :key="a.name">
          <div v-if="!a.description" class="award"><div class="static-award"><span>{{a.type}}</span><strong>{{a.name}}</strong></div></div>
          <details v-else class="award">
          <summary><span>{{a.type}}</span><strong>{{a.name}}</strong><Icon v-if="a.description" name="plus"/></summary>
          <p v-if="a.description">{{ [a.issuer,a.date,a.description].filter(Boolean).join(' · ') }}</p>
          </details>
        </template>
      </section>
    </div>
    <section id="contact">
      <div class="wrap">
        <h2>联系我</h2>
        <p>我关注智能制造、工业数字化、运筹优化、物流与供应链管理。</p>
        <p>我希望结合近四年的工程经验和<span>数据建模能力</span>，帮助团队优化<span>生产排程</span>、<span>库存分配</span>和<span>运输调度</span>。</p>
        <p>欢迎来信聊聊<span>你们的项目，</span><span>或是合适的工作机会。</span></p>
        <div class="contactline"><a class="email" :href="'mailto:'+profile.email">{{profile.email}}</a>
          <button class="iconbtn" aria-label="复制邮箱" title="复制邮箱" @click="copy"><Icon :name="copied?'check':'copy'"/></button>
          <span class="copymsg" role="status">{{copied}}</span>
        </div>
        <div class="links"><a :href="profile.github" target="_blank" rel="noreferrer"><Icon name="github"/>GitHub</a><a :href="profile.resumeUrl"><Icon name="doc"/>网页版简历</a></div>
      </div>
    </section>
  </main>
  <footer><div class="wrap"><span>{{footerText}}</span><a href="#top" @click="chapter=2">回到顶部</a></div></footer>
</template>
