<script setup lang="ts">
/**
 * AvatarStage —— Hero 区可交互角色
 * ------------------------------------------------------------
 * 交互设计（三层，都做得很轻，避免抢戏）：
 *   ① 视差跟随：鼠标在 hero 区域内移动 → 角色按鼠标偏移做反向微位移 + 轻微 3D 倾斜
 *   ② 悬停播放：鼠标进入角色区域 → 视频开始播放；离开 → 暂停并回到首帧
 *   ③ 点击脉冲：点击角色 → 触发一次扩散到整个 hero 区的光波（由父级注入的 class 驱动）
 *
 * 父组件通过 v-model:active 拿到脉冲状态，用于驱动整屏背景光效。
 *
 * 性能与可访问性：
 *   - 位移走 requestAnimationFrame + transform，不触发重排
 *   - prefers-reduced-motion 下关闭视差与自动播放，只保留静态海报
 *   - 触摸设备不启用视差，保留点击脉冲
 */
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps<{
  /** 是否处于"常亮"状态（如悬停），由父级用于背景联动 */
  highlighted?: boolean
}>()

const emit = defineEmits<{
  /** 脉冲状态变化，父级据此播放整屏光效 */
  (e: 'pulse', active: boolean): void
  /** 悬停状态变化，父级据此调整背景亮度 */
  (e: 'hover', active: boolean): void
}>()

const stage = ref<HTMLElement | null>(null)
const video = ref<HTMLVideoElement | null>(null)
const poster = ref<HTMLImageElement | null>(null)

const isHovering = ref(false)
const isPulsing = ref(false)

/** 鼠标相对舞台中心的归一化偏移，范围 -1 ~ 1 */
let targetX = 0
let targetY = 0
/** 当前插值后的偏移，用于平滑跟随 */
let currentX = 0
let currentY = 0
let rafId = 0
const mediaBase = import.meta.env.BASE_URL
let pulseTimer = 0

const reduceMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 缓动插值：让位移有一点阻尼，像有质量的东西 */
const EASE = 0.085
/** 最大位移（px）与最大倾斜（deg）。保持克制：小才显精致 */
const MAX_SHIFT = 16
const MAX_TILT = 3.5

function onPointerMove(event: PointerEvent) {
  if (reduceMotion || event.pointerType === 'touch') return
  const el = stage.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (rect.bottom < 0 || rect.top > window.innerHeight) return
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  const rangeX = Math.max(window.innerWidth * 0.55, 420)
  const rangeY = Math.max(window.innerHeight * 0.5, 380)
  targetX = Math.min(Math.max((event.clientX - cx) / rangeX, -1), 1)
  targetY = Math.min(Math.max((event.clientY - cy) / rangeY, -1), 1)
  if (!rafId) rafId = requestAnimationFrame(tick)
}

/** 指针离开窗口时归位 */
function onPointerLeave() {
  targetX = 0
  targetY = 0
  if (!reduceMotion && !rafId) rafId = requestAnimationFrame(tick)
}

function tick() {
  const el = stage.value
  if (el && !reduceMotion) {
    currentX += (targetX - currentX) * EASE
    currentY += (targetY - currentY) * EASE

    // 反向位移：鼠标往右，角色往左 —— 产生"被注视"的纵深错觉
    const tx = -currentX * MAX_SHIFT
    const ty = -currentY * MAX_SHIFT * 0.6
    const ry = currentX * MAX_TILT
    const rx = -currentY * MAX_TILT

    el.style.transform =
      `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) ` +
      `rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`

    // 海报层做更弱的反向位移，强化层次
    if (poster.value) {
      poster.value.style.transform =
        `translate3d(${(currentX * 6).toFixed(2)}px, ${(currentY * 4).toFixed(2)}px, 0) scale(1.06)`
    }
  }
  rafId = Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.002
    ? requestAnimationFrame(tick) : 0
}

function play() {
  isHovering.value = true
  emit('hover', true)
  const v = video.value
  if (!v || reduceMotion) return
  v.play().catch(() => {
    /* 自动播放被拦截时静默降级为静态图，不报错 */
  })
}

function pause() {
  isHovering.value = false
  emit('hover', false)
  const v = video.value
  if (!v) return
  v.pause()
  try {
    v.currentTime = 0
  } catch {
    /* 元数据未就绪时忽略 */
  }
}

