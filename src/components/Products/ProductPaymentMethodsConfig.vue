<template>
  <div class="mt-4">
    <div class="flex items-center">
      <p class="text-sm text-gray-900 font-bold">
        Métodos de pago: {{ currentMethodNames }}
      </p>
      <button type="button" class="ml-2 text-gray-500 hover:text-gray-700" @click="toggleEdit">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4">
          <path d="m2.695 14.762-1.262 3.155a.5.5 0 0 0 .65.65l3.155-1.262a4 4 0 0 0 1.343-.886L17.5 5.501a2.121 2.121 0 0 0-3-3L3.58 13.419a4 4 0 0 0-.885 1.343Z" />
        </svg>
      </button>
    </div>

    <div v-if="editMode" class="mt-3">
      <PaymentMethodCheckboxes v-model="selected" />
      <button
        @click="confirm"
        :disabled="selected.length === 0"
        class="mt-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
      >
        Confirmar
      </button>
    </div>
  </div>
</template>

<script>
import PaymentMethodCheckboxes from '@/components/Products/PaymentMethodCheckboxes.vue';

export default {
  name: 'ProductPaymentMethodsConfig',
  components: { PaymentMethodCheckboxes },
  props: {
    product: { type: Object, required: true }
  },
  data() {
    return {
      editMode: false,
      selected: []
    };
  },
  computed: {
    currentMethodNames() {
      if (!this.product.payment_methods?.length) return 'Ninguno';
      const labels = {
        stripe: 'Revisar y Pagar',
        contra_entrega: 'Paga al recibir',
        express: 'Compra Express'
      };
      return this.product.payment_methods
        .map(slug => labels[slug] || slug)
        .join(', ');
    }
  },
  methods: {
    toggleEdit() {
      if (!this.editMode) {
        this.selected = [...(this.product.payment_methods || [])];
      }
      this.editMode = !this.editMode;
    },
    async confirm() {
      try {
        await this.$axios.patch(`enid/productos/${this.product.id}/`, {
          payment_methods: this.selected
        });
        this.product.payment_methods = [...this.selected];
        this.editMode = false;
        this.$emit('payment-methods-updated', this.product.payment_methods);
      } catch (e) {
        console.error('Error actualizando métodos de pago:', e);
      }
    }
  }
};
</script>
