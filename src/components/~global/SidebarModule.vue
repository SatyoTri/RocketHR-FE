<template>
  <aside
    class="sidebar-module has-background-white is-flex is-flex-direction-column"
    :class="{ 'is-closed': !localIsOpen }"
  >
    <!-- Header -->
    <header
      class="sidebar-header is-flex is-align-items-center is-justify-content-space-between px-4 py-3"
    >
      <RouterLink
        v-if="localIsOpen"
        to="/"
        class="logo-container is-flex is-align-items-center"
      >
        <img
          src="../../assets/mtf-logo 1.png"
          alt="Mandiri Tunas Finance"
          class="brand-logo"
        />
      </RouterLink>

      <div class="header-actions is-flex is-align-items-center">
        <!-- Tombol Search -->
        <button
          v-if="localIsOpen"
          class="button is-ghost action-btn p-1 mr-1 is-flex is-align-items-center is-justify-content-center"
          title="Search"
          @click="onSearchClick"
        >
          <Search class="icon-svg" width="20" height="20" />
        </button>

        <!-- Tombol Toggle Sidebar -->
        <button
          class="button is-ghost action-btn toggle-btn p-1 is-flex is-align-items-center is-justify-content-center"
          @click="toggleSidebar"
          :title="localIsOpen ? 'Collapse Sidebar' : 'Expand Sidebar'"
        >
          <span
            class="icon is-flex is-align-items-center is-justify-content-center"
          >
            <SidebarCollapse
              :class="{ 'is-collapsed': !localIsOpen }"
              width="22"
              height="22"
              class="icon-svg"
            />
          </span>
        </button>
      </div>
    </header>

    <!-- Content (Menu List) -->
    <nav class="sidebar-content px-4 py-2">
      <ul class="menu-list">
        <SidebarTree
          v-for="item in items"
          :key="item.to || item.label"
          :item="item"
          :is-sidebar-open="localIsOpen"
        />
      </ul>
    </nav>

    <!-- Footer -->
    <footer class="sidebar-footer p-4">
      <div
        v-if="localIsOpen"
        class="notification-card mb-3 p-2 is-flex is-align-items-center"
        @click="onNotificationClick"
      >
        <span class="icon mr-2">
          <Bell width="18" height="18" />
        </span>
        <span class="is-size-7">Notification</span>

        <span
          v-if="notificationStore.unreadCount > 0"
          class="sidebar-notification-badge ml-auto"
        >
          {{
            notificationStore.unreadCount > 99
              ? '99+'
              : notificationStore.unreadCount
          }}
        </span>
      </div>

      <!-- Dropdown / Popover User Menu -->
      <div
        v-if="localIsOpen && showUserMenu"
        class="user-popover-container mb-2"
      >
        <div class="user-popover has-background-white">
          <ul class="menu-list is-size-7">
            <li>
              <a
                class="popover-item is-flex is-align-items-center has-text-grey-dark has-text-weight-medium"
                @click="onDetailProfile"
              >
                <User width="16" height="16" class="mr-2" />
                <span>Detail Profile</span>
              </a>
            </li>
            <li class="my-1">
              <hr class="dropdown-divider my-1" />
            </li>
            <li>
              <a
                class="popover-item logout-item is-flex is-align-items-center has-text-danger has-text-weight-medium"
                @click="handleLogout"
              >
                <LogOut width="16" height="16" class="mr-2" />
                <span>Logout</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- User Profile Card Trigger -->
      <div
        class="user-profile-card is-flex is-align-items-center p-2"
        :class="{ 'is-justify-content-center': !localIsOpen }"
        @click="showUserMenu = !showUserMenu"
      >
        <div class="avatar-wrapper is-relative">
          <img
            src="https://ui-avatars.com/api/?name=Ujang+Maman&background=random"
            alt="User Avatar"
            class="avatar"
          />
          <span class="status-indicator"></span>
        </div>

        <div v-if="localIsOpen" class="user-details ml-3 is-flex-grow-1">
          <p
            class="has-text-weight-bold has-text-grey-dark is-size-7 mb-0 line-height-tight"
          >
            {{ employeeName }}
          </p>
          <p class="user-role has-text-grey line-height-tight">
            {{ jobTitle }}
          </p>
        </div>

        <span
          v-if="localIsOpen"
          class="icon is-small has-text-grey arrow-icon"
          :class="{ 'is-rotated': showUserMenu }"
        >
          <NavArrowDown width="16" height="16" />
        </span>
      </div>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import { Component, computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import type { ModuleMenuItem } from '@/config/modules';
import SidebarTree from './SidebarTree.vue';
import {
  SidebarCollapse,
  Search,
  Bell,
  NavArrowDown,
  User,
  LogOut,
} from '@iconoir/vue';
import { useUserStore } from '@/stores/user/user-store.js';
import { useNotificationStore } from '@/stores/notification/notification-store';
import { useAuthStore } from '@/stores/authentication/auth-store.js';

interface Props {
  moduleTitle?: string;
  moduleIcon?: Component;
  items: ModuleMenuItem[];
  isOpen?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isOpen: true,
});

