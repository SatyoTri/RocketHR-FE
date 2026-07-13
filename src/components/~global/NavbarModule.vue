<template>
  <nav
    class="navbar is-white px-4 py-2 is-flex is-justify-content-space-between is-align-items-center navbar-module has-background-white-bis"
  >
    <div class="is-flex is-align-items-center">
      <a
        class="button has-background-white-bis mr-2"
        title="Toggle Sidebar"
        @click="$emit('toggle-sidebar')"
      >
        <span class="icon">
          <i class="fas fa-bars"></i>
        </span>
      </a>

      <span class="module-badge mr-3">
        <i :class="moduleIcon"></i>
      </span>

      <span class="has-text-weight-bold is-size-6">
        {{ moduleTitle }}
      </span>
    </div>

    <div class="is-flex is-align-items-center">
      <div class="navbar-item has-dropdown is-hoverable p-0">
        <a class="navbar-link user-dropdown">
          <span class="has-text-weight-semibold"> Account </span>
        </a>

        <div class="navbar-dropdown is-right">
          <a
            class="navbar-item has-background-white has-text-black"
            @click.prevent="goProfile"
          >
            <span class="icon mr-2">
              <i class="fas fa-user-circle"></i>
            </span>
            Profile
          </a>

          <hr class="navbar-divider" />

          <a
            class="navbar-item has-background-white has-text-danger"
            @click.prevent="handleLogout"
          >
            <span class="icon mr-2">
              <i class="fas fa-sign-out-alt"></i>
            </span>
            Logout
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { useAuthStore } from '@/stores/authentication/auth-store';
import { getModuleByKey } from '@/config/modules';

defineEmits(['toggle-sidebar']);

const route = useRoute();
const router = useRouter();

const authStore = useAuthStore();

const moduleKey = computed(() => route.meta.moduleKey as string | undefined);

const moduleConfig = computed(() =>
  moduleKey.value ? getModuleByKey(moduleKey.value) : undefined
);

const moduleTitle = computed(() => moduleConfig.value?.title ?? 'HCIS');

const moduleIcon = computed(() => moduleConfig.value?.icon ?? 'fas fa-th');

const goProfile = () => {
  router.push({ name: 'profile' });
};

const handleLogout = () => {
  authStore.signOut();
};
</script>

<style scoped>
.navbar-module {
  height: 52px;
  border-bottom: 1px solid #e8eaf0;
  position: sticky;
  top: 0;
  z-index: 30;
}

.user-dropdown {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.navbar-dropdown {
  min-width: 180px;
  border-radius: 8px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.navbar-dropdown .navbar-item {
  padding: 10px 14px;
}

.navbar-dropdown .navbar-item:hover {
  background-color: #f7f8fa !important;
}
</style>
