<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { profile } from '@/data/portfolio'
import { useTheme } from '@/composables/theme'

const { isLight, toggle } = useTheme()

const links = [
  { id: 'experience', label: 'Experience' },
  { id: 'strengths', label: 'Strengths' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]
const open = ref(false)
const active = ref('')

// Highlight the section currently in view
let observer
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) active.value = e.target.id }),
    { rootMargin: '-45% 0px -50% 0px' },
  )
  links.forEach((l) => { const el = document.getElementById(l.id); if (el) observer.observe(el) })
})
// Reading progress (0–1), updated once per frame while scrolling
const progress = ref(0)
let ticking = false
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0
    ticking = false
  })
}
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onUnmounted(() => { observer?.disconnect(); window.removeEventListener('scroll', onScroll) })
</script>

<template>
  <!-- Reading progress bar -->
  <div class="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-accent to-accent-2" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>
  <header class="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
    <nav
      class="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-fg/10 bg-bg/70 py-1.5 pr-1.5 pl-5 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.35)] backdrop-blur-xl"
      aria-label="Main"
    >
      <a href="#top" class="font-display text-lg font-extrabold tracking-tight text-fg">
        {{ profile.short.split(' ')[0] }}<span class="text-accent">.</span>
      </a>

      <ul class="hidden items-center gap-1 text-sm md:flex">
        <li v-for="l in links" :key="l.id">
          <a
            :href="`#${l.id}`"
            class="inline-flex min-h-10 items-center rounded-full px-4 font-medium transition duration-200"
            :class="active === l.id ? 'bg-fg/10 text-fg' : 'text-muted hover:text-fg'"
            :aria-current="active === l.id ? 'true' : undefined"
          >{{ l.label }}</a>
        </li>
      </ul>

      <div class="flex items-center gap-1.5">
        <button
          class="grid h-11 w-11 place-items-center rounded-full text-muted transition duration-200 hover:bg-fg/10 hover:text-fg"
          :aria-label="isLight ? 'Switch to dark mode' : 'Switch to light mode'"
          :title="isLight ? 'Dark mode' : 'Light mode'"
          @click="toggle"
        >
          <svg v-if="isLight" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" /></svg>
          <svg v-else class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        </button>
        <a :href="profile.cv" target="_blank" rel="noopener" class="btn-primary hidden !px-5 sm:inline-flex">Download CV</a>
        <button
          class="grid h-11 w-11 place-items-center rounded-full text-fg transition duration-200 hover:bg-fg/10 md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          @click="open = !open"
        >
          <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="!open" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </nav>

    <Transition
      enter-from-class="opacity-0 -translate-y-2" enter-active-class="transition duration-200"
      leave-to-class="opacity-0 -translate-y-2" leave-active-class="transition duration-150"
    >
      <ul v-if="open" id="mobile-menu" class="mx-auto mt-2 max-w-6xl space-y-1 rounded-3xl border border-fg/10 bg-bg/90 p-3 backdrop-blur-xl md:hidden">
        <li v-for="l in links" :key="l.id">
          <a :href="`#${l.id}`" class="flex min-h-11 items-center rounded-2xl px-4 text-body hover:bg-fg/5" @click="open = false">{{ l.label }}</a>
        </li>
        <li><a :href="profile.cv" target="_blank" rel="noopener" class="flex min-h-11 items-center rounded-2xl px-4 font-medium text-accent hover:bg-fg/5">Download CV ↗</a></li>
      </ul>
    </Transition>
  </header>
</template>
