import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)

// Content stays visible unless the observer is available (see .js-reveal in main.css)
const canReveal = 'IntersectionObserver' in window
if (canReveal) document.documentElement.classList.add('js-reveal')

// v-reveal: fade elements in as they scroll into view
const observer = canReveal && new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible')
      observer.unobserve(e.target)
    }
  }),
  { threshold: 0.12 },
)
// v-reveal.stagger: children cascade in one after another (see .stagger in main.css)
app.directive('reveal', {
  mounted(el, { value, modifiers }) {
    el.classList.add('reveal')
    if (value) el.style.transitionDelay = `${value}ms`
    if (modifiers.stagger) {
      el.classList.add('stagger')
      ;[...el.children].forEach((c, i) => c.style.setProperty('--i', i))
    }
    if (observer) observer.observe(el)
    else el.classList.add('is-visible')
  },
  unmounted: (el) => observer && observer.unobserve(el),
})

// v-spotlight: soft glow that follows the cursor across a tile (mouse/trackpad only)
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
app.directive('spotlight', {
  mounted(el) {
    if (!finePointer) return
    el.classList.add('spotlight')
    el._spot = (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    el.addEventListener('pointermove', el._spot)
  },
  unmounted: (el) => el._spot && el.removeEventListener('pointermove', el._spot),
})

app.mount('#app')
