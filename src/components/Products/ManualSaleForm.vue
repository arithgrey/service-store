<template>
  <form class="manual-sale-form space-y-4" @submit.prevent="submit">
    <div class="pb-3 border-b border-gray-200">
      <h4 class="text-base font-semibold text-gray-900">Registrar venta manual</h4>
      <p class="mt-1 text-sm text-gray-500">{{ product.name }}</p>
    </div>

    <div>
      <label for="ms-qty" class="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
      <input
        id="ms-qty"
        v-model.number="quantity"
        type="number"
        min="1"
        data-test="ms-qty"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </div>

    <div>
      <label for="ms-price" class="block text-sm font-medium text-gray-700 mb-1">Precio</label>
      <div class="relative">
        <span class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 text-sm">$</span>
        <input
          id="ms-price"
          v-model.number="price"
          type="number"
          min="0"
          step="0.01"
          data-test="ms-price"
          class="block w-full rounded-md border border-gray-300 pl-7 pr-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>

    <div>
      <label for="ms-status" class="block text-sm font-medium text-gray-700 mb-1">Estado</label>
      <select
        id="ms-status"
        v-model="status"
        data-test="ms-status"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      >
        <option value="delivered">Entregado</option>
        <option value="payment_confirmed">Pago Confirmado</option>
        <option value="cash_on_delivery">Pagado contra Entrega</option>
      </select>
    </div>

    <div>
      <label for="ms-date" class="block text-sm font-medium text-gray-700 mb-1">
        Fecha de venta <span class="text-gray-400 font-normal">(opcional)</span>
      </label>
      <input
        id="ms-date"
        v-model="saleDate"
        type="datetime-local"
        data-test="ms-date"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </div>

    <button
      type="submit"
      data-test="ms-submit"
      :disabled="submitting"
      class="w-full inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {{ submitting ? 'Registrando…' : 'Registrar venta' }}
    </button>
  </form>
</template>

<script>
export default {
  name: 'ManualSaleForm',
  props: { product: { type: Object, required: true } },
  data() {
    return { quantity: 1, price: this.product.price, status: 'delivered', saleDate: '', submitting: false };
  },
  methods: {
    async submit() {
      // Guard de re-entrada: evita órdenes duplicadas por doble click o por el
      // replay del interceptor tras 401→refresh de token.
      if (this.submitting) return;
      this.submitting = true;
      try {
        const payload = {
          items: [{ product: this.product.id, quantity: this.quantity, price: this.price }],
          status: this.status,
          sale_date: this.saleDate ? new Date(this.saleDate).toISOString() : null,
        };
        const { data } = await this.$axios.post('enid/productos/manual-sale/', payload);
        this.$emit('sale-registered', data);
      } finally {
        this.submitting = false;
      }
    },
  },
};
</script>
