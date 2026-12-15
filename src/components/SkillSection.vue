<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import { skillGroups } from '@/data/portfolio'
</script>

<template>
  <section id="skills" class="py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading index="03" eyebrow="Toolbox" title="Skills & stack" />

      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="(g, i) in skillGroups" :key="g.title" v-reveal="i * 80" class="tile p-7 sm:p-8">
          <h3 class="label mb-5 text-subtle">{{ g.title }}</h3>
          <ul v-reveal.stagger class="flex flex-wrap gap-2">
            <li v-for="t in g.tags" :key="t" class="rounded-xl border border-fg/10 bg-fg/[0.03] px-3.5 py-2 text-sm font-medium text-body transition-colors duration-200 hover:border-accent/40 hover:text-fg">{{ t }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
