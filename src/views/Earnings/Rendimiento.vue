<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <h3 class="text-lg font-semibold text-gray-800">Rendimiento</h3>
      <select
        v-model="selectedYear"
        class="border border-gray-200 rounded-lg px-3 py-1.5 text-sm"
      >
        <option v-for="y in availableYears" :key="y" :value="y">{{ y }}</option>
      </select>
    </div>

    <div v-if="loadingMonthly" class="h-64 flex items-center justify-center text-gray-400">
      Cargando gráfica...
    </div>
    <BarChart
      v-else
      :monthly-data="monthlyData"
      @month-click="selectedMonth = $event"
    />

    <MonthSummaryCard
      v-if="summary"
      :summary="summary"
      :year="selectedYear"
      :month="selectedMonth"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, getCurrentInstance } from 'vue'
import BarChart from '@/components/Earnings/BarChart.vue'
import MonthSummaryCard from '@/components/Earnings/MonthSummaryCard.vue'

const { proxy } = getCurrentInstance()

function authHeader() {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const currentYear = new Date().getFullYear()
const selectedYear = ref(currentYear)
const selectedMonth = ref(new Date().getMonth() + 1)
const monthlyData = ref([])
const summary = ref(null)
const loadingMonthly = ref(false)

const availableYears = computed(() => {
  const years = []
  for (let y = currentYear; y >= currentYear - 3; y--) years.push(y)
  return years
})

async function fetchMonthly() {
  loadingMonthly.value = true
  try {
    const { data } = await proxy.$axios.get('enid/revenue/monthly/', {
      params: { year: selectedYear.value },
      headers: authHeader(),
    })
    monthlyData.value = data
  } finally {
    loadingMonthly.value = false
  }
}

async function fetchSummary() {
  const { data } = await proxy.$axios.get('enid/revenue/summary/', {
    params: { year: selectedYear.value, month: selectedMonth.value },
    headers: authHeader(),
  })
  summary.value = data
}

watch(selectedYear, () => { fetchMonthly(); fetchSummary() })
watch(selectedMonth, fetchSummary)
onMounted(() => { fetchMonthly(); fetchSummary() })
</script>
