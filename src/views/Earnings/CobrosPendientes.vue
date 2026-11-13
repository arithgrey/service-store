<template>
  <div>
    <h3 class="text-lg font-semibold text-gray-800 mb-6">Cobros pendientes</h3>

    <div v-if="loading" class="text-gray-400 py-8 text-center">Cargando...</div>
    <div v-else-if="orders.length === 0" class="text-gray-400 py-8 text-center">
      No hay cobros pendientes
    </div>
    <table v-else class="w-full text-sm border-collapse">
      <thead>
        <tr class="border-b border-gray-200">
          <th class="text-left py-2 px-3 text-gray-500 font-medium">#</th>
          <th class="text-left py-2 px-3 text-gray-500 font-medium">Fecha</th>
          <th class="text-left py-2 px-3 text-gray-500 font-medium">Cliente ID</th>
          <th class="text-right py-2 px-3 text-gray-500 font-medium">Total</th>
          <th class="text-left py-2 px-3 text-gray-500 font-medium">Status</th>
          <th class="py-2 px-3"></th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="order in orders"
          :key="order.id"
          class="border-b border-gray-100 hover:bg-gray-50"
        >
          <td class="py-2 px-3 text-gray-700 font-mono">#{{ order.id }}</td>
          <td class="py-2 px-3 text-gray-600">{{ fmtDate(order.created_at) }}</td>
          <td class="py-2 px-3 text-gray-700">{{ order.user }}</td>
          <td class="py-2 px-3 text-right font-semibold text-gray-800">{{ fmtTotal(order.items) }}</td>
          <td class="py-2 px-3">
            <span class="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">
              {{ order.status }}
            </span>
          </td>
          <td class="py-2 px-3 text-right">
            <router-link
              :to="`/orden-compra/${order.id}`"
              class="text-pink-600 hover:text-pink-700 text-xs font-medium"
            >
              Ver →
            </router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue'

const { proxy } = getCurrentInstance()

const PENDING_STATUSES = ['pending', 'preparing', 'ready_for_shipping', 'in_transit', 'ready_for_pickup']

const orders = ref([])
const loading = ref(false)

async function fetchOrders() {
  loading.value = true
  try {
    const all = await Promise.all(
      PENDING_STATUSES.map(s =>
        proxy.$axios.get('enid/order-search/', { params: { status: s } }).then(r => r.data)
      )
    )
    orders.value = all.flat().sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
  } finally {
    loading.value = false
  }
}

function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })
}

function fmtTotal(items = []) {
  const total = items.reduce((s, i) => s + parseFloat(i.price) * i.quantity, 0)
  return `$${total.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`
}

onMounted(fetchOrders)
</script>
