<template>
  <div class="mt-4">
    <div class="flex items-center">
      <p class="text-sm text-gray-900 font-bold">
        Entrega agendada:
        <span v-if="product.allows_scheduled_delivery">
          {{ product.is_service ? 'Rango de fechas' : 'Fecha única' }}
          — {{ product.min_delivery_days || 1 }} día(s) mín.
        </span>
        <span v-else class="text-gray-500">No habilitada</span>
      </p>
      <button type="button" class="ml-2 text-gray-500 hover:text-gray-700" @click="toggleEdit">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4">
          <path d="m2.695 14.762-1.262 3.155a.5.5 0 0 0 .65.65l3.155-1.262a4 4 0 0 0 1.343-.886L17.5 5.501a2.121 2.121 0 0 0-3-3L3.58 13.419a4 4 0 0 0-.885 1.343Z" />
        </svg>
      </button>
    </div>

    <div v-if="editMode" class="mt-3 space-y-3">
      <label class="flex items-center space-x-2 cursor-pointer">
        <input
          type="checkbox"
          v-model="form.allows_scheduled_delivery"
          class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <span class="text-sm text-gray-700">Permitir que el cliente agende la fecha de entrega</span>
      </label>

      <div v-if="form.allows_scheduled_delivery" class="ml-6 space-y-3">
        <label class="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            v-model="form.is_service"
            class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span class="text-sm text-gray-700">Es un servicio (rango de fechas)</span>
        </label>

        <div>
          <label class="block text-xs text-gray-600 mb-1">Días mínimos de anticipación</label>
          <input
            type="number"
            v-model.number="form.min_delivery_days"
            min="0"
            class="w-24 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <button
        @click="confirm"
        class="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Confirmar
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductDeliverySchedulingConfig',
  props: {
    product: { type: Object, required: true }
  },
  data() {
    return {
      editMode: false,
      form: {
        allows_scheduled_delivery: false,
        is_service: false,
        min_delivery_days: 1
      }
    };
  },
  methods: {
    toggleEdit() {
      if (!this.editMode) {
        this.form.allows_scheduled_delivery = !!this.product.allows_scheduled_delivery;
        this.form.is_service = !!this.product.is_service;
        this.form.min_delivery_days = this.product.min_delivery_days || 1;
      }
      this.editMode = !this.editMode;
    },
    async confirm() {
      try {
        await this.$axios.patch(`enid/productos/${this.product.id}/`, {
          allows_scheduled_delivery: this.form.allows_scheduled_delivery,
          is_service: this.form.is_service,
          min_delivery_days: this.form.min_delivery_days || 1
        });
        this.product.allows_scheduled_delivery = this.form.allows_scheduled_delivery;
        this.product.is_service = this.form.is_service;
        this.product.min_delivery_days = this.form.min_delivery_days || 1;
        this.editMode = false;
      } catch (e) {
        console.error('Error actualizando configuración de entrega:', e);
      }
    }
  }
};
</script>
