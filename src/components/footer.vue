<script setup>
import { profile } from '@/data/portfolio'
</script>

<template>
  <footer class="border-t border-fg/10">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-subtle sm:flex-row">
      <p>© {{ new Date().getFullYear() }} {{ profile.short }} · built with Vue &amp; AI in the loop</p>
      <a href="#top" class="inline-flex min-h-11 items-center transition duration-200 hover:text-fg">back to top ↑</a>
    </div>
  </footer>
</template>
