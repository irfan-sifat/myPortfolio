<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

// Counts from 0 to the number in `value` (e.g. "11+") when it scrolls into view.
const props = defineProps({ value: { type: String, required: true }, duration: { type: Number, default: 1200 } })

const target = parseInt(props.value, 10) || 0
const suffix = props.value.replace(/^\d+/, '')
const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const canObserve = typeof IntersectionObserver !== 'undefined'
const shown = ref(reduced || !canObserve ? target : 0)
const el = ref(null)
let observer, raf

function run() {
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min((now - start) / props.duration, 1)
    shown.value = Math.round(target * (1 - Math.pow(1 - t, 3))) // ease-out cubic
    if (t < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  if (reduced || !canObserve) return
  observer = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { run(); observer.disconnect() }
  }, { threshold: 0.6 })
  observer.observe(el.value)
})
onUnmounted(() => { observer?.disconnect(); cancelAnimationFrame(raf) })
</script>

<template>
  <!-- Screen readers get the final value; the counting digits are visual only -->
  <span ref="el"><span aria-hidden="true">{{ shown }}{{ suffix }}</span><span class="sr-only">{{ value }}</span></span>
</template>
