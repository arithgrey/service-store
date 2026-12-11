<template>
  <form class="manual-sale-form space-y-4" @submit.prevent="submit">
    <div class="pb-3 border-b border-gray-200">
      <h4 class="text-base font-semibold text-gray-900">Registrar venta manual</h4>
      <p class="mt-1 text-sm text-gray-500">{{ product.name }}</p>
    </div>

    <!-- Combobox de cliente -->
    <div class="relative" ref="combobox">
      <label class="block text-sm font-medium text-gray-700 mb-1">Cliente</label>
      <button
        type="button"
        data-test="ms-client-trigger"
        @click="toggleCombo"
        class="flex items-center justify-between w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm text-left focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      >
        <span :class="selectedCustomer ? 'text-gray-900' : 'text-gray-400'">
          {{ selectedCustomer ? `${selectedCustomer.name} — ${selectedCustomer.email}` : '— Seleccionar cliente —' }}
        </span>
        <div class="flex items-center gap-1 ml-2 shrink-0">
          <span
            v-if="selectedCustomer || isNewClient"
            @click.stop="clearClient"
            data-test="ms-clear-client"
            class="text-gray-400 hover:text-red-500 cursor-pointer leading-none"
          >✕</span>
          <svg class="h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/>
          </svg>
        </div>
      </button>

      <!-- Dropdown -->
      <div
        v-if="comboOpen"
        class="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg"
      >
        <div class="p-2 border-b border-gray-100">
          <input
            ref="searchInput"
            data-test="ms-search"
            v-model="searchQuery"
            @input="onSearchInput"
            type="text"
            placeholder="Buscar por email o nombre..."
            class="block w-full rounded border border-gray-200 px-2 py-1.5 text-sm outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
          />
        </div>
        <ul class="max-h-48 overflow-y-auto">
          <li v-if="searching" class="px-3 py-2 text-sm text-gray-400 italic">Buscando…</li>
          <template v-else>
            <li
              v-for="cliente in searchResults"
              :key="cliente.id"
              @click="selectClient(cliente)"
              class="px-3 py-2 text-sm text-gray-800 hover:bg-indigo-50 cursor-pointer border-b border-gray-50 last:border-0"
            >
              <span class="font-medium">{{ cliente.name }}</span>
              <span class="text-gray-500 ml-1">— {{ cliente.email }}</span>
            </li>
            <li v-if="searchResults.length === 0 && searchQuery.length >= 2" class="px-3 py-2 text-sm text-gray-400 italic">Sin resultados</li>
          </template>
          <li
            @click="selectNewClient"
            data-test="ms-new-client"
            class="px-3 py-2 text-sm text-indigo-600 font-medium hover:bg-indigo-50 cursor-pointer border-t border-gray-100"
          >
            + Nuevo cliente
          </li>
        </ul>
      </div>
    </div>

    <!-- Email y nombre solo para cliente nuevo -->
    <template v-if="isNewClient">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email <span class="text-gray-400 font-normal">(opcional)</span></label>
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
    </template>

    <!-- Dirección: read-only si cliente ya tiene una, editable si no -->
    <template v-if="selectedCustomer && selectedCustomer.last_address">
      <div data-test="ms-address-section" class="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm text-gray-700 space-y-0.5">
        <p class="font-medium text-gray-500 text-xs uppercase tracking-wide mb-1">Dirección registrada</p>
        <p>{{ selectedCustomer.last_address.street }} {{ selectedCustomer.last_address.number }}<span v-if="selectedCustomer.last_address.interior_number"> Int. {{ selectedCustomer.last_address.interior_number }}</span></p>
        <p>{{ selectedCustomer.last_address.colony }}, {{ selectedCustomer.last_address.city }}</p>
        <p>CP {{ selectedCustomer.last_address.postal_code }} · {{ selectedCustomer.last_address.phone_number }}</p>
      </div>
    </template>
    <template v-else-if="selectedCustomer || isNewClient">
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
      <!-- Form editable -->
      <div v-if="showAddress" data-test="ms-address-form" class="space-y-3 p-3 bg-gray-50 rounded-md border border-gray-200">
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
    </template>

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

    <div v-if="product.allows_scheduled_delivery" data-test="ms-delivery-picker">
      <label class="block text-sm font-medium text-gray-700 mb-1">
        {{ product.is_service ? 'Fechas del servicio' : 'Fecha de entrega' }}
      </label>
      <DeliveryDatePicker
        :mode="product.is_service ? 'range' : 'single'"
        :allow-past="true"
        @date-selected="onDatesSelected"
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
import DeliveryDatePicker from '@/components/Delivery/DeliveryDatePicker.vue';

