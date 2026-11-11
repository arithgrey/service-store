import { createStore } from 'vuex';

// Función helper para parsear el carrito de forma segura
function getCartFromStorage() {
  try {
    const cartData = localStorage.getItem('cart');
    if (!cartData) return [];
    
    const parsed = JSON.parse(cartData);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error parsing cart from localStorage:', error);
    localStorage.removeItem('cart'); // Limpiar datos corruptos
    return [];
  }
}

// Función helper para parsear el usuario de forma segura
function getUserFromStorage() {
  try {
    const userData = localStorage.getItem('user');
    if (!userData) return null;
    
    const parsed = JSON.parse(userData);
    return parsed;
  } catch (error) {
    console.error('Error parsing user from localStorage:', error);
    localStorage.removeItem('user'); // Limpiar datos corruptos
    return null;
  }
}

export default createStore({
  state: {    
    user: getUserFromStorage(),
    token: localStorage.getItem('token') || null,
    refresh_token: localStorage.getItem('refresh_token') || null,
    profile: localStorage.getItem('profile') || null,
    permissions: JSON.parse(localStorage.getItem('permissions') || '[]'),
    storeId:1,
    cart: getCartFromStorage(),
    showDialog: false,
  },
  mutations: {
    setUser(state, user) {
      state.user = user;
      localStorage.setItem('user', JSON.stringify(user));
    },
    setToken(state, token) {
      state.token = token;
      localStorage.setItem('token', token);
    },
    setRefreshToken(state, refresh_token) {
      state.refresh_token = refresh_token;
      localStorage.setItem('refresh_token', refresh_token);
    },
    setProfile(state, profile) {
      state.profile = profile;
      localStorage.setItem('profile', profile);
    },
    setPermissions(state, permissions) {
      state.permissions = permissions;
      localStorage.setItem('permissions', JSON.stringify(permissions));
    },
    clearToken(state) {
      state.token = null;
      state.user = null;
      state.profile = null;
      state.permissions = [];
      localStorage.removeItem('token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
      localStorage.removeItem('profile');
      localStorage.removeItem('permissions');
    },
    addToCart(state, product) {
      const existingItem = state.cart.find(item => item.product.id === product.id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.cart.push({ product: product, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));

      if (typeof fbq === 'function') {
        fbq('track', 'AddToWishlist');
      }
    },
    removeFromCart(state, product) {
      state.cart = state.cart.filter(item => item.product.id !== product.id);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    updateQuantity(state, { productId, quantity }) {
      const item = state.cart.find(item => item.product.id === productId);
      if (item) {
        item.quantity = quantity;
      }
    },
    clearCart(state) {
      state.cart = [];
      localStorage.removeItem('cart');
    },
  },
  getters: {
    storeId(state){
      return state.storeId;
    },
    user(state) {
      return state.user;
    },
    isAuthenticated(state) {
      return state.token !== null;
    },
    profile(state) {
      return state.profile;
    },
    isAdmin(state) {
      return state.profile === 'admin';
    },
    permissions(state) {
      return state.permissions;
    },
    hasPermission: (state) => (slug) => {
      return state.permissions.includes(slug);
    },
    totalItemsInCart: (state) => {
      return state.cart.reduce((total, item) => total + item.quantity, 0);
    },
    getProductsFromCart: (state) => {
      const products = state.cart.map(item => ({
        ...item.product,
        quantity: item.quantity
      }));
      return products;
    },
    cartPaymentMethods: (state) => {
      if (state.cart.length === 0) return [];
      const allMethods = state.cart.map(item => {
        const methods = item.product.payment_methods;
        return Array.isArray(methods) && methods.length > 0
          ? methods
          : ['stripe', 'contra_entrega', 'express']; // backward compat con datos viejos en localStorage
      });
      return allMethods.reduce((acc, methods) =>
        acc.filter(m => methods.includes(m))
      );
    },
    cartRequiresDeliveryScheduling: (state) => {
      return state.cart.some(item => {
        const p = item.product;
        return p.allows_scheduled_delivery === true
          && Array.isArray(p.payment_methods)
          && p.payment_methods.includes('contra_entrega');
      });
    },
    cartDeliveryMode: (state) => {
      const hasService = state.cart.some(item =>
        item.product.allows_scheduled_delivery && item.product.is_service
      );
      return hasService ? 'range' : 'single';
    },
    cartMinDeliveryDays: (state) => {
      const days = state.cart
        .filter(item => item.product.allows_scheduled_delivery)
        .map(item => item.product.min_delivery_days || 1);
      return days.length > 0 ? Math.max(...days) : 1;
    },
  },
  actions: {

  },
});
