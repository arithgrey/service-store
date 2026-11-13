<template>
  <div>
    <h4 class="text-sm font-semibold text-gray-600 mb-3">Ingresos por producto</h4>
    <ul class="space-y-3">
      <li
        v-for="item in products"
        :key="item.id"
        class="flex items-center gap-3"
      >
        <img
          :src="item.image || '/placeholder-product.png'"
          :alt="item.name"
          class="w-10 h-10 rounded-lg object-cover flex-shrink-0 bg-gray-100"
        />
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-800 truncate">{{ item.name }}</p>
          <div class="flex items-center gap-2 mt-1">
            <div class="flex-1 bg-gray-100 rounded-full h-1.5">
              <div
                class="bg-pink-500 h-1.5 rounded-full"
                :style="{ width: `${item.pct}%` }"
              />
            </div>
            <span class="text-xs text-gray-400 flex-shrink-0">{{ item.pct }}%</span>
          </div>
        </div>
        <p class="text-sm font-semibold text-gray-800 flex-shrink-0">
          ${{ parseFloat(item.amount).toLocaleString('es-MX', { minimumFractionDigits: 2 }) }}
        </p>
      </li>
      <li v-if="products.length === 0" class="text-sm text-gray-400 py-4 text-center">
        Sin productos este mes
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  products: { type: Array, required: true },
})
</script>
