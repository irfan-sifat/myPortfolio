<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import { caseStudies, projects } from '@/data/portfolio'

const steps = [
  { key: 'problem', label: 'Problem' },
  { key: 'role', label: 'My role' },
  { key: 'outcome', label: 'Outcome' },
]
</script>

<template>
  <section id="work" class="py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading index="04" eyebrow="Selected work" title="Case studies" subtitle="A few systems I've built, and what they changed for the people using them." />

      <!-- Featured case studies -->
      <div class="grid gap-4 lg:grid-cols-3">
        <article v-for="(c, i) in caseStudies" :key="c.name" v-reveal="i * 80" v-spotlight class="tile tile-hover flex flex-col p-7 sm:p-8">
          <div class="flex flex-wrap gap-2">
            <span v-for="t in c.tags" :key="t" class="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent">{{ t }}</span>
          </div>
          <h3 class="mt-5 font-display text-2xl font-bold tracking-tight text-fg">{{ c.name }}</h3>
          <p class="mt-1 font-mono text-xs text-subtle">for {{ c.client }}</p>

          <dl v-reveal.stagger class="mt-6 space-y-4 border-t border-fg/10 pt-6">
            <div v-for="s in steps" :key="s.key">
              <dt class="label" :class="s.key === 'outcome' ? 'text-accent' : 'text-subtle'">{{ s.label }}</dt>
              <dd class="mt-1 text-sm leading-relaxed" :class="s.key === 'outcome' ? 'text-fg' : 'text-body'">{{ c[s.key] }}</dd>
            </div>
          </dl>
        </article>
      </div>

      <!-- Everything else, as a compact list -->
      <div v-reveal class="mt-16">
        <h3 class="label mb-4 text-subtle">More projects</h3>
        <ul v-reveal.stagger class="divide-y divide-fg/10 border-y border-fg/10">
          <li v-for="p in projects" :key="p.name" class="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4 transition-colors duration-200 hover:bg-fg/[0.03] sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_8.5rem]">
            <span class="font-medium text-fg">{{ p.name }}</span>
            <span class="order-3 col-span-2 text-sm text-muted sm:order-none sm:col-span-1">{{ p.desc }} <span class="text-subtle">· {{ p.client }}</span></span>
            <span class="text-right font-mono text-xs text-subtle">{{ p.type }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
