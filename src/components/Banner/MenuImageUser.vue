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

          <!-- ADMIN: links de gestión -->
          <template v-if="isAdmin">
            <li class="mt-3">
              <div class="ml-4 flow-root">
                <router-link :to="{ name: 'search-orders' }" class="group flex items-center cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                  </svg>
                  <p class="ml-3">Buscar pedidos</p>
                </router-link>
              </div>
            </li>
            <li class="mt-2">
              <div class="ml-4 flow-root">
                <router-link :to="{ name: 'search-users' }" class="group flex items-center cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                  </svg>
                  <p class="ml-3">Buscar usuarios</p>
                </router-link>
              </div>
            </li>
            <li class="mt-2">
              <div class="ml-4 flow-root">
                <router-link :to="{ name: 'search-lead' }" class="group flex items-center cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                  </svg>
                  <p class="ml-3">Buscar leads</p>
                </router-link>
              </div>
            </li>
            <li class="mt-2">
              <div class="ml-4 flow-root">
                <router-link :to="{ name: 'add-product' }" class="group flex items-center cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  <p class="ml-3">Agregar producto</p>
                </router-link>
              </div>
            </li>
            <li class="mt-2">
              <div class="ml-4 flow-root">
                <router-link :to="{ name: 'stock' }" class="group flex items-center cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                  </svg>
                  <p class="ml-3">Stock</p>
                </router-link>
              </div>
            </li>
            <li class="mt-2">
              <div class="ml-4 flow-root">
                <router-link :to="{ name: 'multicalendar' }" class="group flex items-center cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  <p class="ml-3">Multicalendar</p>
                </router-link>
              </div>
            </li>
          </template>

          <!-- ECOMMERCE (comprador): solo sus pedidos -->
          <li v-else class="mt-3">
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
    isAdmin() {
      return this.$store.getters.isAdmin;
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

