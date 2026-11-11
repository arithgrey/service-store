<template>
  <div class="space-y-2">
    <div v-if="loading" class="text-xs text-gray-500">Cargando métodos de pago...</div>
    <label
      v-for="method in availablePaymentMethods"
      :key="method.slug"
      class="flex items-center space-x-2 cursor-pointer"
    >
      <input
        type="checkbox"
        :value="method.slug"
        :checked="modelValue.includes(method.slug)"
        @change="toggle(method.slug)"
        class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
      <span class="text-sm text-gray-700">{{ method.name }}</span>
    </label>
    <p v-if="!loading && modelValue.length === 0" class="text-xs text-red-500">
      Selecciona al menos un método de pago
    </p>
  </div>
</template>

<script>
export default {
  name: 'PaymentMethodCheckboxes',
  props: {
    modelValue: {
      type: Array,
      required: true
    }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      availablePaymentMethods: [],
      loading: false
    };
  },
  async mounted() {
    this.loading = true;
    try {
      const { data } = await this.$axios.get('enid/payment-methods/');
      this.availablePaymentMethods = data;
    } catch (e) {
      console.error('Error cargando métodos de pago:', e);
    } finally {
      this.loading = false;
    }
  },
  methods: {
    toggle(slug) {
      const updated = this.modelValue.includes(slug)
        ? this.modelValue.filter(s => s !== slug)
        : [...this.modelValue, slug];
      this.$emit('update:modelValue', updated);
    }
  }
};
</script>
