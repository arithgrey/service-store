<template>
  <form class="manual-sale-form" @submit.prevent="submit">
    <h4>Registrar venta manual</h4>
    <label>Cantidad
      <input v-model.number="quantity" type="number" min="1" data-test="ms-qty" />
    </label>
    <label>Precio
      <input v-model.number="price" type="number" min="0" step="0.01" data-test="ms-price" />
    </label>
    <label>Estado
      <select v-model="status" data-test="ms-status">
        <option value="delivered">Entregado</option>
        <option value="payment_confirmed">Pago Confirmado</option>
        <option value="cash_on_delivery">Pagado contra Entrega</option>
      </select>
    </label>
    <label>Fecha de venta (opcional)
      <input v-model="saleDate" type="datetime-local" data-test="ms-date" />
    </label>
    <button type="submit" data-test="ms-submit">Registrar</button>
  </form>
</template>

<script>
export default {
  name: 'ManualSaleForm',
  props: { product: { type: Object, required: true } },
  data() {
    return { quantity: 1, price: this.product.price, status: 'delivered', saleDate: '' };
  },
  methods: {
    async submit() {
      const payload = {
        items: [{ product: this.product.id, quantity: this.quantity, price: this.price }],
        status: this.status,
        sale_date: this.saleDate ? new Date(this.saleDate).toISOString() : null,
      };
      const { data } = await this.$axios.post('enid/productos/manual-sale/', payload);
      this.$emit('sale-registered', data);
    },
  },
};
</script>
