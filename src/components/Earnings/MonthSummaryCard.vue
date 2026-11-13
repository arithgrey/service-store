<template>
  <div class="rounded-2xl border border-gray-200 p-6 bg-white">
    <h4 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
      Resumen — {{ monthLabel }} {{ year }}
    </h4>
    <div class="grid grid-cols-3 gap-4">
      <div>
        <p class="text-xs text-gray-400">Cobros recibidos</p>
        <p class="text-lg font-bold text-gray-800">{{ fmt(summary.recibidos) }}</p>
      </div>
      <div>
        <p class="text-xs text-gray-400">Cobros pendientes</p>
        <p class="text-lg font-bold text-gray-800">{{ fmt(summary.pendientes) }}</p>
      </div>
      <div>
        <p class="text-xs text-gray-400">Total</p>
        <p class="text-lg font-bold text-pink-700">{{ fmt(summary.total) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const MONTH_NAMES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

const props = defineProps({
  summary: { type: Object, required: true },
  year: { type: Number, required: true },
  month: { type: Number, required: true },
})

const monthLabel = computed(() => MONTH_NAMES[props.month - 1])

function fmt(val) {
  return `$${parseFloat(val).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN`
}
</script>
