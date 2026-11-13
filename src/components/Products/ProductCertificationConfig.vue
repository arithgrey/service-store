<template>
  <div class="certification-config">
    <span :class="['badge', badgeClass]" data-test="cert-badge">{{ label }}</span>
    <button
      v-if="product.certification === 'candidate'"
      data-test="certify-btn"
      @click="certify"
    >
      Certificar
    </button>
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
      return `badge--${this.product.certification}`;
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
