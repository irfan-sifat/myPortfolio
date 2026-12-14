<script setup>
import SocialMedia from '@/components/socialMedia.vue'
import { profile, projects } from '@/data/portfolio'

const stats = [
  { value: `${projects.length}+`, label: 'Projects shipped' },
  { value: `${new Set(projects.map((p) => p.client)).size}+`, label: 'Clients served' },
]
</script>

<template>
  <section id="top" class="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40">
    <div class="bg-grid absolute inset-0 -z-10"></div>
    <div class="absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"></div>

    <div class="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <p v-reveal class="mb-6 inline-flex items-center gap-2 rounded-full border border-fg/10 bg-fg/5 px-4 py-1.5 text-sm text-body">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
          </span>
          {{ profile.role }} · {{ profile.company }}
        </p>

        <h1 v-reveal="100" class="font-display text-4xl font-bold leading-[1.1] text-fg sm:text-6xl">
          Hi, I'm {{ profile.short }}.<br />
          <span class="text-gradient">I lead teams that ship, with AI in the loop.</span>
        </h1>

        <p v-reveal="200" class="mt-6 max-w-xl text-lg text-muted">
          {{ profile.intro }}
        </p>

        <div v-reveal="300" class="mt-10 flex flex-wrap items-center gap-4">
          <a href="#work" class="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent shadow-lg shadow-accent/20 transition hover:shadow-accent/40 hover:brightness-110">
            View my work
          </a>
          <a :href="profile.cv" target="_blank" class="rounded-full border border-fg/15 px-6 py-3 font-semibold text-fg transition hover:border-fg/40">
            Download CV
          </a>
        </div>

        <div v-reveal="400" class="mt-12 flex flex-wrap items-center gap-8">
          <SocialMedia />
          <div class="flex gap-8">
            <div v-for="s in stats" :key="s.label">
              <p class="font-display text-2xl font-bold text-fg">{{ s.value }}</p>
              <p class="text-xs uppercase tracking-wider text-subtle">{{ s.label }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-reveal="200" class="relative mx-auto w-full max-w-sm">
        <div class="absolute inset-x-6 top-10 bottom-6 rounded-full bg-gradient-to-br from-accent/35 to-accent-2/35 blur-3xl"></div>
        <img
          :src="profile.photo"
          :alt="profile.name"
          class="relative w-full brightness-105 contrast-110 saturate-[1.1] drop-shadow-[0_0_24px_rgb(45_212_191/0.35)] [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
        />
        <div class="card absolute -bottom-6 -left-6 px-5 py-3 hover:translate-y-0">
          <p class="text-xs text-subtle">Building with</p>
          <p class="font-display font-semibold text-fg">Agentic AI · Next.js · NestJS · AWS</p>
        </div>
      </div>
    </div>
  </section>
</template>
