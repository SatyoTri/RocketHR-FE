<template>
  <nav
    class="navbar is-white has-shadow navbar-module"
    role="navigation"
    aria-label="main navigation"
  >
    <div class="navbar-brand">
      <router-link class="navbar-item" to="/">
        <img
          src="../../assets/images (1).png"
          alt="HC Admin Logo"
          style="max-height: 3rem"
        />
      </router-link>

      <a
        role="button"
        class="navbar-burger"
        aria-label="menu"
        aria-expanded="false"
        @click="toggleBurger"
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </a>
    </div>

    <div :class="['navbar-menu', { 'is-active': burgerActive }]">
      <div class="navbar-start">
        <router-link class="navbar-item" to="/"> Menu </router-link>

        <GlobalSearch />
      </div>

      <div class="navbar-end">
        <div
          :class="[
            'navbar-item has-dropdown p-0',
            { 'is-active': dropdownActive },
          ]"
        >
          <a class="navbar-link user-dropdown" @click.prevent="toggleDropdown">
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
              Log Out
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/authentication/auth-store';
import { useRouter } from 'vue-router';
import { ref } from 'vue';
import GlobalSearch from './GlobalSearch.vue';

const authStore = useAuthStore();

const router = useRouter();

const burgerActive = ref(false);
const dropdownActive = ref(false);

const toggleBurger = () => {
  burgerActive.value = !burgerActive.value;
};

const toggleDropdown = () => {
  dropdownActive.value = !dropdownActive.value;
};

const handleLogout = () => {
  authStore.signOut();
};

const goProfile = () => {
  dropdownActive.value = false;
  router.push({ name: 'profile' });
};
</script>

<style scoped>
.navbar-module {
  height: 60px; /* Diperbesar dari 52px */
  border-bottom: 1px solid #e8eaf0;
  position: sticky;
  top: 0;
  z-index: 30;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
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

.navbar-link::after {
  margin-left: 0.5rem;
}
</style>
