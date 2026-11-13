import { mount } from '@vue/test-utils';
import ManualSaleForm from '@/components/Products/ManualSaleForm.vue';

// Prevención de doble submit: el botón debe deshabilitarse mientras la venta
// está en curso y submit() debe hacer early-return si ya hay una en vuelo, para
// no crear órdenes duplicadas. No se inyecta $axios: el early-return corta antes
// de tocar la red (cumple el HARD-GATE sin mocks/stubs).
describe('ManualSaleForm - prevención de doble submit', () => {
  const product = { id: 1, name: 'Producto X', price: 100 };

  it('deshabilita el botón de registrar mientras submitting=true', async () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    const btn = wrapper.find('[data-test="ms-submit"]');
    expect(btn.attributes('disabled')).toBeUndefined();

    wrapper.vm.submitting = true;
    await wrapper.vm.$nextTick();

    expect(btn.attributes('disabled')).toBeDefined();
  });

  it('submit() hace early-return si ya está en curso (no re-emite ni toca la red)', async () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    wrapper.vm.submitting = true;

    // Si el guard funciona, submit() retorna sin llamar a this.$axios (undefined).
    await expect(wrapper.vm.submit()).resolves.toBeUndefined();
    expect(wrapper.emitted('sale-registered')).toBeFalsy();
  });
});
