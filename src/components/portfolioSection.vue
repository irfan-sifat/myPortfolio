<script setup>
import { computed, ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { projects } from '@/data/portfolio'

const filters = ['All', ...new Set(projects.map((p) => p.type))]
const active = ref('All')
const shown = computed(() => (active.value === 'All' ? projects : projects.filter((p) => p.type === active.value)))
</script>

<template>
  <section id="work" class="py-24">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Selected work" title="Projects" subtitle="CRMs, internal tools and websites built for real businesses." />
        <div v-reveal class="mb-14 flex gap-1 rounded-full border border-fg/10 p-1">
          <button
            v-for="f in filters"
            :key="f"
            class="rounded-full px-4 py-1.5 text-sm transition"
            :class="active === f ? 'bg-fg text-bg' : 'text-muted hover:text-fg'"
            @click="active = f"
          >{{ f }}</button>
        </div>
      </div>

      <TransitionGroup tag="div" name="list" class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article v-for="p in shown" :key="p.name" class="card group flex flex-col p-7">
          <div class="mb-5">
            <span class="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">{{ p.type }}</span>
          </div>
          <h3 class="font-display text-xl font-semibold text-fg">{{ p.name }}</h3>
          <p class="mt-2 flex-1 text-sm text-muted">{{ p.desc }}</p>
          <div class="mt-6 border-t border-fg/10 pt-4 text-xs text-subtle">
            <p>Client: <span class="text-body">{{ p.client }}</span></p>
          </div>
        </article>
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.list-enter-active, .list-leave-active { transition: all .35s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: scale(.96); }
.list-leave-active { position: absolute; }
</style>
