import { shallowMount } from '@vue/test-utils';
import ProductConfig from '@/components/Products/ProductConfig.vue';

// Regresión: onProductUpdated NO debe reasignar el prop readonly `product`
// (eso lanzaba TypeError: 'set' on proxy ... property 'product' y el badge
// de certificación no refrescaba en vivo). Debe mutar en sitio y emitir.
// shallowMount stubea los hijos (stubs de render, no mocks de lógica); el
// método bajo prueba no llama a $axios, por eso no se inyecta red.
describe('ProductConfig - onProductUpdated (regresión prop readonly)', () => {
  const baseProduct = () => ({
    id: 1,
    certification: 'candidate',
    name: 'Producto X',
    specific_name: 'Nombre específico',
    short_name: 'Corto',
    price: 1600,
    cost: 0,
    express_payment_link: 'https://pago',
    es_publico: true,
    primary: false,
    top_seller: true,
    category: { id: 1, name: 'Pesas y barras', slug: 'pesas-y-barras' },
    primary_components: [],
    min_stock: 1,
    max_stock: 100,
  });

  it('actualiza certification en sitio sin lanzar y emite certification-updated', () => {
    const wrapper = shallowMount(ProductConfig, {
      props: { product: baseProduct() },
    });

    expect(() =>
      wrapper.vm.onProductUpdated({ id: 1, certification: 'certified' })
    ).not.toThrow();

    expect(wrapper.vm.product.certification).toBe('certified');
    expect(wrapper.emitted('certification-updated')).toBeTruthy();
    expect(wrapper.emitted('certification-updated')[0][0]).toEqual({
      id: 1,
      certification: 'certified',
    });
  });
});
