<template>
  <div class="navbar-wrapper">
    <nav class="floating-navbar navbar">
      <div class="navbar-brand">
        <router-link to="/" class="navbar-item px-0">
          <img src="../../assets/mtf-logo 1.png" alt="Logo" />
        </router-link>
      </div>

      <!-- Search Bar -->
      <div class="navbar-search">
        <GlobalSearch class="custom-global-search" />
      </div>

      <!-- User Menu & Dropdown -->
      <div class="navbar-end is-flex is-align-items-center">
        <div
          class="user-dropdown dropdown is-right"
          :class="{ 'is-active': dropdownActive }"
        >
          <div class="dropdown-trigger">
            <button
              class="button is-white user-action-btn"
              aria-haspopup="true"
              aria-controls="dropdown-menu"
              @click.prevent="toggleDropdown"
            >
              <!-- User Info -->
              <div class="user-info mr-3 has-text-right">
                <span
                  class="user-name is-block has-text-weight-bold is-size-7-mobile is-size-6-desktop"
                >
                  Peloy Bengkel
                </span>
                <span class="user-role is-block has-text-grey is-size-7">
                  Data Analyst
                </span>
              </div>

              <!-- Avatar Wrapper -->
              <div class="avatar-wrapper mr-2">
                <div class="avatar">A</div>
                <div class="status-dot"></div>
              </div>

              <span class="icon is-small">
                <i class="fas fa-angle-down" aria-hidden="true"></i>
              </span>
            </button>
          </div>

          <!-- Dropdown Content -->
          <div class="dropdown-menu" id="dropdown-menu" role="menu">
            <div class="dropdown-content">
              <a class="dropdown-item" @click.prevent="goProfile">
                <span class="icon mr-2">
                  <i class="fas fa-user-circle"></i>
                </span>
                <span>Profile</span>
              </a>

              <hr class="dropdown-divider" />

              <a
                class="dropdown-item has-text-danger"
                @click.prevent="handleLogout"
              >
                <span class="icon mr-2">
                  <i class="fas fa-sign-out-alt"></i>
                </span>
                <span>Log Out</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/authentication/auth-store';
import { useRouter } from 'vue-router';
import { ref } from 'vue';
import GlobalSearch from './GlobalSearch.vue';

const authStore = useAuthStore();
const router = useRouter();

const dropdownActive = ref(false);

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
/* Wrapper untuk floating effect */
.navbar-wrapper {
  padding: 0.5em 2rem;
  display: flex;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 30;
}

/* Base Floating Pill Navbar dengan Bulma Override */
.floating-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 50px;
  padding: 0.5rem 1.5rem;
  width: 100%;
  max-width: 1400px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e8eaf0;
  background-color: #ffffff;
}

/* Search Container */
.navbar-search {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 0 2rem;
}

/* Styling pencarian Bulma */
:deep(.custom-global-search input),
:deep(.custom-global-search .input) {
  border-radius: 20px !important;
  background-color: #f7f8fa;
  border: 1px solid #e1e3e8;
  min-width: 300px;
  box-shadow: none;
}

/* Tombol Dropdown User */
.user-action-btn {
  border: none;
  height: auto;
  padding: 0;
  background: transparent;
}

.user-action-btn:focus,
.user-action-btn:active {
  box-shadow: none !important;
}

/* Avatar Custom & Status Indicator */
.avatar-wrapper {
  position: relative;
}

.avatar {
  width: 40px;
  height: 40px;
  background-color: #363636; /* Bulma dark color */
  color: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1.1rem;
}

.status-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  background-color: #48c774; /* Bulma success color */
  border: 2px solid #ffffff;
  border-radius: 50%;
}

.user-name {
  line-height: 1.2;
}
</style>
