<script setup>
import { socials } from '@/data/socials'
</script>

<template>
  <div class="flex items-center gap-3">
    <a
      v-for="s in socials"
      :key="s.name"
      :href="s.href"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="s.name"
      :title="s.name"
      class="grid h-11 w-11 place-items-center rounded-full border border-fg/10 text-muted transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
    >
      <svg class="h-4 w-4" fill="currentColor" :viewBox="s.viewBox" aria-hidden="true"><path :d="s.path" /></svg>
    </a>
  </div>
</template>
