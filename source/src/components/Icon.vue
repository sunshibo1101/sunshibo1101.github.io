<script setup lang="ts">
defineProps<{name:string}>()
const paths: Record<string,string>={
  github:'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.85c-2.78.61-3.36-1.18-3.36-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.84.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5.01 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.35 4.7-4.58 4.94.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z',
  sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19',
  moon:'M21 13a9 9 0 1 1-10-10A8 8 0 0 0 21 13Z',
  folder:'M3 19V6q0-2 2-2h4l2 3h8q2 0 2 2v10q0 1-2 1H5q-2 0-2-1ZM3 10h18',
  doc:'M5 4q0-2 2-2h7l5 5v13q0 2-2 2H7q-2 0-2-2ZM13 3v5h5M9 12h6m-6 4h6',
  mail:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 6 9-6',
  copy:'M7 7V4a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3M4 7h11q2 0 2 2v11q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Z',
  check:'M4 12l5 5L20 6', play:'M6 3 21 12 6 21Z',pause:'M6 4h4v16H6zm8 0h4v16h-4z',
  location:'M19.5 10C19.5 15 12 22 12 22S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Zm-5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  menu:'M2 7h20M2 16h20',close:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',
  cap:'M1 9l11-5 11 5-11 5-11-5Zm5 3v5q6 5 12 0v-5m4-2v6',
  office:'M4 21V6h16v15M8 5V3h8v2M2 21h20M9 10h.5m5 0h.5M9 14h.5m5 0h.5M11 21v-3h2v3',
  link:'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m2 12-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 0',
  layers:'m2 8 10-5 10 5-10 5Z M2 12l10 5 10-5 M2 16l10 5 10-5',
  chart:'M3 3v18h18M8 16v-6m5 6V4m5 12V8',
  model:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10',
  chip:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6 0V2M9 19v3m6 0v-3M2 9h3m0 6H2m17-6h3m0 6h-3'
}
</script>
<template>
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" :fill="['github','play','pause'].includes(name)?'currentColor':'none'" :stroke="['github','play','pause'].includes(name)?'none':'currentColor'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path :d="paths[name]"/></svg>
</template>
