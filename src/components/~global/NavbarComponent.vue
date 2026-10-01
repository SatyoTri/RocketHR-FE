<template>
  <div class="navbar-wrapper">
    <nav class="floating-navbar">
      <router-link to="/">
        <img src="../../assets/mtf-logo 1.png" alt="Logo" />
      </router-link>

      <div class="navbar-search">
        <GlobalSearch class="custom-global-search" />
      </div>

      <div class="navbar-user">
        <div class="user-info">
          <span class="user-name">Peloy Bengkel</span>
          <span class="user-role">Data Analyst</span>
        </div>

        <div class="user-action" @click.prevent="toggleDropdown">
          <div class="avatar-wrapper">
            <div class="avatar">A</div>
            <div class="status-dot"></div>
          </div>
          <i class="fas fa-chevron-down caret-icon"></i>
        </div>

        <div v-show="dropdownActive" class="custom-dropdown">
          <a class="dropdown-item" @click.prevent="goProfile">
            <span class="icon mr-2">
              <i class="fas fa-user-circle"></i>
            </span>
            Profile
          </a>

          <hr class="dropdown-divider" />

          <a
            class="dropdown-item has-text-danger"
            @click.prevent="handleLogout"
          >
            <span class="icon mr-2">
              <i class="fas fa-sign-out-alt"></i>
            </span>
            Log Out
          </a>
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
.navbar-wrapper {
  padding: 1rem 227px;
  background-color: transparent;
  display: flex;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 30;
}

/* Bentuk Floating Pill */
.floating-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #ffffff;
  border-radius: 50px;
  padding: 0.5rem 1.5rem;
  width: 100%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e8eaf0;
  position: relative;
}

/* Pencarian */
.navbar-search {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 0 2rem;
}

/* Deep styling untuk komponen GlobalSearch agar terlihat seperti pill */
:deep(.custom-global-search input),
:deep(.custom-global-search .input) {
  border-radius: 20px !important;
  background-color: #f7f8fa;
  border: 1px solid #e1e3e8;
  padding-left: 2.5rem; /* Memberikan ruang untuk ikon kaca pembesar */
  min-width: 350px;
  box-shadow: none;
}

.navbar-user {
  display: flex;
  align-items: center;
  position: relative;
}

.user-info {
  display: flex;
  flex-direction: column;
  text-align: right;
  margin-right: 0.75rem;
}

.user-name {
  font-weight: 700;
  font-size: 0.9rem;
  color: #111;
  line-height: 1.1;
}

.user-role {
  font-size: 0.75rem;
  color: #666;
}

.user-action {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 0.5rem;
}

/* Avatar & Dot Status */
.avatar-wrapper {
  position: relative;
}

.avatar {
  width: 40px;
  height: 40px;
  background-color: #555;
  color: #fff;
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
  background-color: #10b981; /* Warna hijau indikator online */
  border: 2px solid #ffffff;
  border-radius: 50%;
}

.caret-icon {
  font-size: 0.8rem;
  color: #555;
}

/* Dropdown Menu */
.custom-dropdown {
  position: absolute;
  top: 120%;
  right: 0;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  min-width: 180px;
  overflow: hidden;
  border: 1px solid #e8eaf0;
}

.dropdown-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  color: #333;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.dropdown-item:hover {
  background-color: #f7f8fa;
}

.dropdown-divider {
  margin: 0;
  border: none;
  border-top: 1px solid #e8eaf0;
}
</style>
