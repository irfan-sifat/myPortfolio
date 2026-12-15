<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import SocialMedia from '@/components/socialMedia.vue'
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
const drawer = ref(null)
const menuButton = ref(null)

// Sidebar: lock page scroll, move focus in, Esc closes, focus returns to the menu button
watch(open, async (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) { await nextTick(); drawer.value?.querySelector('a, button')?.focus() }
  else menuButton.value?.focus({ preventScroll: true })
})
const onKey = (e) => { if (e.key === 'Escape' && open.value) open.value = false }
// Close if the window grows to desktop width while open
const desktop = window.matchMedia('(min-width: 768px)')
const onDesktop = (e) => { if (e.matches) open.value = false }
onMounted(() => { window.addEventListener('keydown', onKey); desktop.addEventListener('change', onDesktop) })
onUnmounted(() => {
  window.removeEventListener('keydown', onKey); desktop.removeEventListener('change', onDesktop)
  document.documentElement.style.overflow = ''
})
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
          ref="menuButton"
          class="grid h-11 w-11 place-items-center rounded-full text-fg transition duration-200 hover:bg-fg/10 md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          aria-label="Open menu"
          @click="open = true"
        >
          <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M4 7h16M4 12h16M10 17h10" /></svg>
        </button>
      </div>
    </nav>

  </header>

  <!-- Mobile sidebar -->
  <Teleport to="body">
    <Transition enter-from-class="opacity-0" enter-active-class="transition-opacity duration-300" leave-to-class="opacity-0" leave-active-class="transition-opacity duration-200">
      <div v-if="open" class="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm md:hidden" aria-hidden="true" @click="open = false"></div>
    </Transition>
    <Transition
      enter-from-class="translate-x-full" enter-active-class="transition-transform duration-300 ease-out-expo"
      leave-to-class="translate-x-full" leave-active-class="transition-transform duration-200 ease-in"
    >
      <aside
        v-if="open"
        id="mobile-menu"
        ref="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        class="fixed inset-y-0 right-0 z-[80] flex w-[min(20rem,85vw)] flex-col border-l border-fg/10 bg-bg shadow-2xl md:hidden"
      >
        <div class="flex items-center justify-between border-b border-fg/10 py-3 pr-3 pl-6">
          <span class="font-display text-lg font-extrabold tracking-tight text-fg">{{ profile.short.split(' ')[0] }}<span class="text-accent">.</span></span>
          <button class="grid h-11 w-11 place-items-center rounded-full text-fg transition duration-200 hover:bg-fg/10" aria-label="Close menu" @click="open = false">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <nav class="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
          <ul class="space-y-1">
            <li v-for="(l, i) in links" :key="l.id" class="drawer-item" :style="{ '--i': i }">
              <a
                :href="`#${l.id}`"
                class="flex min-h-12 items-center gap-3 rounded-2xl px-4 text-base font-medium transition duration-200"
                :class="active === l.id ? 'bg-accent/10 text-fg' : 'text-body hover:bg-fg/5'"
                :aria-current="active === l.id ? 'true' : undefined"
                @click="open = false"
              >
                <span class="font-mono text-xs" :class="active === l.id ? 'text-accent' : 'text-subtle'">0{{ i + 1 }}</span>
                {{ l.label }}
              </a>
            </li>
          </ul>
        </nav>

        <div class="space-y-4 border-t border-fg/10 p-6">
          <a :href="profile.cv" target="_blank" rel="noopener" class="btn-primary w-full">Download CV</a>
          <SocialMedia class="justify-center" />
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>
