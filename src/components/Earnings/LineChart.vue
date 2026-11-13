<template>
  <div>
    <div class="flex items-center justify-between mb-3">
      <h4 class="text-sm font-semibold text-gray-600">Comparación año a año</h4>
      <label class="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
        <input type="checkbox" v-model="showFuture" class="rounded" />
        Mostrar ingresos futuros
      </label>
    </div>
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const MONTH_LABELS = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']

const props = defineProps({
  comparisonData: { type: Array, required: true },
  year: { type: Number, required: true },
})

const showFuture = ref(false)

const currentData = computed(() =>
  props.comparisonData.map(d => {
    if (d.current === null && !showFuture.value) return null
    return d.current === null ? undefined : parseFloat(d.current)
  })
)

const previousData = computed(() =>
  props.comparisonData.map(d =>
    d.previous !== null ? parseFloat(d.previous) : null
  )
)

const chartData = computed(() => ({
  labels: MONTH_LABELS,
  datasets: [
    {
      label: `${props.year}`,
      data: currentData.value,
      borderColor: '#E91E8C',
      backgroundColor: 'rgba(233,30,140,0.1)',
      tension: 0.3,
      spanGaps: false,
    },
    {
      label: `${props.year - 1}`,
      data: previousData.value,
      borderColor: '#7C3AED',
      backgroundColor: 'rgba(124,58,237,0.1)',
      tension: 0.3,
      spanGaps: false,
    },
  ],
}))

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { position: 'top' },
    tooltip: {
      callbacks: {
        label: (ctx) => ctx.parsed.y !== null
          ? `$${ctx.parsed.y.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`
          : 'Sin datos',
      },
    },
  },
}
</script>
