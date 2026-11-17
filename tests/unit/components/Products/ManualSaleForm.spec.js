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

describe('ManualSaleForm - búsqueda de cliente y dirección', () => {
  const product = { id: 1, name: 'Producto X', price: 100 };

  it('renderiza el input de búsqueda de cliente', () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    expect(wrapper.find('[data-test="ms-search"]').exists()).toBe(true);
  });

  it('renderiza los campos de email y nombre de cliente', () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    expect(wrapper.find('[data-test="ms-email"]').exists()).toBe(true);
    expect(wrapper.find('[data-test="ms-customer-name"]').exists()).toBe(true);
  });

  it('la sección de dirección está oculta por defecto', () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    expect(wrapper.find('[data-test="ms-address-section"]').exists()).toBe(false);
  });

  it('al activar el toggle de dirección aparece la sección de campos', async () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    await wrapper.find('[data-test="ms-address-toggle"]').setValue(true);
    expect(wrapper.find('[data-test="ms-address-section"]').exists()).toBe(true);
  });

  it('con selectedCustomer seteado los campos email y nombre muestran sus valores', async () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    wrapper.vm.selectedCustomer = { id: 42, email: 'ana@t.com', name: 'Ana García', last_address: null };
    wrapper.vm.email = 'ana@t.com';
    wrapper.vm.customerName = 'Ana García';
    await wrapper.vm.$nextTick();

    expect(wrapper.find('[data-test="ms-email"]').element.value).toBe('ana@t.com');
    expect(wrapper.find('[data-test="ms-customer-name"]').element.value).toBe('Ana García');
  });

  it('selectClient() rellena email, nombre y customer_id', async () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    const cliente = { id: 42, email: 'ana@t.com', name: 'Ana García', last_address: null };
    wrapper.vm.selectClient(cliente);
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.email).toBe('ana@t.com');
    expect(wrapper.vm.customerName).toBe('Ana García');
    expect(wrapper.vm.selectedCustomer).toEqual(cliente);
    expect(wrapper.vm.showDropdown).toBe(false);
  });

  it('selectClient() con last_address activa el toggle y rellena addressForm', async () => {
    const wrapper = mount(ManualSaleForm, { props: { product } });
    const cliente = {
      id: 42,
      email: 'ana@t.com',
      name: 'Ana García',
      last_address: {
        street: 'Av. Hidalgo', number: 10, interior_number: 1,
        colony: 'Centro', delegation_or_municipality: 'Cuauhtémoc',
        city: 'CDMX', state: 9, postal_code: '06600',
        phone_number: '5512345678', additional_details: '',
      },
    };
    wrapper.vm.selectClient(cliente);
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.showAddress).toBe(true);
    expect(wrapper.vm.addressForm.street).toBe('Av. Hidalgo');
    expect(wrapper.vm.addressForm.state).toBe(9);
  });
});
