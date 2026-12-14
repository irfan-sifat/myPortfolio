<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { profile } from '@/data/portfolio'
import { useTheme } from '@/composables/theme'

const { isLight, toggle } = useTheme()

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#services', label: 'Services' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]
const open = ref(false)
const scrolled = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 20)
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="scrolled || open ? 'border-b border-fg/10 bg-bg/80 backdrop-blur-lg' : 'border-b border-transparent'"
  >
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <a href="#top" class="font-display text-lg font-bold text-fg">
        {{ profile.short.split(' ')[0] }}<span class="text-accent">.</span>
      </a>

      <div class="flex items-center gap-6 md:gap-8">
        <ul class="hidden items-center gap-8 text-sm md:flex">
          <li v-for="l in links" :key="l.href">
            <a :href="l.href" class="text-muted transition hover:text-fg">{{ l.label }}</a>
          </li>
          <li>
            <a :href="profile.cv" target="_blank" class="rounded-full border border-accent/50 px-4 py-2 font-medium text-accent transition hover:bg-accent hover:text-on-accent">Download CV</a>
          </li>
        </ul>

        <button
          class="grid h-9 w-9 place-items-center rounded-full border border-fg/10 text-muted transition hover:border-accent/60 hover:text-accent"
          :aria-label="isLight ? 'Switch to dark mode' : 'Switch to light mode'"
          :title="isLight ? 'Dark mode' : 'Light mode'"
          @click="toggle"
        >
          <!-- moon (shown in light mode) / sun (shown in dark mode) -->
          <svg v-if="isLight" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" /></svg>
          <svg v-else class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        </button>

        <button class="text-fg md:hidden" :aria-expanded="open" aria-label="Toggle menu" @click="open = !open">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path v-if="!open" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </nav>

    <ul v-if="open" class="space-y-1 px-6 pb-6 md:hidden">
      <li v-for="l in links" :key="l.href">
        <a :href="l.href" class="block py-2 text-body" @click="open = false">{{ l.label }}</a>
      </li>
      <li><a :href="profile.cv" target="_blank" class="block py-2 text-accent">Download CV ↗</a></li>
    </ul>
  </header>
</template>