/** 点击：播一次响应脉冲，并通知父级做整屏光效 */
function onActivate() {
  if (isPulsing.value) return
  isPulsing.value = true
  emit('pulse', true)
  window.clearTimeout(pulseTimer)
  pulseTimer = window.setTimeout(() => {
    isPulsing.value = false
    emit('pulse', false)
  }, 1400)
}

onMounted(() => {
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerleave', onPointerLeave, { passive: true })
  rafId = Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.002
    ? requestAnimationFrame(tick) : 0
})

onUnmounted(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerleave', onPointerLeave)
  cancelAnimationFrame(rafId)
  window.clearTimeout(pulseTimer)
})
</script>

<template>
  <div class="avatar-wrap" :class="{ 'is-lit': props.highlighted || isHovering, 'is-pulsing': isPulsing }">
    <div
      ref="stage"
      class="avatar-stage"
      :class="{ 'is-active': isHovering, 'is-pulsing': isPulsing }"
      @pointerenter="play"
      @pointerleave="pause"
      @click.stop="onActivate"
      role="img"
      aria-label="个人形象：工程视角下的开发者形象"
    >
      <!-- 底座光环 -->
      <span class="avatar-halo" aria-hidden="true"></span>
      <span class="avatar-ring" aria-hidden="true"></span>
      <span class="avatar-ring ring-2" aria-hidden="true"></span>

      <!-- 角色本体 -->
      <div class="avatar-frame">
        <video
          ref="video"
          class="avatar-video"
          :poster="mediaBase + 'media/avatar-poster.jpg'"
          muted
          loop
          playsinline
          preload="metadata"
        >
          <source :src="mediaBase + 'media/avatar-loop.mp4'" type="video/mp4" />
        </video>
        <!-- 静态图叠层：视频未播放时可见，播放时淡出 -->
        <img
          ref="poster"
          class="avatar-poster"
          :src="mediaBase + 'media/avatar-poster.jpg'"
          alt=""
          aria-hidden="true"
        />
      </div>

      <!-- 四角定位框 -->
      <span class="corner c-tl" aria-hidden="true"></span>
      <span class="corner c-tr" aria-hidden="true"></span>
      <span class="corner c-bl" aria-hidden="true"></span>
      <span class="corner c-br" aria-hidden="true"></span>

      <!-- 点击时从角色向外的扩散波 -->
      <span class="avatar-wave" aria-hidden="true"></span>
      <span class="avatar-wave wave-2" aria-hidden="true"></span>

      <!-- 底部标注 -->
      <span class="avatar-tag" aria-hidden="true">UNIT / SHIBO · READY</span>
    </div>
  </div>
</template>

<style scoped>
.avatar-wrap {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 1000px;
}

.avatar-stage {
  position: relative;
  /* 再次放大：min(400px) → min(520px)，让角色成为视觉重心 */
  width: min(550px, 112%);
  aspect-ratio: 700 / 880;
  transform-style: preserve-3d;
  will-change: transform;
  cursor: pointer;
  transition: filter 0.4s ease;
}

/* 光环 */
.avatar-halo {
  position: absolute;
  left: 50%;
  top: 52%;
  width: 132%;
  height: 132%;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    circle at 50% 46%,
    color-mix(in srgb, var(--aqua) 22%, transparent) 0%,
    transparent 62%
  );
  filter: blur(26px);
  opacity: 0.7;
  transition: opacity 0.55s ease;
  pointer-events: none;
}
.avatar-wrap.is-lit .avatar-halo {
  opacity: 1;
}

/* 双层靶环 */
.avatar-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 112%;
  height: 112%;
  transform: translate(-50%, -50%);
  border: 1px dashed color-mix(in srgb, var(--aqua) 24%, transparent);
  border-radius: 50%;
  opacity: 0.45;
  pointer-events: none;
  transition: opacity 0.5s ease, border-color 0.5s ease;
}
.ring-2 {
  width: 124%;
  height: 124%;
  border-style: solid;
  border-color: color-mix(in srgb, var(--aqua) 12%, transparent);
  opacity: 0.3;
}
.avatar-wrap.is-lit .avatar-ring {
  opacity: 0.7;
  border-color: color-mix(in srgb, var(--aqua) 40%, transparent);
}
.avatar-wrap.is-lit .ring-2 {
  opacity: 0.45;
}

