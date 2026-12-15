<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

/*
  Cursor dot reveal: a fixed, viewport-sized layer behind the whole page.
  No grid at rest. Dots appear only around the pointer: they glow in the accent color,
  push gently away, then fade out again. Touch devices / reduced motion: nothing is drawn.
  The loop only runs while dots are moving, so it costs nothing when idle.
*/
const canvas = ref(null)

const GAP = 24          // px between dots
const RADIUS = 200      // influence radius around the pointer
const PUSH = 14         // max displacement in px
const EASE = 0.14       // how quickly dots follow their target

let ctx, dpr, w, h, dots = [], raf = 0, mo
let px = -9999, py = -9999
let colors = { accent: '#22c55e' }
let interactive = false

function readColors() {
  const cs = getComputedStyle(document.documentElement)
  const hex = (v, fallback) => {
    const m = v.trim().match(/^#?([0-9a-f]{6})$/i)
    return m ? '#' + m[1] : fallback
  }
  colors = { accent: hex(cs.getPropertyValue('--accent'), colors.accent) }
}

function build() {
  const el = canvas.value
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = window.innerWidth; h = window.innerHeight
  el.width = w * dpr; el.height = h * dpr
  el.style.width = w + 'px'; el.style.height = h + 'px'
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  dots = []
  for (let y = GAP / 2; y < h; y += GAP) {
    for (let x = GAP / 2; x < w; x += GAP) dots.push({ x, y, ox: 0, oy: 0, glow: 0 })
  }
  draw()
}

function draw() {
  ctx.clearRect(0, 0, w, h)
  let moving = false
  for (const d of dots) {
    let tx = 0, ty = 0, tg = 0
    const dx = d.x - px, dy = d.y - py
    const dist = Math.hypot(dx, dy)
    if (dist < RADIUS) {
      const f = 1 - dist / RADIUS
      const k = f * f
      tx = (dx / (dist || 1)) * PUSH * k
      ty = (dy / (dist || 1)) * PUSH * k
      tg = Math.pow(f, 1.5) // glow reaches wider than the push
    }
    d.ox += (tx - d.ox) * EASE
    d.oy += (ty - d.oy) * EASE
    d.glow += (tg - d.glow) * EASE
    if (Math.abs(tx - d.ox) > 0.05 || Math.abs(ty - d.oy) > 0.05 || Math.abs(tg - d.glow) > 0.005) moving = true

    if (d.glow < 0.01) continue // invisible away from the cursor
    const r = 1 + d.glow * 2.2
    ctx.globalAlpha = Math.min(1, d.glow * 1.1)
    ctx.fillStyle = colors.accent
    ctx.beginPath()
    ctx.arc(d.x + d.ox, d.y + d.oy, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  return moving
}

function frame() {
  raf = draw() ? requestAnimationFrame(frame) : 0
}
const kick = () => { if (!raf) raf = requestAnimationFrame(frame) }

// The canvas is fixed to the viewport, so client coordinates map directly
function onMove(e) { px = e.clientX; py = e.clientY; kick() }
let resizeTimer
function onResize() { clearTimeout(resizeTimer); resizeTimer = setTimeout(build, 120) }
function onLeave() { px = py = -9999; kick() }

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  if (!ctx) return // canvas unsupported: no effect
  interactive = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!interactive) return // nothing to show without a mouse
  readColors()
  build()

  window.addEventListener('resize', onResize)
  // Redraw in the new colors when the theme switches
  mo = new MutationObserver(() => { readColors(); draw() })
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
})

onUnmounted(() => {
  if (!ctx || !interactive) return
  cancelAnimationFrame(raf)
  mo?.disconnect()
  clearTimeout(resizeTimer)
  window.removeEventListener('resize', onResize)
  if (interactive) {
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
  }
})
</script>

<template>
  <canvas ref="canvas" class="pointer-events-none fixed inset-0 -z-10" aria-hidden="true"></canvas>
</template>