const router = useRouter();
const userStore = useUserStore();
const notificationStore = useNotificationStore();

const employeeName = computed(() => {
  return userStore.user?.employee?.name || userStore.user?.username || '-';
});

const jobTitle = computed(() => {
  return userStore.user?.jobTitle?.name || '-';
});

const emit = defineEmits([
  'toggle',
  'open-search',
  'open-notification',
  'logout',
]);

const localIsOpen = ref(props.isOpen);
const showUserMenu = ref(false);

watch(
  () => props.isOpen,
  (newVal) => {
    localIsOpen.value = newVal;
    if (!newVal) {
      showUserMenu.value = false;
    }
  }
);

const toggleSidebar = () => {
  localIsOpen.value = !localIsOpen.value;
  if (!localIsOpen.value) {
    showUserMenu.value = false;
  }
  emit('toggle', localIsOpen.value);
};

const onSearchClick = () => {
  emit('open-search');
};

const onNotificationClick = () => {
  emit('open-notification');
};

const onDetailProfile = () => {
  showUserMenu.value = false;
  router.push('/profile'); // Sesuaikan dengan route halaman profile Anda
};

const authStore = useAuthStore();
const handleLogout = () => {
  authStore.signOut();
};
</script>

<style scoped>
.sidebar-notification-badge {
  background-color: var(--color-red-500);
  color: white;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sidebar-module {
  height: 100vh;
  width: 317px;
  border-right: 1px solid var(--color-grey-200);
  transition: width 0.3s ease;
}

.sidebar-module.is-closed {
  width: 72px;
}

.sidebar-header {
  min-height: 72px;
}

.logo-container {
  margin-left: 14px;
}

.brand-logo {
  max-height: 36px;
  object-fit: contain;
  display: block;
}

.header-actions .action-btn {
  background: transparent;
  border: none;
  box-shadow: none;
  height: 36px;
  width: 36px;
  border-radius: var(--radius-container);
  cursor: pointer;
  transition: all 0.2s ease;
  color: var(--color-grey-500);
}

.header-actions .action-btn .icon-svg {
  color: var(--color-grey-500);
  transition: color 0.2s ease;
}

.header-actions .action-btn:hover {
  background-color: var(--color-grey-100);
}

.header-actions .action-btn:hover .icon-svg {
  color: var(--color-primary-800);
}

.sidebar-content {
  overflow-y: auto;
  flex-grow: 1;
}

.sidebar-content::-webkit-scrollbar {
  width: 4px;
}

.sidebar-content::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.1);
  border-radius: var(--radius-control);
}

/* Tambahkan position: relative agar popover terikat pada footer */
.sidebar-footer {
  position: relative;
}

.notification-card {
  border: 1px solid var(--color-grey-200);
  border-radius: 20px;
  color: var(--color-grey-500);
  cursor: pointer;
}

.user-profile-card {
  border: 1px solid var(--color-grey-200);
  border-radius: var(--radius-large);
  cursor: pointer;
  transition: background-color 0.2s;
  user-select: none;
}

.user-profile-card:hover {
  background-color: var(--color-grey-50);
}

.arrow-icon {
  transition: transform 0.2s ease;
}

.arrow-icon.is-rotated {
  transform: rotate(180deg);
}

.avatar-wrapper {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.status-indicator {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  background-color: var(--color-green-500);
  border: 2px solid var(--color-white-100);
  border-radius: 50%;
}

.line-height-tight {
  line-height: 1.2;
}

.user-role {
  font-size: var(--font-size-c3);
}

/* Positioning Popover tepat di atas user-profile-card */
.user-popover-container {
  position: absolute;
  bottom: 72px; /* Sesuaikan tinggi card + padding footer */
  left: 16px;
  right: 16px;
  z-index: 20;
}

.user-popover {
  border-radius: var(--radius-large);
  border: 1px solid var(--color-grey-200);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  padding: 6px;
}

.popover-item {
  padding: 8px 12px;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}

.popover-item:hover {
  background-color: var(--color-grey-100);
}

.logout-item:hover {
  background-color: #fff5f5;
}

/* Closed State Overrides */
.is-closed .sidebar-header {
  justify-content: center;
  padding: 1rem 0.5rem;
}

.is-closed .header-actions {
  width: 100%;
  justify-content: center;
}

.is-closed .sidebar-content {
  padding-left: 8px !important;
  padding-right: 8px !important;
}

.is-closed .user-profile-card {
  padding: 0.5rem;
  border-color: transparent;
}
</style>