/* 本体容器 */
.avatar-frame {
  position: absolute;
  inset: 2% 0;
  overflow: hidden;
  background: transparent;
  /* 羽化边缘消除视频矩形边界，让人物融入同色场景。 */
  mask-image: radial-gradient(ellipse 68% 70% at 50% 44%, #000 51%, rgba(0,0,0,.92) 62%, transparent 82%);
  -webkit-mask-image: radial-gradient(ellipse 68% 70% at 50% 44%, #000 51%, rgba(0,0,0,.92) 62%, transparent 82%);
  transition: filter 0.35s ease;
}
.avatar-stage.is-active .avatar-frame {
  filter: brightness(1.08) saturate(1.08) drop-shadow(0 18px 30px rgba(6, 18, 34, .42));
}
.avatar-video,
.avatar-poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 20%;
  display: block;
}

.avatar-poster {
  transition: opacity 0.45s ease;
  will-change: transform;
}
.avatar-stage.is-active .avatar-poster {
  opacity: 0;
}

/* 四角定位框 */
.corner {
  position: absolute;
  width: 17px;
  height: 17px;
  border: 0 solid color-mix(in srgb, var(--aqua) 72%, transparent);
  opacity: 0.65;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.c-tl { top: 3.5%; left: 4.5%; border-top-width: 1px; border-left-width: 1px; }
.c-tr { top: 3.5%; right: 4.5%; border-top-width: 1px; border-right-width: 1px; }
.c-bl { bottom: 5.5%; left: 4.5%; border-bottom-width: 1px; border-left-width: 1px; }
.c-br { bottom: 5.5%; right: 4.5%; border-bottom-width: 1px; border-right-width: 1px; }
.avatar-wrap.is-lit .corner { opacity: 1; }

/* 底部标注 */
.avatar-tag {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: -1.7rem;
  font: 500 0.64rem var(--font-mono);
  letter-spacing: 0.18em;
  color: var(--faint);
  white-space: nowrap;
  transition: color 0.3s ease;
}
.avatar-wrap.is-lit .avatar-tag { color: var(--aqua); }

/* ---------- 扩散波：从角色向外的同心圆 ---------- */
.avatar-wave {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 100%;
  height: 100%;
  transform: translate(-50%, -50%) scale(0.75);
  border-radius: 50%;
  border: 1.5px solid var(--aqua);
  opacity: 0;
  pointer-events: none;
}
.is-pulsing .avatar-wave {
  animation: wave-out 1.4s cubic-bezier(0.16, 0.84, 0.32, 1) forwards;
}
.is-pulsing .wave-2 {
  animation-delay: 0.18s;
}
@keyframes wave-out {
  0% { transform: translate(-50%, -50%) scale(0.75); opacity: 0.85; border-width: 2px; }
  100% { transform: translate(-50%, -50%) scale(2.6); opacity: 0; border-width: 0.5px; }
}

/* 点击时本体脉冲 */
.avatar-stage.is-pulsing .avatar-frame {
  animation: avatar-pulse 1.4s cubic-bezier(0.2, 0.8, 0.3, 1);
}
@keyframes avatar-pulse {
  0% { transform: scale(1); }
  18% { transform: scale(1.035); }
  100% { transform: scale(1); }
}
.avatar-stage.is-pulsing .avatar-ring {
  animation: ring-burst 1.4s cubic-bezier(0.2, 0.8, 0.3, 1);
}
@keyframes ring-burst {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  60% { transform: translate(-50%, -50%) scale(1.14); opacity: 0.14; }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 0.45; }
}

@media (hover: none) {
  .avatar-stage { cursor: default; }
}

@media (max-width: 1280px) {
  .avatar-stage { width: min(440px, 100%); }
}
@media (max-width: 1100px) {
  .avatar-stage { width: min(360px, 100%); }
}
@media (max-width: 960px) {
  .avatar-wrap { margin-top: 1.6rem; }
  .avatar-stage { width: min(330px, 76vw); }
}

@media (prefers-reduced-motion: reduce) {
  .avatar-stage { transition: none; }
  .avatar-video { display: none; }
  .avatar-stage.is-active .avatar-poster { opacity: 1; }
  .avatar-stage.is-pulsing .avatar-frame,
  .avatar-stage.is-pulsing .avatar-ring,
  .is-pulsing .avatar-wave { animation: none; }
}
</style>
