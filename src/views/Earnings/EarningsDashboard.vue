<template>
  <div class="flex h-full">
    <aside class="w-56 border-r border-gray-200 p-6 flex-shrink-0">
      <h2 class="text-xl font-semibold text-gray-800 mb-6">Ingresos</h2>
      <nav class="space-y-1">
        <router-link
          v-for="tab in tabs"
          :key="tab.to"
          :to="tab.to"
          class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors"
          active-class="bg-pink-50 text-pink-700 font-medium"
        >
          <span>{{ tab.label }}</span>
        </router-link>
      </nav>
    </aside>
    <main class="flex-1 overflow-y-auto p-8">
      <router-view />
    </main>
  </div>
</template>

<script setup>
const tabs = [
  { to: '/ingresos/rendimiento', label: 'Rendimiento' },
  { to: '/ingresos/pendientes', label: 'Cobros pendientes' },
  { to: '/ingresos/recibidos', label: 'Cobros recibidos' },
]
</script>
