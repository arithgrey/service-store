<template>
  <div class="certification-config mt-5">
    <div class="flex items-center justify-between">
      <span class="text-sm font-medium text-gray-700">Certificación:</span>
      <div class="flex items-center gap-2">
        <span
          :class="['inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', badgeClass]"
          data-test="cert-badge"
        >
          <span :class="['mr-1.5 h-1.5 w-1.5 rounded-full', dotClass]" />
          {{ label }}
        </span>
        <button
          v-if="product.certification === 'candidate'"
          data-test="certify-btn"
          @click="certify"
          class="inline-flex items-center rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1"
        >
          Certificar
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCertificationConfig',
  props: {
    product: { type: Object, required: true },
  },
  computed: {
    label() {
      return {
        published: 'Publicado',
        candidate: 'Candidato',
        certified: 'Certificado',
      }[this.product.certification] || 'Publicado';
    },
    badgeClass() {
      return {
        published: 'bg-gray-100 text-gray-700',
        candidate: 'bg-amber-100 text-amber-800',
        certified: 'bg-emerald-100 text-emerald-800',
      }[this.product.certification] || 'bg-gray-100 text-gray-700';
    },
    dotClass() {
      return {
        published: 'bg-gray-400',
        candidate: 'bg-amber-500',
        certified: 'bg-emerald-500',
      }[this.product.certification] || 'bg-gray-400';
    },
  },
  methods: {
    async certify() {
      const { data } = await this.$axios.patch(
        `enid/productos/${this.product.id}/certification/`,
        { certification: 'certified' }
      );
      this.$emit('updated', data);
    },
  },
};
</script>
