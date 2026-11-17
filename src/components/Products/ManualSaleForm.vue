<template>
  <form class="manual-sale-form space-y-4" @submit.prevent="submit">
    <div class="pb-3 border-b border-gray-200">
      <h4 class="text-base font-semibold text-gray-900">Registrar venta manual</h4>
      <p class="mt-1 text-sm text-gray-500">{{ product.name }}</p>
    </div>

    <!-- Búsqueda de cliente -->
    <div class="relative">
      <label class="block text-sm font-medium text-gray-700 mb-1">Buscar cliente (email o nombre)</label>
      <input
        data-test="ms-search"
        v-model="searchQuery"
        @input="onSearchInput"
        type="text"
        placeholder="Escribe email o nombre..."
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
      <ul
        v-if="showDropdown"
        class="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-48 overflow-y-auto"
      >
        <li
          v-if="searchResults.length === 0"
          class="px-3 py-2 text-sm text-gray-500 italic"
        >
          Cliente nuevo — se creará al registrar
        </li>
        <li
          v-for="cliente in searchResults"
          :key="cliente.id"
          @click="selectClient(cliente)"
          class="px-3 py-2 text-sm text-gray-800 hover:bg-indigo-50 cursor-pointer"
        >
          {{ cliente.name }} — {{ cliente.email }}
        </li>
      </ul>
    </div>

    <!-- Email y nombre del cliente -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Email del cliente <span class="text-gray-400 font-normal">(opcional)</span></label>
      <input
        data-test="ms-email"
        v-model="email"
        type="email"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Nombre completo <span class="text-gray-400 font-normal">(opcional)</span></label>
      <input
        data-test="ms-customer-name"
        v-model="customerName"
        type="text"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </div>

    <!-- Toggle dirección -->
    <div class="flex items-center gap-2">
      <input
        id="ms-address-toggle"
        data-test="ms-address-toggle"
        v-model="showAddress"
        type="checkbox"
        class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
      />
      <label for="ms-address-toggle" class="text-sm font-medium text-gray-700">¿Agregar dirección de envío?</label>
    </div>

    <!-- Sub-form de dirección (colapsable) -->
    <div v-if="showAddress" data-test="ms-address-section" class="space-y-3 p-3 bg-gray-50 rounded-md border border-gray-200">
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Calle</label>
          <input data-test="ms-addr-street" v-model="addressForm.street" type="text" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Número</label>
          <input data-test="ms-addr-number" v-model.number="addressForm.number" type="number" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Número interior</label>
          <input data-test="ms-addr-interior" v-model.number="addressForm.interior_number" type="number" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Colonia</label>
          <input data-test="ms-addr-colony" v-model="addressForm.colony" type="text" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Municipio / Delegación</label>
          <input data-test="ms-addr-municipality" v-model="addressForm.delegation_or_municipality" type="text" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
          <input data-test="ms-addr-city" v-model="addressForm.city" type="text" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select data-test="ms-addr-state" v-model.number="addressForm.state" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm">
            <option value="" disabled>Selecciona un estado</option>
            <option v-for="s in states" :key="s.id" :value="s.id">{{ s.name }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">CP</label>
          <input data-test="ms-addr-postal" v-model="addressForm.postal_code" type="text" maxlength="10" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
          <input data-test="ms-addr-phone" v-model="addressForm.phone_number" type="tel" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
        <div class="col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Detalles adicionales <span class="text-gray-400 font-normal">(opcional)</span></label>
          <input v-model="addressForm.additional_details" type="text" class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm" />
        </div>
      </div>
    </div>

    <!-- Campos existentes -->
    <div>
      <label for="ms-qty" class="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
      <input
        id="ms-qty"
        v-model.number="quantity"
        type="number"
        min="1"
        data-test="ms-qty"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </div>

    <div>
      <label for="ms-price" class="block text-sm font-medium text-gray-700 mb-1">Precio</label>
      <div class="relative">
        <span class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 text-sm">$</span>
        <input
          id="ms-price"
          v-model.number="price"
          type="number"
          min="0"
          step="0.01"
          data-test="ms-price"
          class="block w-full rounded-md border border-gray-300 pl-7 pr-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>

    <div>
      <label for="ms-status" class="block text-sm font-medium text-gray-700 mb-1">Estado</label>
      <select
        id="ms-status"
        v-model="status"
        data-test="ms-status"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      >
        <option value="delivered">Entregado</option>
        <option value="payment_confirmed">Pago Confirmado</option>
        <option value="cash_on_delivery">Pagado contra Entrega</option>
      </select>
    </div>

    <div>
      <label for="ms-date" class="block text-sm font-medium text-gray-700 mb-1">
        Fecha de venta <span class="text-gray-400 font-normal">(opcional)</span>
      </label>
      <input
        id="ms-date"
        v-model="saleDate"
        type="datetime-local"
        data-test="ms-date"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </div>

    <button
      type="submit"
      data-test="ms-submit"
      :disabled="submitting"
      class="w-full inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {{ submitting ? 'Registrando…' : 'Registrar venta' }}
    </button>
  </form>
</template>

<script>
export default {
  name: 'ManualSaleForm',
  props: { product: { type: Object, required: true } },
  data() {
    return {
      quantity: 1,
      price: this.product.price,
      status: 'delivered',
      saleDate: '',
      submitting: false,
      // búsqueda
      searchQuery: '',
      searchResults: [],
      showDropdown: false,
      searchTimeout: null,
      // cliente
      selectedCustomer: null,
      email: '',
      customerName: '',
      // dirección
      showAddress: false,
      states: [],
      addressForm: {
        street: '',
        number: null,
        interior_number: null,
        colony: '',
        delegation_or_municipality: '',
        city: '',
        state: '',
        postal_code: '',
        phone_number: '',
        additional_details: '',
      },
    };
  },
  async mounted() {
    try {
      const { data } = await this.$axios.get('enid/estado/');
      this.states = data;
    } catch (e) {
      // estados no disponibles, el select queda vacío
    }
  },
  methods: {
    onSearchInput() {
      clearTimeout(this.searchTimeout);
      if (this.searchQuery.length < 2) {
        this.showDropdown = false;
        return;
      }
      this.searchTimeout = setTimeout(() => this.fetchClients(), 300);
    },
    async fetchClients() {
      try {
        const { data } = await this.$axios.get('enid/productos/clientes/', {
          params: { q: this.searchQuery },
        });
        this.searchResults = data.slice(0, 8);
        this.showDropdown = true;
      } catch (e) {
        this.showDropdown = false;
      }
    },
    selectClient(cliente) {
      this.selectedCustomer = cliente;
      this.email = cliente.email;
      this.customerName = cliente.name;
      this.showDropdown = false;
      if (cliente.last_address) {
        this.showAddress = true;
        this.addressForm = { ...cliente.last_address };
      }
    },
    async submit() {
      // Guard de re-entrada: evita órdenes duplicadas por doble click o replay del interceptor tras 401→refresh.
      if (this.submitting) return;
      this.submitting = true;
      try {
        const payload = {
          items: [{ product: this.product.id, quantity: this.quantity, price: this.price }],
          status: this.status,
          sale_date: this.saleDate ? new Date(this.saleDate).toISOString() : null,
          ...(this.selectedCustomer ? { customer_id: this.selectedCustomer.id } : {}),
          ...(this.email && !this.selectedCustomer ? { customer_email: this.email } : {}),
          ...(this.customerName && !this.selectedCustomer ? { customer_name: this.customerName } : {}),
          ...(this.showAddress ? { address: { ...this.addressForm } } : {}),
        };
        const { data } = await this.$axios.post('enid/productos/manual-sale/', payload);
        this.$emit('sale-registered', data);
      } finally {
        this.submitting = false;
      }
    },
  },
};
</script>
