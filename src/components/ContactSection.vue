<script setup>
import { ref } from 'vue'
import SocialMedia from '@/components/socialMedia.vue'
import { profile } from '@/data/portfolio'

// Copy email: works for visitors without a mail app set up
const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
  } catch {
    window.prompt('Copy my email:', profile.email)
    return
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

const linkedin = 'https://www.linkedin.com/in/irfan-sifat'
</script>

<template>
  <section id="contact" class="py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <div v-reveal class="tile isolate grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div class="absolute -bottom-40 -left-20 -z-10 h-80 w-[600px] rounded-full bg-accent/15 blur-[110px]"></div>
        <div>
          <p class="label mb-4"><span class="text-subtle">05 //</span> Contact</p>
          <h2 class="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-fg sm:text-5xl">
            Hiring a Tech Lead?<br /><span class="text-gradient">Let's talk.</span>
          </h2>
          <p class="mt-5 max-w-lg text-muted">
            <template v-if="profile.openTo">{{ profile.openTo }}. </template>The quickest way to reach me is email or LinkedIn.
          </p>
        </div>

        <div class="flex flex-col gap-3">
          <!-- Email + copy -->
          <div class="flex gap-2">
            <a :href="`mailto:${profile.email}`" class="btn-primary min-w-0 flex-1 justify-between">
              <span class="truncate">{{ profile.email }}</span>
              <svg class="nudge-up h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M8 7h9v9" /></svg>
            </a>
            <!-- Icon-only square on phones, icon + label from sm up -->
            <button class="btn-ghost w-11 shrink-0 !px-0 sm:w-[6.5rem]" :aria-label="copied ? 'Email copied' : 'Copy email address'" :title="copied ? 'Copied' : 'Copy email'" @click="copyEmail">
              <svg v-if="!copied" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 012-2h10" /></svg>
              <svg v-else class="h-4 w-4 text-accent" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              <span class="max-sm:sr-only" aria-live="polite">{{ copied ? 'Copied' : 'Copy' }}</span>
            </button>
          </div>
          <a :href="linkedin" target="_blank" rel="noopener" class="btn-ghost justify-between">
            <span>Connect on LinkedIn</span>
            <svg class="nudge-up h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M8 7h9v9" /></svg>
          </a>
          <a :href="profile.cv" target="_blank" rel="noopener" class="btn-ghost justify-between">
            <span>Download CV</span>
            <svg class="nudge-down h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" /></svg>
          </a>
          <SocialMedia class="mt-2 justify-center" />
        </div>
      </div>
    </div>
  </section>
</template>
