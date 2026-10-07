<template>
  <aside
    class="sidebar-module has-background-white is-flex is-flex-direction-column"
    :class="{ 'is-closed': !localIsOpen }"
  >
    <!-- Header -->
    <header
      class="sidebar-header is-flex is-align-items-center is-justify-content-space-between px-4 py-3"
    >
      <!-- Tambahkan is-flex is-align-items-center di sini -->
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
        <button
          v-if="localIsOpen"
          class="button is-ghost is-small p-1 mr-1 is-flex is-align-items-center"
        >
          <Search class="has-text-grey" width="20" height="20" />
        </button>
        <button
          class="button is-ghost is-small toggle-btn p-1 is-flex is-align-items-center"
          @click="toggleSidebar"
          title="Toggle Sidebar"
        >
          <span
            class="icon is-flex is-align-items-center is-justify-content-center"
          >
            <SidebarCollapse
              :class="{ 'is-collapsed': !localIsOpen }"
              width="22"
              height="22"
              class="has-text-grey"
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
      <!-- Notification Card -->
      <div
        v-if="localIsOpen"
        class="notification-card mb-3 p-2 is-flex is-align-items-center"
      >
        <span class="icon mr-2">
          <Bell width="18" height="18" />
        </span>
        <span class="is-size-7">Notification</span>
      </div>

      <!-- User Menu Popover -->
      <div
        v-if="localIsOpen && showUserMenu"
        class="user-popover-container mb-2"
      >
        <div class="user-popover has-background-white">
          <ul class="menu-list is-size-7">
            <li>
              <a
                class="is-active-item has-text-grey-dark has-text-weight-medium"
              >
                Detail Profile
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- User Profile Card -->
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
            Ujang Maman
          </p>
          <p class="user-role has-text-grey line-height-tight">
            Staff Keuangan
          </p>
        </div>

        <span v-if="localIsOpen" class="icon is-small has-text-grey">
          <NavArrowDown width="16" height="16" />
        </span>
      </div>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import { Component, ref } from 'vue';
import type { ModuleMenuItem } from '@/config/modules';
import SidebarTree from './SidebarTree.vue';
import { SidebarCollapse, Search, Bell, NavArrowDown } from '@iconoir/vue';

interface Props {
  moduleTitle?: string;
  moduleIcon?: Component;
  items: ModuleMenuItem[];
  isOpen?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isOpen: true,
});

const emit = defineEmits(['toggle']);

const localIsOpen = ref(props.isOpen);
const showUserMenu = ref(false);

const toggleSidebar = () => {
  localIsOpen.value = !localIsOpen.value;
  emit('toggle', localIsOpen.value);
};
</script>

<style scoped>
.sidebar-module {
  height: 100vh;
  width: 317px;
  border-right: 1px solid #e5e7eb;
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

.toggle-btn {
  color: #9ca3af;
  cursor: pointer;
  transition: color 0.2s;
}

.toggle-btn:hover {
  color: #4b5563;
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
  border-radius: 4px;
}

.header-actions .button {
  background: transparent;
  border: none;
  box-shadow: none; /* Hilangkan default shadow dari bulma jika ada */
  height: 32px; /* Samakan tingginya dengan logo */
  width: 32px;
  justify-content: center;
}

.notification-card {
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  color: #6b7280;
  cursor: pointer;
}

.user-profile-card {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.user-profile-card:hover {
  background-color: #f9fafb;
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
  background-color: #10b981;
  border: 2px solid #ffffff;
  border-radius: 50%;
}

.line-height-tight {
  line-height: 1.2;
}

.user-role {
  font-size: 0.65rem;
}

.user-popover-container {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 16px;
  right: 16px;
  z-index: 10;
}

.user-popover {
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  padding: 8px;
}

/* Closed State Overrides */
.is-closed .sidebar-header {
  justify-content: center;
  padding: 1rem 0.5rem;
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
