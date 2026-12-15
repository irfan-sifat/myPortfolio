<script setup>
defineProps({ index: String, eyebrow: String, title: String, subtitle: String })
</script>

<template>
  <div v-reveal class="mb-10 max-w-2xl sm:mb-12">
    <p class="label mb-4"><span class="text-subtle">{{ index }} //</span> {{ eyebrow }}</p>
    <h2 class="font-display text-3xl font-bold tracking-tight text-fg sm:text-[2.75rem] sm:leading-[1.1]">{{ title }}</h2>
    <p v-if="subtitle" class="mt-4 text-base leading-relaxed text-muted sm:text-lg">{{ subtitle }}</p>
  </div>
</template>
