<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import { skillGroups } from '@/data/portfolio'
</script>

<template>
  <section id="skills" class="border-y border-fg/5 bg-fg/[0.015] py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="Toolbox" title="Skills & stack" />

      <div class="grid gap-6 md:grid-cols-2">
        <div v-for="(g, i) in skillGroups" :key="g.title" v-reveal="i * 100" :class="['card p-7 hover:translate-y-0', g.wide && 'md:col-span-2']">
          <h3 class="mb-6 font-display text-sm font-semibold uppercase tracking-widest text-subtle">{{ g.title }}</h3>
          <template v-if="g.tags">
            <p class="mb-5 text-sm text-muted">{{ g.note }}</p>
            <ul class="flex flex-wrap gap-2">
              <li v-for="t in g.tags" :key="t" class="rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">{{ t }}</li>
            </ul>
          </template>
          <ul v-else :class="g.wide ? 'grid gap-x-10 gap-y-5 md:grid-cols-2' : 'space-y-5'">
            <li v-for="s in g.items" :key="s.name">
              <div class="mb-2 flex justify-between text-sm">
                <span class="font-medium text-fg">{{ s.name }}</span>
                <span class="text-subtle">{{ s.level }}%</span>
              </div>
              <div class="h-1.5 overflow-hidden rounded-full bg-fg/10">
                <div class="h-full rounded-full bg-gradient-to-r from-accent to-accent-2" :style="{ width: s.level + '%' }"></div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
