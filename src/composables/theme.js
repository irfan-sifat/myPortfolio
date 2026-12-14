import { ref } from 'vue'

// The initial class is set by the inline script in index.html (avoids a flash of the wrong theme).
const isLight = ref(document.documentElement.classList.contains('light'))

export function useTheme() {
  const toggle = () => {
    isLight.value = !isLight.value
    document.documentElement.classList.toggle('light', isLight.value)
    localStorage.setItem('theme', isLight.value ? 'light' : 'dark')
  }
  return { isLight, toggle }
}
