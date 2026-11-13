import { mount } from '@vue/test-utils';
import ProductCertificationConfig from '@/components/Products/ProductCertificationConfig.vue';

// Tests de render puro: NO invocan this.$axios (no se llama certify()),
// por eso no se inyecta ningún mock/stub de red (cumple el HARD-GATE sin mocks).
describe('ProductCertificationConfig', () => {
  it('muestra el badge con el estado de certificación', () => {
    const wrapper = mount(ProductCertificationConfig, {
      props: { product: { id: 1, certification: 'candidate' } },
    });
    expect(wrapper.text()).toContain('Candidato');
  });

  it('muestra el botón Certificar solo cuando es candidate', () => {
    const wrapper = mount(ProductCertificationConfig, {
      props: { product: { id: 1, certification: 'candidate' } },
    });
    expect(wrapper.find('[data-test="certify-btn"]').exists()).toBe(true);
  });

  it('oculta el botón Certificar cuando ya está certified', () => {
    const wrapper = mount(ProductCertificationConfig, {
      props: { product: { id: 1, certification: 'certified' } },
    });
    expect(wrapper.find('[data-test="certify-btn"]').exists()).toBe(false);
  });
});
