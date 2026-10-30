<template>
  <div class="navbar-wrapper">
    <nav class="floating-navbar navbar">
      <div class="navbar-brand">
        <router-link to="/" class="navbar-item px-0">
          <img
            src="../../assets/mtf-logo 1.png"
            alt="Logo"
            class="navbar-logo"
          />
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
              <!-- User Info (Disembunyikan di HP menggunakan is-hidden-mobile) -->
              <div class="user-info mr-3 has-text-right is-hidden-mobile">
                <span
                  class="user-name is-block has-text-weight-bold is-size-7-mobile is-size-6-desktop"
                >
                  {{ employeeName }}
                </span>
                <span class="user-role is-block has-text-grey is-size-7">
                  {{ jobTitle }}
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
              <!-- Profil info untuk versi mobile (opsional) -->
              <div
                class="dropdown-item is-hidden-tablet has-text-centered mb-2"
              >
                <strong>Peloy Bengkel</strong><br />
                <span class="is-size-7 has-text-grey">Data Analyst</span>
              </div>
              <hr class="dropdown-divider is-hidden-tablet" />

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
import { computed, ref } from 'vue';
import GlobalSearch from './GlobalSearch.vue';
import { useUserStore } from '@/stores/user/user-store.js';

const authStore = useAuthStore();
const userStore = useUserStore();
const router = useRouter();

const dropdownActive = ref(false);

const employeeName = computed(() => {
  return userStore.user?.employee?.name || userStore.user?.username || '-';
});

const jobTitle = computed(() => {
  return userStore.user?.jobTitle?.name || '-';
});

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
  padding: 0.5rem 1rem; /* Padding lebih kecil untuk mobile */
  display: flex;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 30;
}

/* Base Floating Pill Navbar */
.floating-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 50px;
  padding: 0.5rem 1rem; /* Padding lebih kecil untuk mobile */
  width: 100%;
  max-width: 1400px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--color-grey-100);
  background-color: var(--color-white-100);
}

.navbar-logo {
  max-height: 2.5rem; /* Menjaga ukuran logo agar tidak terlalu besar di HP */
}

/* Search Container */
.navbar-search {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 0 0.5rem; /* Kurangi padding antar elemen di mobile */
}

/* Styling pencarian Bulma */
:deep(.custom-global-search input),
:deep(.custom-global-search .input) {
  border-radius: 20px !important;
  background-color: var(--color-grey-50);
  border: 1px solid var(--color-grey-200);
  width: 100%;
  min-width: 120px; /* Di mobile bisa mengecil */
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
  width: 35px; /* Sedikit lebih kecil di HP */
  height: 35px;
  background-color: var(--color-grey-700);
  color: var(--color-white-100);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-b1);
}

.status-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  background-color: var(--color-green-500);
  border: 2px solid var(--color-white-100);
  border-radius: 50%;
}

.user-name {
  line-height: 1.2;
}

/* --- Media Queries untuk layar Tablet & Desktop --- */
@media screen and (min-width: 769px) {
  .navbar-wrapper {
    padding: 0.5rem 2rem;
  }
  .floating-navbar {
    padding: 0.5rem 1.5rem;
  }
  .navbar-search {
    padding: 0 2rem;
  }
  :deep(.custom-global-search input),
  :deep(.custom-global-search .input) {
    min-width: 300px; /* Kembalikan min-width 300px di layar lebar */
  }
  .avatar {
    width: 40px;
    height: 40px;
    font-size: var(--font-size-h5);
  }
  .status-dot {
    width: 12px;
    height: 12px;
  }
}
</style>
