<script setup>
import SocialMedia from '@/components/socialMedia.vue'
import { profile } from '@/data/portfolio'
</script>

<template>
  <section id="contact" class="py-24">
    <div class="mx-auto max-w-6xl px-6">
      <div v-reveal class="relative isolate overflow-hidden rounded-3xl border border-fg/10 bg-gradient-to-br from-surface to-bg px-8 py-16 text-center sm:px-16">
        <div class="absolute -bottom-32 left-1/2 -z-10 h-72 w-[600px] -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]"></div>
        <p class="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">Contact</p>
        <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold text-fg sm:text-5xl">Have a project in mind? Let's build it.</h2>
        <p class="mx-auto mt-5 max-w-lg text-muted">Tell me about it. I usually reply within a day.</p>

        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <a :href="`mailto:${profile.email}`" class="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition hover:brightness-110">{{ profile.email }}</a>
          <a :href="`tel:${profile.phone}`" class="rounded-full border border-fg/15 px-6 py-3 font-semibold text-fg transition hover:border-fg/40">{{ profile.phone }}</a>
        </div>
        <div class="mt-10 flex justify-center"><SocialMedia /></div>
      </div>
    </div>
  </section>
</template>
