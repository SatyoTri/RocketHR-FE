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
        <router-link
          v-if="authStore.isSuperAdmin"
          to="/superadmin/companies"
          class="tag is-info is-light has-text-weight-semibold mr-3 is-hidden-mobile"
        >
          <span class="icon is-small mr-1">
            <i class="fas fa-shield-alt"></i>
          </span>
          <span>Super Admin</span>
        </router-link>
        <span
          v-else-if="authStore.currentCompany"
          class="tag is-light has-text-weight-semibold mr-3 is-hidden-mobile"
        >
          <span class="icon is-small mr-1">
            <i class="fas fa-building"></i>
          </span>
          <span>{{ authStore.currentCompany.name }}</span>
        </span>

        <div
          class="user-dropdown dropdown is-right"
          :class="{ 'is-active': dropdownActive }"
        >
          <div class="dropdown-trigger">
            <button
              class="button is-white user-action-btn is-flex is-align-items-center"
              aria-haspopup="true"
              aria-controls="dropdown-menu"
              @click.prevent="toggleDropdown"
            >
              <!-- User Info (Disembunyikan di HP) -->
              <div class="user-info mr-3 has-text-right is-hidden-mobile">
                <span
                  class="user-name is-block has-text-weight-bold has-text-grey-dark is-size-7 mb-0"
                >
                  {{ employeeName }}
                </span>
                <span class="user-role is-block has-text-grey">
                  {{ jobTitle }}
                </span>
              </div>

              <!-- Avatar Wrapper -->
              <div class="avatar-wrapper mr-2">
                <div class="avatar">{{ userInitials }}</div>
                <div class="status-dot"></div>
              </div>

              <!-- Arrow Icon -->
              <span
                class="icon is-small has-text-grey arrow-icon"
                :class="{ 'is-rotated': dropdownActive }"
              >
                <NavArrowDown width="16" height="16" />
              </span>
            </button>
          </div>

          <!-- Dropdown Content (Diselaraskan dengan Popover Sidebar) -->
          <div class="dropdown-menu" id="dropdown-menu" role="menu">
            <div class="dropdown-content user-popover has-background-white">
              <!-- Profil info untuk versi mobile -->
              <div
                class="mobile-user-header is-hidden-tablet px-3 py-2 mb-1 has-text-left"
              >
                <p
                  class="has-text-weight-bold has-text-grey-dark is-size-7 mb-0 line-height-tight"
                >
                  {{ employeeName }}
                </p>
                <p class="user-role has-text-grey line-height-tight">
                  {{ jobTitle }}
                </p>
              </div>
              <hr class="dropdown-divider is-hidden-tablet my-1" />

              <!-- Menu Super Admin -->
              <a
                v-if="authStore.isSuperAdmin"
                class="dropdown-item popover-item is-flex is-align-items-center has-text-info has-text-weight-semibold is-size-7"
                @click.prevent="router.push('/superadmin/companies')"
              >
                <span class="icon is-small mr-2">
                  <i class="fas fa-building"></i>
                </span>
                <span>Manajemen Tenant</span>
              </a>

              <!-- Menu Detail Profile -->
              <a
                class="dropdown-item popover-item is-flex is-align-items-center has-text-grey-dark has-text-weight-medium is-size-7"
                @click.prevent="goProfile"
              >
                <User width="16" height="16" class="mr-2" />
                <span>Detail Profile</span>
              </a>

              <hr class="dropdown-divider my-1" />

              <!-- Menu Logout -->
              <a
                class="dropdown-item popover-item logout-item is-flex is-align-items-center has-text-danger has-text-weight-medium is-size-7"
                @click.prevent="handleLogout"
              >
                <LogOut width="16" height="16" class="mr-2" />
                <span>Logout</span>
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
import { NavArrowDown, User, LogOut } from '@iconoir/vue';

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

// Mengambil 1-2 huruf inisial dari nama user
const userInitials = computed(() => {
  const name = employeeName.value;
  if (!name || name === '-') return 'U';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
});

const toggleDropdown = () => {
  dropdownActive.value = !dropdownActive.value;
};

const handleLogout = () => {
  dropdownActive.value = false;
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
  padding: 0.5rem 1rem;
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
  padding: 0.5rem 1rem;
  width: 100%;
  max-width: 1400px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--color-grey-100);
  background-color: var(--color-white-100);
}

.navbar-logo {
  max-height: 2.5rem;
}

/* Search Container */
.navbar-search {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 0 0.5rem;
}

/* Styling pencarian Bulma */
:deep(.custom-global-search input),
:deep(.custom-global-search .input) {
  border-radius: 20px !important;
  background-color: var(--color-grey-50);
  border: 1px solid var(--color-grey-200);
  width: 100%;
  min-width: 120px;
  box-shadow: none;
}

/* Tombol Dropdown User */
.user-action-btn {
  border: none;
  height: auto;
  padding: 4px 8px;
  border-radius: var(--radius-large);
  background: transparent;
  transition: background-color 0.2s ease;
}

.user-action-btn:hover {
  background-color: var(--color-grey-50);
}

.user-action-btn:focus,
.user-action-btn:active {
  box-shadow: none !important;
}

.arrow-icon {
  transition: transform 0.2s ease;
}

.arrow-icon.is-rotated {
  transform: rotate(180deg);
}

/* Avatar Custom & Status Indicator */
.avatar-wrapper {
  position: relative;
}

.avatar {
  width: 36px;
  height: 36px;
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

.line-height-tight,
.user-name {
  line-height: 1.2;
}

.user-role {
  font-size: var(--font-size-c3);
  line-height: 1.2;
}

/* --- Styling Popover Dropdown (Konsisten dengan Sidebar) --- */
.dropdown-menu {
  padding-top: 10px;
  min-width: 210px;
}

.user-popover {
  border-radius: var(--radius-large);
  border: 1px solid var(--color-grey-200);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  padding: 6px;
}

.popover-item {
  background-color: transparent !important;
  padding: 8px 12px !important;
  border-radius: 8px;
  transition: background-color 0.15s ease;
  width: 100%;
}

.popover-item:hover {
  background-color: var(--color-grey-100) !important;
}

.logout-item:hover {
  background-color: #fff5f5 !important;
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
    min-width: 300px;
  }
  .avatar {
    width: 40px;
    height: 40px;
    font-size: var(--font-size-b1);
  }
  .status-dot {
    width: 12px;
    height: 12px;
  }
}
</style>
