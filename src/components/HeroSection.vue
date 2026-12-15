<script setup>
import SocialMedia from '@/components/socialMedia.vue'
import AgentTerminal from '@/components/AgentTerminal.vue'
import CountUp from '@/components/CountUp.vue'
import { profile, projects, caseStudies, experience } from '@/data/portfolio'

const all = [...caseStudies, ...projects]
const firstYear = Math.min(...experience.map((e) => parseInt(e.period?.match(/\d{4}/)?.[0] ?? '9999')))
const stats = [
  { value: `${new Date().getFullYear() - firstYear}+`, label: 'Years building' },
  { value: `${all.length}+`, label: 'Projects shipped' },
  { value: `${new Set(all.map((p) => p.client)).size}+`, label: 'Clients' },
]
</script>

<template>
  <!-- No v-reveal here: above-the-fold content shows immediately -->
  <section id="top" class="relative isolate overflow-x-clip pt-24 pb-16 sm:pt-28">
    <div class="absolute -top-48 left-1/4 -z-10 h-[420px] w-[680px] rounded-full bg-accent/10 blur-[130px]"></div>

    <div class="mx-auto grid max-w-6xl gap-4 px-6 lg:grid-cols-6">
      <!-- Photo: first on mobile so the first screen isn't all text -->
      <div class="tile rise order-first h-72 bg-gradient-to-b from-accent/10 to-transparent sm:h-96 lg:order-none lg:col-span-2 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:h-auto" style="--i: 1">
        <img
          :src="profile.photo"
          :alt="`Portrait of ${profile.name}`"
          width="760" height="1020"
          fetchpriority="high"
          class="absolute inset-0 h-full w-full object-cover object-[50%_15%] sm:max-lg:object-contain sm:max-lg:object-bottom brightness-105 contrast-105 [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
        />
        <div class="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-fg/10 bg-bg/75 px-3 py-1.5 font-mono text-xs text-body backdrop-blur-md">
          <svg class="h-3.5 w-3.5 text-accent" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
          {{ profile.location }}
        </div>
      </div>

      <!-- Intro -->
      <div class="tile rise flex flex-col p-8 sm:p-10 lg:col-span-4 lg:row-start-1" style="--i: 0">
        <p v-if="profile.openTo" class="mb-7 inline-flex w-fit items-start gap-2 rounded-2xl border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs leading-relaxed font-medium text-accent sm:items-center sm:rounded-full">
          <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent sm:mt-0"></span>
          {{ profile.openTo }}
        </p>
        <p class="font-mono text-[13px] leading-relaxed text-muted sm:text-sm">Hi, I'm {{ profile.short }} · {{ profile.role }} @ {{ profile.company }}</p>
        <h1 class="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-[3.5rem]">
          {{ profile.headline }}
        </h1>
        <p class="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{{ profile.intro }}</p>

        <div class="mt-auto flex flex-wrap items-center gap-3 pt-9 max-sm:grid max-sm:grid-cols-1">
          <a :href="profile.cv" target="_blank" rel="noopener" class="btn-primary">
            <svg class="nudge-down h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" /></svg>
            Download CV
          </a>
          <a href="#contact" class="btn-ghost">Get in touch</a>
          <span class="mx-1 hidden h-6 w-px bg-fg/10 sm:block lg:hidden xl:block" aria-hidden="true"></span>
          <SocialMedia class="max-sm:mt-2 max-sm:justify-center" />
        </div>
      </div>

      <!-- Agent terminal -->
      <div class="tile rise min-h-[250px] bg-bg/80 lg:col-span-3" style="--i: 2">
        <AgentTerminal />
      </div>

      <!-- Stats -->
      <div class="tile rise p-7 lg:col-span-1" style="--i: 3">
        <dl class="grid h-full grid-cols-3 items-start content-center gap-3 lg:grid-cols-1 lg:gap-6">
          <div v-for="s in stats" :key="s.label" class="flex flex-col-reverse justify-end">
            <dt class="mt-1 text-xs leading-snug text-muted">{{ s.label }}</dt>
            <dd class="font-display text-2xl font-bold tabular-nums tracking-tight text-fg sm:text-3xl"><CountUp :value="s.value" /></dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
