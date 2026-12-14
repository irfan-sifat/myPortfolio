<script setup>
import { profile } from '@/data/portfolio'
</script>

<template>
  <footer class="border-t border-fg/5">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-subtle sm:flex-row">
      <p>© {{ new Date().getFullYear() }} {{ profile.short }}. All rights reserved.</p>
      <a href="#top" class="transition hover:text-fg">Back to top ↑</a>
    </div>
  </footer>
</template>
