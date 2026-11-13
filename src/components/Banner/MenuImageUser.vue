<template>
  <div class="relative ml-3" @click="toggleMenu">
    <img
      :src="userAvatar"
      class="w-8 h-8 rounded-full cursor-pointer object-cover"
      alt="Imagen de usuario"
      @error="handleImageError"
    />
    <transition name="fade">
      <div
        v-if="showMenu && isAuthenticated"
        class="absolute right-0 mt-5 w-72 bg-white overflow-hidden shadow p-5"
      >
        <ul>
          <!-- Nombre del usuario -->
          <li v-if="currentUser && currentUser.name">
            <div class="ml-4 flow-root">
              <a class="group flex items-center cursor-pointer">
                <img
                  :src="userAvatar"
                  class="w-8 h-8 rounded-full cursor-pointer object-cover"
                  alt="Imagen de usuario"
                  @error="handleImageError"
                />
                <p class="ml-3 text-md">{{ currentUser.name }}</p>
              </a>
            </div>
          </li>

          <!-- Links dinámicos según permissions -->
          <li v-for="item in visibleMenuItems" :key="item.routeName" class="mt-2 first:mt-3">
            <div class="ml-4 flow-root">
              <router-link :to="{ name: item.routeName }" class="group flex items-center cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
                </svg>
                <p class="ml-3">{{ item.label }}</p>
              </router-link>
            </div>
          </li>

          <!-- Mis pedidos: fallback para usuarios sin permissions -->
          <li v-if="visibleMenuItems.length === 0" class="mt-3">
            <div class="ml-4 flow-root">
              <router-link :to="{ name: 'ecommerce-user' }" class="group flex items-center cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
                <p class="ml-3">Mis pedidos</p>
              </router-link>
            </div>
          </li>

          <!-- Cerrar sesión (siempre visible) -->
          <li @click="logout" class="mt-2">
            <div class="ml-4 flow-root">
              <a class="group flex items-center cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 mr-2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
                </svg>
                <p class="ml-3">Cerrar sesión</p>
              </a>
            </div>
          </li>
        </ul>
      </div>
    </transition>
  </div>
</template>



<script>
const MENU_ITEMS = [
  {
    label: 'Buscar pedidos',
    routeName: 'search-orders',
    permission: 'search-orders',
    icon: 'M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12',
  },
  {
    label: 'Buscar usuarios',
    routeName: 'search-users',
    permission: 'search-users',
    icon: 'M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z',
  },
  {
    label: 'Buscar leads',
    routeName: 'search-lead',
    permission: 'search-leads',
    icon: 'M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z',
  },
  {
    label: 'Agregar producto',
    routeName: 'add-product',
    permission: 'add-product',
    icon: 'M12 4.5v15m7.5-7.5h-15',
  },
  {
    label: 'Stock',
    routeName: 'stock',
    permission: 'stock',
    icon: 'm20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z',
  },
  {
    label: 'Multicalendar',
    routeName: 'multicalendar',
    permission: 'multicalendar',
    icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5',
  },
  {
    label: 'Gestión de accesos',
    routeName: 'user-permissions',
    permission: 'user-permissions',
    icon: 'M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z',
  },
  {
    label: 'Ingresos',
    routeName: 'ingresos',
    permission: 'ingresos',
    icon: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z',
  },
];

export default {
  data() {
    return {
      showMenu: false,
      imageError: false
    };
  },
  computed: {
    currentUser() {
      return this.$store.getters.user;
    },
    isAuthenticated() {
      return this.$store.getters.isAuthenticated;
    },
    visibleMenuItems() {
      const permissions = this.$store.getters.permissions;
      return MENU_ITEMS.filter(item => permissions.includes(item.permission));
    },
    userAvatar() {
      console.log('🔍 MenuImageUser - currentUser:', this.currentUser);
      console.log('🔍 MenuImageUser - currentUser.picture:', this.currentUser?.picture);
      console.log('🔍 MenuImageUser - imageError:', this.imageError);
      
      // Si hay error cargando la imagen o no hay imagen de Google, usar la por defecto
      if (this.imageError || !this.currentUser?.picture) {
        console.log('🔍 MenuImageUser - Usando imagen por defecto');
        return '/images/user.png';
      }
      // Usar la imagen de perfil de Google
      console.log('🔍 MenuImageUser - Usando imagen de Google:', this.currentUser.picture);
      return this.currentUser.picture;
    }
  },
  methods: {
    handleImageError() {
      // Si falla la carga de la imagen de Google, usar la por defecto
      this.imageError = true;
    },
    
    logout() {
      const refresh_token = localStorage.getItem("refresh_token");
      this.$axios
        .post(`/logout/`, { refresh_token: refresh_token })

        .then((response) => {
          this.$store.commit("clearToken");
        })
        .catch((error) => {
          console.error("Error al hacer logout:", error);
        });
        
        this.$store.commit("clearToken");
    },

    toggleMenu() {
      this.showMenu = !this.showMenu;
    },
  },
  watch: {
    currentUser: {
      handler(newUser, oldUser) {
        console.log('🔍 MenuImageUser - Usuario cambió:', { newUser, oldUser });
        // Reset error state when user changes
        this.imageError = false;
      },
      immediate: true
    }
  }
};
</script>

