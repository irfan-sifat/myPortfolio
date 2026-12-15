<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { agentSession } from '@/data/portfolio'

// Plays the session once, then stops (no endless motion; WCAG 2.2.2). Replay on demand.
// Reduced motion: show the whole session immediately.
const shown = ref(0)
const done = ref(false)
let timer

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function step() {
  if (shown.value < agentSession.length) {
    shown.value++
    const line = agentSession[shown.value - 1]
    timer = setTimeout(step, line.type === 'cmd' ? 1000 : 600)
  } else {
    done.value = true
  }
}

function play() {
  clearTimeout(timer)
  done.value = false
  if (reduced()) { shown.value = agentSession.length; done.value = true; return }
  shown.value = 0
  timer = setTimeout(step, 400)
}

onMounted(play)
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <figure class="flex h-full flex-col font-mono text-[13px] leading-relaxed">
    <div class="flex items-center gap-2 border-b border-fg/10 py-2 pr-2 pl-5">
      <span class="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true"></span>
      <span class="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true"></span>
      <span class="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true"></span>
      <figcaption class="ml-3 min-w-0 flex-1 truncate text-xs text-subtle">How I work with AI agents<span class="max-sm:hidden"> · example</span></figcaption>
      <button
        v-if="done"
        class="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs text-muted transition duration-200 hover:bg-fg/10 hover:text-fg"
        @click="play"
      >
        <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v6h6M20 20v-6h-6M5.5 15a7 7 0 0011.7 2.5M18.5 9A7 7 0 006.8 6.5" /></svg>
        Replay
      </button>
    </div>

    <!-- Full session for screen readers; the animated copy is decorative -->
    <p class="sr-only">{{ agentSession.map((l) => l.text).join('. ') }}</p>
    <ol class="flex-1 space-y-1.5 px-5 py-4" aria-hidden="true">
      <li v-for="(line, i) in agentSession.slice(0, shown)" :key="i" class="flex gap-2">
        <span :class="{ 'text-accent-2': line.type === 'cmd', 'text-accent': line.type === 'ok', 'text-subtle': line.type === 'info' }">
          {{ line.type === 'cmd' ? '❯' : line.type === 'ok' ? '✓' : '·' }}
        </span>
        <span :class="{ 'text-fg': line.type === 'cmd', 'text-muted': line.type === 'ok', 'text-subtle': line.type === 'info' }">{{ line.text }}</span>
      </li>
      <li v-if="!done" class="flex gap-2"><span class="text-accent-2">❯</span><span class="caret inline-block h-4 w-2 translate-y-0.5 bg-accent"></span></li>
    </ol>
  </figure>
</template>
