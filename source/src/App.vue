<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { achievements, featuredLinks, footerText, profile, sections, skillGroups, socialLinks, timeline } from './config/portfolio'
import SectionHeading from './components/SectionHeading.vue'
import AvatarStage from './components/AvatarStage.vue'
import ProjectArchive from './components/ProjectArchive.vue'
import Timeline from './components/Timeline.vue'
import SkillsGrid from './components/SkillsGrid.vue'
import AchievementList from './components/AchievementList.vue'

const menuOpen = ref(false)
const darkMode = ref(true)
const activeSection = ref('')
/** 角色是否被点亮（悬停/脉冲），用于驱动 hero 背景 */
const avatarLit = ref(false)
/** 整屏光波：点击角色时扩散到整个 hero */
const heroWave = ref(false)
const hero = ref<HTMLElement | null>(null)
let waveTimer = 0
let revealObserver: IntersectionObserver | undefined
let navigationObserver: IntersectionObserver | undefined
const enabledSections = computed(() => sections.filter((section) => section.enabled))

function onAvatarHover(active: boolean) {
  avatarLit.value = active
}

function onAvatarPulse(active: boolean) {
  avatarLit.value = active
  if (!active) {
    heroWave.value = false
    return
  }
  // 重新触发动画：先复位再置位
  heroWave.value = false
  window.clearTimeout(waveTimer)
  requestAnimationFrame(() => {
    heroWave.value = true
  })
  waveTimer = window.setTimeout(() => {
    heroWave.value = false
  }, 1500)
}

/** 点击头部任意空白处，光效从鼠标落点扩散，而不是只局限在人物周围。 */
function onHeroPointerDown(event: PointerEvent) {
  const el = hero.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * 100
  const y = ((event.clientY - rect.top) / rect.height) * 100
  el.style.setProperty('--wave-x', `${Math.min(100, Math.max(0, x))}%`)
  el.style.setProperty('--wave-y', `${Math.min(100, Math.max(0, y))}%`)
  onAvatarPulse(true)
}

function toggleTheme() {
  darkMode.value = !darkMode.value
  document.documentElement.dataset.theme = darkMode.value ? 'dark' : 'light'
  localStorage.setItem('portfolio-theme', darkMode.value ? 'dark' : 'light')
}

function closeMenu() { menuOpen.value = false }

onMounted(async () => {
  const savedTheme = localStorage.getItem('portfolio-theme')
  darkMode.value = savedTheme !== 'light'
  document.documentElement.dataset.theme = darkMode.value ? 'dark' : 'light'
  await nextTick()

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('is-visible') })
  }, { threshold: 0.12 })
  document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver?.observe(element))

  navigationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) activeSection.value = entry.target.id })
  }, { rootMargin: '-35% 0px -55% 0px' })
  enabledSections.value.forEach((section) => {
    const element = document.getElementById(section.key)
    if (element) navigationObserver?.observe(element)
  })

})

onUnmounted(() => {
  revealObserver?.disconnect()
  navigationObserver?.disconnect()
  window.clearTimeout(waveTimer)
})
</script>