export default {
  name: 'ManualSaleForm',
  components: { DeliveryDatePicker },
  props: { product: { type: Object, required: true } },
  data() {
    return {
      quantity: 1,
      status: 'delivered',
      saleDate: '',
      deliveryDate: null,
      deliveryDateEnd: null,
      submitting: false,
      // combobox
      comboOpen: false,
      isNewClient: false,
      searching: false,
      searchQuery: '',
      searchResults: [],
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
      // estados no disponibles
    }
    this._onClickOutside = (e) => {
      if (this.comboOpen && this.$refs.combobox && !this.$refs.combobox.contains(e.target)) {
        this.comboOpen = false;
      }
    };
    document.addEventListener('click', this._onClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener('click', this._onClickOutside);
  },
  methods: {
    toggleCombo() {
      this.comboOpen = !this.comboOpen;
      if (this.comboOpen) {
        this.$nextTick(() => this.$refs.searchInput?.focus());
      }
    },
    clearClient() {
      this.selectedCustomer = null;
      this.isNewClient = false;
      this.email = '';
      this.customerName = '';
      this.searchQuery = '';
      this.searchResults = [];
      this.showAddress = false;
    },
    selectNewClient() {
      this.selectedCustomer = null;
      this.isNewClient = true;
      this.comboOpen = false;
      this.searchQuery = '';
      this.searchResults = [];
    },
    onSearchInput() {
      clearTimeout(this.searchTimeout);
      if (this.searchQuery.length < 2) {
        this.searchResults = [];
        return;
      }
      this.searchTimeout = setTimeout(() => this.fetchClients(), 300);
    },
    async fetchClients() {
      this.searching = true;
      try {
        const { data } = await this.$axios.get('enid/productos/clientes/', {
          params: { q: this.searchQuery },
        });
        this.searchResults = data.slice(0, 8);
      } catch (e) {
        this.searchResults = [];
      } finally {
        this.searching = false;
      }
    },
    selectClient(cliente) {
      this.selectedCustomer = cliente;
      this.isNewClient = false;
      this.email = cliente.email;
      this.customerName = cliente.name;
      this.comboOpen = false;
      this.searchQuery = '';
      this.searchResults = [];
      if (cliente.last_address) {
        this.showAddress = true;
        this.addressForm = { ...cliente.last_address };
      }
    },
    onDatesSelected({ start, end }) {
      this.deliveryDate = start;
      this.deliveryDateEnd = end;
    },
    async submit() {
      // Guard de re-entrada: evita órdenes duplicadas por doble click o replay del interceptor tras 401→refresh.
      if (this.submitting) return;
      this.submitting = true;
      try {
        const payload = {
          items: [{ product: this.product.id, quantity: this.quantity, price: this.product.price }],
          status: this.status,
          sale_date: this.saleDate ? new Date(this.saleDate).toISOString() : null,
          ...(this.deliveryDate ? { delivery_date: this.deliveryDate } : {}),
          ...(this.deliveryDateEnd ? { delivery_date_end: this.deliveryDateEnd } : {}),
          ...(this.selectedCustomer ? { customer_id: this.selectedCustomer.id } : {}),
          ...(this.email && this.isNewClient ? { customer_email: this.email } : {}),
          ...(this.customerName && this.isNewClient ? { customer_name: this.customerName } : {}),
          ...(this.selectedCustomer?.last_address
            ? { address: { ...this.selectedCustomer.last_address } }
            : this.showAddress ? { address: { ...this.addressForm } } : {}),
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
