<template>
  <div class="max-w-4xl mx-auto p-6">
    <h1 class="text-2xl font-semibold mb-6">Gestión de accesos</h1>

    <div v-if="loading" class="text-gray-500">Cargando usuarios...</div>

    <div v-else>
      <table class="w-full text-sm border-collapse">
        <thead>
          <tr class="border-b text-left">
            <th class="py-2 pr-4">Email</th>
            <th class="py-2 pr-4">Nombre</th>
            <th class="py-2 pr-4">Grupo actual</th>
            <th class="py-2">Cambiar a</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id" class="border-b hover:bg-gray-50">
            <td class="py-2 pr-4">{{ user.email }}</td>
            <td class="py-2 pr-4">{{ user.name || '—' }}</td>
            <td class="py-2 pr-4">
              <span class="px-2 py-1 rounded text-xs font-medium"
                :class="user.group === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'">
                {{ user.group || 'sin grupo' }}
              </span>
            </td>
            <td class="py-2">
              <button
                v-if="user.group !== 'admin'"
                @click="assignGroup(user, 'admin')"
                :disabled="user.saving"
                class="text-xs px-3 py-1 rounded border border-purple-400 text-purple-600 hover:bg-purple-50 disabled:opacity-50 mr-2"
              >
                → admin
              </button>
              <button
                v-if="user.group !== 'ecommerce'"
                @click="assignGroup(user, 'ecommerce')"
                :disabled="user.saving"
                class="text-xs px-3 py-1 rounded border border-gray-400 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                → ecommerce
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      users: [],
      loading: true,
    };
  },
  async created() {
    await this.fetchUsers();
  },
  methods: {
    async fetchUsers() {
      this.loading = true;
      try {
        const response = await this.$axios.get('/rbac/users/');
        this.users = response.data.map(u => ({ ...u, saving: false }));
      } catch (e) {
        console.error('Error cargando usuarios:', e);
      } finally {
        this.loading = false;
      }
    },
    async assignGroup(user, group) {
      user.saving = true;
      try {
        await this.$axios.patch(`/rbac/users/${user.id}/group/`, { group });
        user.group = group;
      } catch (e) {
        console.error('Error asignando grupo:', e);
      } finally {
        user.saving = false;
      }
    },
  },
};
</script>
