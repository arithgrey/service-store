<template>
  <Bar :data="chartData" :options="chartOptions" />
</template>

<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const MONTH_LABELS = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']

const props = defineProps({
  monthlyData: { type: Array, required: true },
})
const emit = defineEmits(['month-click'])

const chartData = computed(() => ({
  labels: MONTH_LABELS,
  datasets: [
    {
      label: 'Recibidos',
      data: props.monthlyData.map(d => parseFloat(d.recibidos)),
      backgroundColor: '#E91E8C',
    },
    {
      label: 'Pendientes',
      data: props.monthlyData.map(d => parseFloat(d.pendientes)),
      backgroundColor: '#F9A8D4',
    },
  ],
}))

const chartOptions = {
  responsive: true,
  onClick: (_, elements) => {
    if (elements.length > 0) {
      emit('month-click', elements[0].index + 1)
    }
  },
  plugins: {
    legend: { position: 'top' },
    tooltip: {
      callbacks: {
        label: (ctx) => `$${ctx.parsed.y.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`,
      },
    },
  },
  scales: {
    y: {
      ticks: {
        callback: (val) => `$${val.toLocaleString('es-MX')}`,
      },
    },
  },
}
</script>