<template>
  <a class="skip-link" href="#main">跳到正文</a>


  <!-- ============================================================
       背景层：齿轮 + 公式浮纹 + 网格
       全部 aria-hidden 且 pointer-events:none，纯装饰。
       透明度极低（5%~8%），只作纸张纹理，不抢正文。
       ============================================================ -->
  <div class="bg-layer" aria-hidden="true">
    <div class="bg-grid"></div>

    <!-- 齿轮 A：右上，顺时针 -->
    <svg class="gear gear-a" viewBox="0 0 200 200" fill="none">
      <g stroke="currentColor" stroke-width="1.1">
        <circle cx="100" cy="100" r="74" />
        <circle cx="100" cy="100" r="58" stroke-dasharray="3 5" />
        <circle cx="100" cy="100" r="22" />
        <circle cx="100" cy="100" r="9" />
        <!-- 齿 -->
        <g stroke-width="1.4">
          <path d="M100 26v-14M100 174v14M26 100H12M174 100h14" />
          <path d="M152 48l10-10M48 152l-10 10M152 152l10 10M48 48L38 38" />
          <path d="M130 31l5-13M70 169l-5 13M169 70l13-5M31 130l-13 5" />
          <path d="M130 169l5 13M70 31l-5-13M169 130l13 5M31 70l-13-5" />
        </g>
        <!-- 辐条 -->
        <path d="M100 78V40M100 122v38M78 100H40M122 100h38" opacity=".6" />
      </g>
    </svg>

    <!-- 齿轮 B：左侧偏下，逆时针，内啮合样式 -->
    <svg class="gear gear-b" viewBox="0 0 200 200" fill="none">
      <g stroke="currentColor" stroke-width="1.1">
        <circle cx="100" cy="100" r="80" />
        <circle cx="100" cy="100" r="66" stroke-dasharray="2 6" />
        <circle cx="100" cy="100" r="30" />
        <path d="M100 70v-10M100 130v10M70 100H60M130 100h10" opacity=".7" />
        <g stroke-width="1.3">
          <path d="M100 20v-12M100 180v12M20 100H8M180 100h12" />
          <path d="M157 43l8-8M43 157l-8 8M157 157l8 8M43 43l-8-8" />
          <path d="M136 27l4-11M64 173l-4 11M173 64l11-4M27 136l-11 4" />
          <path d="M136 173l4 11M64 27l-4-11M173 136l11 4M27 64l-11-4" />
        </g>
        <!-- 齿廓细节 -->
        <path d="M100 34a66 66 0 019 1M100 166a66 66 0 01-9-1" opacity=".5" />
      </g>
    </svg>

    <!-- 齿轮 C：底部，小尺寸，顺时针慢转 -->
    <svg class="gear gear-c" viewBox="0 0 200 200" fill="none">
      <g stroke="currentColor" stroke-width="1.3">
        <circle cx="100" cy="100" r="70" />
        <circle cx="100" cy="100" r="26" />
        <g stroke-width="1.6">
          <path d="M100 30V14M100 170v16M30 100H14M170 100h16" />
          <path d="M149 51l11-11M51 149l-11 11M149 149l11 11M51 51L40 40" />
          <path d="M135 33l6-14M65 167l-6 14M167 65l14-6M33 135l-14 6" />
          <path d="M135 167l6 14M65 33l-6-14M167 135l14 6M33 65l-14-6" />
        </g>
      </g>
    </svg>

    <!-- 公式浮纹：模拟推导草稿，衬线体 -->
    <span class="formula-tex f1">min&nbsp;c<sup>T</sup>x &nbsp;s.t.&nbsp;Ax ≥ b,&nbsp;x ≥ 0</span>
    <span class="formula-tex f2">f(x) = Σ<sub>i=1</sub><sup>n</sup> w<sub>i</sub>x<sub>i</sub> + λ‖x‖²</span>
    <span class="formula-tex f3">L(x,λ) = f(x) + Σ λ<sub>i</sub>g<sub>i</sub>(x)</span>
    <span class="formula-tex f4">σ = √( Σ(x<sub>i</sub> − μ)² / N )</span>
    <span class="formula-tex f5">∂L/∂x<sub>j</sub> = 0 &nbsp;→&nbsp; ∇f = Σ λ<sub>i</sub>∇g<sub>i</sub></span>
    <span class="formula-tex f6">T(s) = C(sI − A)<sup>−1</sup>B + D</span>

    <div class="bg-scale"></div>
  </div>

  <!-- 运行状态走带：像设备的运行指示条，纯装饰、不可交互 -->
  <div class="ticker" aria-hidden="true">
    <div class="ticker-inner">
      <span><b>SYSTEM</b> ONLINE</span>
      <span>UNIT <b>{{ profile.nameEn }}</b></span>
      <span>MODE <b>IELM / INDUSTRIAL SYSTEMS</b></span>
      <span>BASE <i>{{ profile.location }}</i></span>
      <span>STATUS <b>OPEN TO OPPORTUNITIES</b></span>
      <span>DISCIPLINE <b>OR · MANUFACTURING · DATA</b></span>
      <span><b>SYSTEM</b> ONLINE</span>
      <span>UNIT <b>{{ profile.nameEn }}</b></span>
      <span>MODE <b>IELM / INDUSTRIAL SYSTEMS</b></span>
      <span>BASE <i>{{ profile.location }}</i></span>
      <span>STATUS <b>OPEN TO OPPORTUNITIES</b></span>
      <span>DISCIPLINE <b>OR · MANUFACTURING · DATA</b></span>
    </div>
  </div>

  <header class="site-header">
    <a href="#top" class="brand" aria-label="回到首页">
      <span class="brand-mark">S</span>
      <span>孙士博 · {{ profile.nameEn }}<small>INDUSTRIAL SYSTEMS</small></span>
    </a>
    <button class="menu-toggle" :aria-expanded="menuOpen" aria-label="切换导航菜单" @click="menuOpen = !menuOpen"><span></span><span></span></button>
    <nav class="site-nav" :class="{ open: menuOpen }" aria-label="页面导航">
      <a v-for="section in enabledSections" :key="section.key" :class="{ active: activeSection === section.key }" :href="`#${section.key}`" @click="closeMenu">{{ section.label }}</a>
      <button class="theme-toggle" :aria-label="darkMode ? '切换为浅色模式' : '切换为深色模式'" @click="toggleTheme">{{ darkMode ? '☼' : '◐' }}</button>
    </nav>
  </header>

  <main id="main">
    <section
      ref="hero"
      id="top"
      class="hero"
      :class="{ 'is-lit': avatarLit, 'is-wave': heroWave }"
      @pointerdown="onHeroPointerDown"
    >
      <!-- ① 背景：与角色视频同源的无缝底纹（素材从视频帧提取） -->
      <div class="hero-bg" aria-hidden="true">
        <div class="hero-bg-base"></div>
        <!-- 明确可见的工业场景元素：电路主干、齿轮与车辆线稿。 -->
        <svg class="hero-circuit-map" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="currentColor" stroke-width="2">
            <path d="M0 180H250l54 54h256l76-76h232l72 72h310" />
            <path d="M0 554h170l70-70h180l82 82h176l65-65h310l95 95h352" />
            <path d="M1140 0v138l-62 62v150l74 74v208" />
            <path d="M310 900V710l82-82V470" />
          </g>
          <g fill="currentColor"><circle cx="304" cy="234" r="7"/><circle cx="636" cy="158" r="7"/><circle cx="940" cy="230" r="7"/><circle cx="240" cy="484" r="7"/><circle cx="723" cy="501" r="7"/><circle cx="1148" cy="596" r="7"/></g>
        </svg>
        <svg class="hero-car-line" viewBox="0 0 520 220" aria-hidden="true">
          <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M45 144h26l34-57c8-14 19-23 38-26l147-21c21-3 39 6 54 24l39 48h38c20 0 35 14 35 32v19H45z" stroke-width="5"/>
            <path d="M142 61l28 55m89-69 16 66m65-47 27 50M79 129h332" stroke-width="3"/>
            <circle cx="130" cy="164" r="29" stroke-width="6"/><circle cx="370" cy="164" r="29" stroke-width="6"/>
            <path d="M28 181h84m234 0h147" stroke-width="3"/>
          </g>
        </svg>
        <span class="hero-gear hero-gear-a" aria-hidden="true"></span>
        <span class="hero-gear hero-gear-b" aria-hidden="true"></span>
        <div class="hero-bg-art"></div>
        <div class="hero-bg-tint"></div>
        <div class="hero-bg-fade"></div>
        <div class="hero-bg-edge"></div>
      </div>
      <!-- ② 工程制图装饰层 -->
      <div class="hero-grid" aria-hidden="true"></div>
      <!-- ③ 点击时扫过整个 hero 的光波 -->
      <span class="hero-wave" aria-hidden="true"></span>
      <span class="hero-wave hero-wave-2" aria-hidden="true"></span>
      <!-- 点击时沿头部电路路径跑动的电流。 -->
      <svg class="hero-current" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 180H250l54 54h256l76-76h232l72 72h310" />
        <path d="M0 554h170l70-70h180l82 82h176l65-65h310l95 95h352" />
        <path d="M1140 0v138l-62 62v150l74 74v208" />
        <path d="M310 900V710l82-82V470" />
      </svg>
      <span class="current-flash current-flash-a" aria-hidden="true"></span>
      <span class="current-flash current-flash-b" aria-hidden="true"></span>

      <div id="about" class="hero-content" data-reveal>
        <p class="eyebrow"><span class="degree-name">Industrial Engineering and Logistics Management</span></p>
        <h1>{{ profile.name }}</h1>
        <p class="hero-intro">{{ profile.intro }}</p>
        <div class="hero-actions">
          <a class="button primary" href="#projects">浏览项目作品</a>
          <a class="button secondary" :href="profile.resumeUrl">网页版简历</a>
        </div>
        <p class="availability"><i></i>{{ profile.availability }}</p>
      </div>

      <AvatarStage @hover="onAvatarHover" @pulse="onAvatarPulse" />

      <nav id="evidence" class="hero-picks" aria-label="代表项目" data-reveal>
        <h2>代表项目</h2>
        <a v-for="item in featuredLinks" :key="item.id" :href="'#work-' + item.id">
          <strong>{{ item.label }}</strong><small>{{ item.note }}</small>
        </a>
      </nav>
    </section>

    <template v-for="section in enabledSections" :key="section.key">
      <section v-if="section.key === 'projects'" id="projects" tabindex="-1" class="content-section projects-section">
        <SectionHeading eyebrow="PROJECT ARCHIVE" title="项目作品" />
        <ProjectArchive />
      </section>

      <section v-else-if="section.key === 'experience'" id="experience" class="content-section experience-section">
        <SectionHeading eyebrow="EXPERIENCE" title="教育与工作" />
        <Timeline :items="timeline" />
      </section>

      <section v-else-if="section.key === 'skills'" id="skills" class="content-section">
        <SectionHeading eyebrow="METHODS & TOOLS" title="方法与工具" />
        <SkillsGrid :groups="skillGroups" />
      </section>

      <section v-else-if="section.key === 'achievements'" id="achievements" class="content-section">
        <SectionHeading eyebrow="RECOGNITION" title="荣誉与资质" />
        <AchievementList :items="achievements" />
      </section>

      <section v-else-if="section.key === 'contact'" id="contact" class="content-section contact-section" data-reveal>
        <p class="eyebrow">CONTACT</p><h2>联系孙士博</h2>
        <p>欢迎联系我交流智能制造、工业数字化、运筹优化与数据驱动运营相关机会。</p>
        <a class="contact-email" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
        <div class="social-links"><a v-for="link in socialLinks" :key="link.label" :href="link.url" target="_blank" rel="noreferrer">{{ link.label }} <span>↗</span></a></div>
      </section>
    </template>
  </main>
  <footer>
    <span>{{ footerText }}</span>
    <span class="footer-meta">DRAWN BY {{ profile.nameEn }} · SHEET 01/01 · REV 1.0</span>
    <a href="#top">Back to top ↑</a>
  </footer>
</template>
