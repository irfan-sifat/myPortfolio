<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import { strengths, process } from '@/data/portfolio'

// Heroicons-style outline paths
const icons = {
  cloud: 'M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.33-7.26 3 3 0 00-3.84-3.84A5.25 5.25 0 005.6 10.5 4.5 4.5 0 002.25 15z',
  spark: 'M9.8 15.9L9 18.75l-.8-2.85a4.5 4.5 0 00-3.1-3.1L2.25 12l2.85-.8a4.5 4.5 0 003.1-3.1L9 5.25l.8 2.85a4.5 4.5 0 003.1 3.1l2.85.8-2.85.8a4.5 4.5 0 00-3.1 3.1zM18.26 8.72L18 9.75l-.26-1.03a3.38 3.38 0 00-2.46-2.46L14.25 6l1.03-.26a3.38 3.38 0 002.46-2.46L18 2.25l.26 1.03a3.38 3.38 0 002.46 2.46l1.03.26-1.03.26a3.38 3.38 0 00-2.46 2.46z',
  users: 'M15 19.13a9.38 9.38 0 002.63.37 9.34 9.34 0 004.12-.95 4.13 4.13 0 00-7.53-2.49M15 19.13v-.01c0-1.11-.29-2.16-.78-3.07M15 19.13v.11A12.32 12.32 0 018.62 21c-2.33 0-4.51-.64-6.37-1.77v-.1a6.38 6.38 0 0111.96-3.08M12 6.38a3.38 3.38 0 11-6.75 0 3.38 3.38 0 016.75 0zm8.25 2.25a2.63 2.63 0 11-5.25 0 2.63 2.63 0 015.25 0z',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.5-2.5 3.75-5.5 3.75-9S14.5 5.5 12 3m0 18c-2.5-2.5-3.75-5.5-3.75-9S9.5 5.5 12 3M3.5 9h17M3.5 15h17',
  stack: 'M6.4 9.6L12 12.4l5.6-2.8M12 3l9 4.5-9 4.5-9-4.5L12 3zm-9 9l9 4.5 9-4.5M3 16.5L12 21l9-4.5',
  wp: 'M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5',
  flow: 'M4 5h6v4H4zM14 15h6v4h-6zM7 9v4a2 2 0 002 2h5',
  pen: 'M16.86 4.49l2.65 2.65M18 2.25a1.875 1.875 0 012.65 2.65L7.5 18.04l-3.75 1.21 1.21-3.75L18 2.25z',
  image: 'M3 16.5l5.25-5.25a1.5 1.5 0 012.12 0L15.75 16.5m-1.5-1.5l1.38-1.38a1.5 1.5 0 012.12 0L21 16.5M4.5 20.25h15A1.5 1.5 0 0021 18.75V5.25a1.5 1.5 0 00-1.5-1.5h-15A1.5 1.5 0 003 5.25v13.5a1.5 1.5 0 001.5 1.5zM14.25 8.25h.008v.008h-.008V8.25z',
}
</script>

<template>
  <section id="strengths" class="py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading index="02" eyebrow="Strengths" title="What I bring to a team" subtitle="Hands-on engineering, technical leadership and reliable delivery, with AI-assisted workflows built in." />

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(s, i) in strengths"
          :key="s.name"
          v-reveal="i * 60"
          v-spotlight
          class="tile tile-hover group flex flex-col p-7"
          :class="[i === 0 && 'sm:col-span-2 lg:row-span-2 lg:p-10', i === strengths.length - 1 && 'sm:col-span-2 lg:col-span-1']"
        >
          <div
            class="mb-6 grid place-items-center rounded-2xl bg-accent/10 text-accent transition duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-on-accent"
            :class="i === 0 ? 'h-16 w-16' : 'h-12 w-12'"
          >
            <svg :class="i === 0 ? 'h-8 w-8' : 'h-6 w-6'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[s.icon]" /></svg>
          </div>
          <h3 class="font-display font-semibold tracking-tight text-fg" :class="i === 0 ? 'text-2xl sm:text-3xl' : 'text-lg'">{{ s.name }}</h3>
          <p class="mt-2 leading-relaxed text-muted" :class="i === 0 ? 'max-w-md text-base sm:text-lg' : 'text-sm'">{{ s.desc }}</p>

          <!-- Featured tile: how I work -->
          <ol v-if="i === 0" v-reveal.stagger class="mt-auto grid grid-cols-2 gap-3 pt-10 sm:grid-cols-4">
            <li v-for="(step, n) in process" :key="step" class="rounded-2xl border border-fg/10 bg-bg/40 p-4">
              <span class="font-mono text-xs text-accent">0{{ n + 1 }}</span>
              <p class="mt-1 text-sm font-semibold text-fg">{{ step }}</p>
            </li>
          </ol>
        </article>
      </div>
    </div>
  </section>
</template>
