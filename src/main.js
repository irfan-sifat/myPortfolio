import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)

// v-reveal: fade elements in as they scroll into view
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible')
      observer.unobserve(e.target)
    }
  }),
  { threshold: 0.12 },
)
app.directive('reveal', {
  mounted(el, { value }) {
    el.classList.add('reveal')
    if (value) el.style.transitionDelay = `${value}ms`
    observer.observe(el)
  },
  unmounted: (el) => observer.unobserve(el),
})

app.mount('#app')
