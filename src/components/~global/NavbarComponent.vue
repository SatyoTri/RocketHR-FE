<template>
  <div class="navbar-wrapper">
    <nav class="floating-navbar">
      <!-- Brand -->
      <router-link to="/" class="brand-link flex items-center gap-2.5 shrink-0">
        <div class="brand-mark flex items-center justify-center">
          <i class="fas fa-rocket text-sm text-white"></i>
        </div>
        <span class="brand-wordmark hidden sm:inline">
          Rocket<span class="text-brand-primary">HR</span>
        </span>
      </router-link>

      <!-- Search Bar -->
      <div class="navbar-search">
        <GlobalSearch class="custom-global-search" />
      </div>

      <!-- Right Actions -->
      <div class="flex items-center gap-3 shrink-0">
        <router-link
          v-if="authStore.isSuperAdmin"
          to="/superadmin/companies"
          class="tenant-pill superadmin-pill hidden md:inline-flex items-center gap-1.5"
        >
          <i class="fas fa-shield-alt text-[11px]"></i>
          <span>Super Admin</span>
        </router-link>
        <span
          v-else-if="authStore.currentCompany"
          class="tenant-pill hidden md:inline-flex items-center gap-1.5"
        >
          <i class="fas fa-building text-[11px] text-brand-primary"></i>
          <span>{{ authStore.currentCompany.name }}</span>
        </span>

        <!-- User Dropdown -->
        <div class="relative">
          <button
            type="button"
            class="user-action-btn flex items-center gap-2.5"
            aria-haspopup="true"
            :aria-expanded="dropdownActive"
            @click.prevent="toggleDropdown"
          >
            <div class="hidden text-right md:block">
              <span class="block text-xs font-semibold text-ink-primary leading-tight">
                {{ employeeName }}
              </span>
              <span class="block text-[11px] text-ink-muted leading-tight mt-0.5">
                {{ jobTitle }}
              </span>
            </div>

            <div class="avatar-wrapper relative">
              <div class="avatar">{{ userInitials }}</div>
              <div class="status-dot"></div>
            </div>

            <NavArrowDown
              width="15"
              height="15"
              class="arrow-icon text-ink-muted"
              :class="{ 'is-rotated': dropdownActive }"
            />
          </button>

          <Transition name="dropdown-fade">
            <div v-if="dropdownActive" class="user-popover-menu" role="menu">
              <div class="mb-1 border-b border-border px-3 py-2 md:hidden">
                <p class="text-xs font-semibold text-ink-primary">
                  {{ employeeName }}
                </p>
                <p class="text-[11px] text-ink-muted">{{ jobTitle }}</p>
              </div>

              <button
                v-if="authStore.isSuperAdmin"
                type="button"
                class="popover-item text-brand-primary font-semibold"
                @click.prevent="goSuperAdmin"
              >
                <i class="fas fa-building w-4 text-center text-xs"></i>
                <span>Manajemen Tenant</span>
              </button>

              <button
                type="button"
                class="popover-item"
                @click.prevent="goProfile"
              >
                <User width="15" height="15" />
                <span>Detail Profile</span>
              </button>

              <div class="my-1 h-px bg-border"></div>

              <button
                type="button"
                class="popover-item logout-item"
                @click.prevent="handleLogout"
              >
                <LogOut width="15" height="15" />
                <span>Sign Out</span>
              </button>
            </div>
          </Transition>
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
  return userStore.user?.employee?.name || userStore.user?.username || 'User';
});

const jobTitle = computed(() => {
  return userStore.user?.jobTitle?.name || 'Member';
});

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

const goSuperAdmin = () => {
  dropdownActive.value = false;
  router.push('/superadmin/companies');
};
</script>

<style scoped>
.navbar-wrapper {
  padding: 14px 16px 6px;
  display: flex;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 30;
}

.floating-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-radius: 16px;
  padding: 10px 18px;
  width: 100%;
  max-width: 1400px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: var(--shadow-card);
}

.brand-link {
  text-decoration: none;
}

.brand-mark {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  box-shadow: 0 6px 14px -4px rgba(79, 70, 229, 0.45);
}

.brand-wordmark {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--color-ink-primary);
  letter-spacing: -0.025em;
}

.navbar-search {
  flex: 1;
  display: flex;
  justify-content: center;
  max-width: 480px;
}

:deep(.custom-global-search) {
  width: 100%;
}

:deep(.custom-global-search input),
:deep(.custom-global-search .input) {
  border-radius: 12px !important;
  background-color: var(--color-canvas);
  border: 1px solid var(--color-border);
  width: 100%;
  box-shadow: none;
  font-size: 0.85rem;
  transition: all 0.15s ease;
}

:deep(.custom-global-search input:focus),
:deep(.custom-global-search .input:focus) {
  background-color: var(--color-surface);
  border-color: var(--color-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-brand-ring) 16%, transparent);
}

.tenant-pill {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: 9999px;
  background: var(--color-surface-subtle);
  border: 1px solid var(--color-border);
  color: var(--color-ink-secondary);
  text-decoration: none;
  transition: all 0.15s ease;
}

.superadmin-pill {
  background: var(--color-brand-soft);
  border-color: var(--color-brand-border);
  color: var(--color-brand-active);
}

.superadmin-pill:hover {
  background: #e0e7ff;
}

.user-action-btn {
  border: 1px solid transparent;
  padding: 4px 8px;
  border-radius: 12px;
  background: transparent;
  cursor: pointer;
  transition: all 0.15s ease;
}

.user-action-btn:hover {
  background-color: var(--color-surface-subtle);
  border-color: var(--color-border);
}

.avatar {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: #ffffff;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
}

.status-dot {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 10px;
  height: 10px;
  background-color: #10b981;
  border: 2px solid #ffffff;
  border-radius: 9999px;
}

.arrow-icon {
  transition: transform 0.2s ease;
}

.arrow-icon.is-rotated {
  transform: rotate(180deg);
}

.user-popover-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 10px);
  min-width: 215px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: var(--shadow-popover);
  padding: 6px;
  z-index: 40;
}

.popover-item {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-ink-secondary);
  cursor: pointer;
  text-align: left;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.popover-item:hover {
  background: var(--color-surface-subtle);
  color: var(--color-ink-primary);
}

.logout-item {
  color: var(--color-semantic-danger);
}

.logout-item:hover {
  background: var(--color-semantic-danger-soft);
  color: var(--color-semantic-danger-ink);
}

.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media screen and (min-width: 769px) {
  .navbar-wrapper {
    padding: 16px 32px 6px;
  }
}
</style>
