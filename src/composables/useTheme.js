import { ref, watchEffect } from 'vue'

const STORAGE_KEY = 'theme'
const DEFAULT_THEME = 'dark'

function getStored() {
  return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_THEME
}

// Aplicar antes del primer render para evitar flash
const stored = getStored()
document.documentElement.classList.toggle('dark', stored === 'dark')

const isDark = ref(stored === 'dark')

watchEffect(() => {
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
})

export function useTheme() {
  return {
    isDark,
    toggle: () => { isDark.value = !isDark.value },
  }
}
