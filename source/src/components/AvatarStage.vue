<script setup lang="ts">
import {ref,onUnmounted} from 'vue'
import Icon from './Icon.vue'
const base=import.meta.env.BASE_URL
const video=ref<HTMLVideoElement>()
const tilt=ref('')
const playing=ref(false)
const pinned=ref(false)
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
function move(e:PointerEvent){
  if(e.pointerType!=='mouse'||reduced.matches)return
  const b=(e.currentTarget as HTMLElement).getBoundingClientRect()
  tilt.value='rotateY('+((e.clientX-b.left)/b.width-.5)*10+'deg) rotateX('+(0.5-(e.clientY-b.top)/b.height)*8+'deg)'
}
function start(){video.value?.play().catch(()=>{playing.value=false})}
function stop(){video.value?.pause();playing.value=false}
function enter(e:PointerEvent){if(e.pointerType==='mouse'&&!reduced.matches&&!pinned.value)start()}
function leave(){tilt.value='';if(!pinned.value)stop()}
function toggle(){if(playing.value){pinned.value=false;stop()}else{pinned.value=true;start()}}
onUnmounted(stop)
</script>
<template>
  <button class="avatar" :class="{playing}" :style="{transform:tilt}" :aria-label="playing?'暂停人偶动画':'播放人偶动画'" @pointermove="move" @pointerenter="enter" @pointerleave="leave" @click="toggle">
    <video ref="video" :poster="base+'media/avatar-poster.jpg'" :src="base+'media/avatar-loop.mp4'" loop muted playsinline preload="none" @playing="playing=true" @pause="playing=false" aria-hidden="true"></video>
    <span><Icon :name="playing?'pause':'play'"/></span>
  </button>
</template>
