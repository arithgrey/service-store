import { shallowMount } from '@vue/test-utils';
import ProductListAdmin from '@/components/Product/ProductListAdmin.vue';
import ManualSaleForm from '@/components/Products/ManualSaleForm.vue';

// shallowMount aísla el template propio de ProductListAdmin (los hijos se
// renderizan como shims, NO se falsea su comportamiento ni la red). NO se
// invoca this.$axios: el click solo abre el panel, no envía la venta, así se
// cumple el HARD-GATE sin mocks. fetchAllProducts() del mounted() queda
// atrapado en su try/catch al no haber $axios, sin romper el montaje.
describe('ProductListAdmin — panel de venta manual', () => {
  const product = {
    id: 1,
    price: 1600,
    es_publico: true,
    name: 'PARA LOS QUE VAN INICIANDO',
    slug: 'para-los-que-van-iniciando',
    category: { slug: 'pesas-y-barras' },
  };

  function mountWithProduct() {
    // SidePanel y ManualSaleForm se renderizan de verdad (sin red) para poder
    // verificar que el slot del panel contiene el form; el resto de hijos
    // quedan como shims de shallowMount.
    const wrapper = shallowMount(ProductListAdmin, {
      global: { stubs: { SidePanel: false, ManualSaleForm: false } },
    });
    wrapper.setData({
      loading: false,
      products: [product],
      filteredProducts: [product],
    });
    return wrapper;
  }

  it('muestra un botón "Registrar Venta Manual" por producto', async () => {
    const wrapper = mountWithProduct();
    await wrapper.vm.$nextTick();
    const btn = wrapper.find('[data-test="open-manual-sale-1"]');
    expect(btn.exists()).toBe(true);
    expect(btn.text()).toContain('Registrar Venta Manual');
  });

  it('el panel de venta está cerrado hasta hacer click en el botón', async () => {
    const wrapper = mountWithProduct();
    await wrapper.vm.$nextTick();
    expect(wrapper.findComponent(ManualSaleForm).exists()).toBe(false);
  });

  it('al hacer click abre el panel dedicado con el ManualSaleForm del producto', async () => {
    const wrapper = mountWithProduct();
    await wrapper.vm.$nextTick();
    await wrapper.find('[data-test="open-manual-sale-1"]').trigger('click');
    const form = wrapper.findComponent(ManualSaleForm);
    expect(form.exists()).toBe(true);
    expect(form.props('product').id).toBe(1);
  });
});
