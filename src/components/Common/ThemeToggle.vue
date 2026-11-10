<template>
  <button
    @click="toggle"
    class="p-2 rounded-full transition-colors duration-200"
    :style="{ color: 'var(--color-text-muted)' }"
    :title="isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
    type="button"
  >
    <i v-if="isDark" class="fas fa-sun text-lg" :style="{ color: 'var(--color-accent)' }"></i>
    <i v-else class="fas fa-moon text-lg"></i>
  </button>
</template>

<script setup>
import { useTheme } from '@/composables/useTheme'

const { isDark, toggle } = useTheme()
</script>
