<script setup>
defineProps({ eyebrow: String, title: String, subtitle: String })
</script>

<template>
  <div v-reveal class="mb-14 max-w-2xl">
    <p class="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">{{ eyebrow }}</p>
    <h2 class="font-display text-3xl font-bold text-fg sm:text-4xl">{{ title }}</h2>
    <p v-if="subtitle" class="mt-4 text-muted">{{ subtitle }}</p>
  </div>
</template>
