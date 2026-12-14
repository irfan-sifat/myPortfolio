<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import { experience } from '@/data/portfolio'
</script>

<template>
  <section id="experience" class="py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading
        eyebrow="Career"
        title="Experience"
        subtitle="From writing the code to leading the people who write it, growing with one team across roles."
      />

      <ol class="relative ml-3 border-l border-fg/10">
        <li v-for="(job, i) in experience" :key="job.role" v-reveal="i * 100" class="relative mb-10 pl-10 last:mb-0">
          <span
            class="absolute top-1.5 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-bg"
            :class="i === 0 ? 'bg-accent shadow-[0_0_0_4px_rgb(45_212_191/0.2)]' : 'bg-subtle'"
          ></span>
          <div class="card p-7 hover:translate-y-0">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="font-display text-xl font-semibold text-fg">{{ job.role }}</h3>
              <span v-if="job.period" class="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">{{ job.period }}</span>
            </div>
            <p class="mt-1 text-sm text-muted">{{ job.company }} · {{ job.location }}</p>
            <p v-if="job.path" class="mt-3 inline-block rounded-lg border border-fg/10 px-3 py-1 text-xs text-body">{{ job.path }}</p>
            <ul class="mt-5 space-y-2 text-sm text-body">
              <li v-for="pt in job.points" :key="pt" class="flex gap-3">
                <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"></span>{{ pt }}
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
