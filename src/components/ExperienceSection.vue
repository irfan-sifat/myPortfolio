<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import { experience } from '@/data/portfolio'
</script>

<template>
  <!-- Plain rows (not tiles) to vary the page rhythm -->
  <section id="experience" class="border-y border-fg/10 bg-surface/40 py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading index="01" eyebrow="Career" title="Experience" subtitle="From writing the code to leading the people who write it." />

      <ol class="divide-y divide-fg/10 border-t border-fg/10">
        <li
          v-for="(job, i) in experience"
          :key="job.company"
          v-reveal="i * 100"
          class="grid gap-5 py-10 md:grid-cols-[240px_1fr] md:gap-12"
        >
          <div>
            <p class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider" :class="i === 0 ? 'text-accent' : 'text-subtle'">
              <span v-if="i === 0" class="h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>{{ job.period }}
            </p>
            <p class="mt-3 font-display text-lg font-semibold text-fg">{{ job.company }}</p>
            <p class="text-sm text-muted">{{ job.location }}</p>
          </div>

          <div>
            <h3 class="font-display text-2xl font-bold tracking-tight text-fg">{{ job.role }}</h3>
            <p v-if="job.path" class="mt-3 inline-flex rounded-lg border border-fg/10 bg-fg/5 px-3 py-1 font-mono text-xs text-body">{{ job.path }}</p>
            <ul v-reveal.stagger class="mt-5 space-y-2.5 text-[15px] leading-relaxed text-body">
              <li v-for="pt in job.points" :key="pt" class="flex gap-3">
                <svg class="mt-1 h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                <span>{{ pt }}</span>
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
