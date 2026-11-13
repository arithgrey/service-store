<template>
  <div v-if="deliveryDate" class="space-y-1">
    <div class="flex items-center gap-2">
      <span v-if="deliveryDateEnd" class="text-xs font-medium text-gray-500 uppercase tracking-wide w-10">Desde</span>
      <span class="text-sm font-semibold text-gray-900">{{ formattedStart }}</span>
    </div>
    <div v-if="deliveryDateEnd" class="flex items-center gap-2">
      <span class="text-xs font-medium text-gray-500 uppercase tracking-wide w-10">Hasta</span>
      <span class="text-sm font-semibold text-gray-900">{{ formattedEnd }}</span>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    deliveryDate: { type: String, default: null },
    deliveryDateEnd: { type: String, default: null },
  },
  computed: {
    formattedStart() {
      return this.format(this.deliveryDate);
    },
    formattedEnd() {
      return this.format(this.deliveryDateEnd);
    },
  },
  methods: {
    format(dateStr) {
      if (!dateStr) return '';
      return new Intl.DateTimeFormat('es-MX', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
      }).format(new Date(dateStr));
    },
  },
};
</script>
