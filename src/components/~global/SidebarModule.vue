<template>
  <aside
    class="sidebar-module has-background-white is-flex is-flex-direction-column"
    :class="{ 'is-closed': !localIsOpen }"
  >
    <div
      class="sidebar-header p-4 is-flex is-align-items-center is-justify-content-space-between"
    >
      <RouterLink v-if="localIsOpen" to="/" class="logo-container">
        <img
          src="../../assets/mtf-logo 1.png"
          alt="Mandiri Tunas Finance"
          class="brand-logo"
        />
      </RouterLink>
      <button
        class="button is-white is-small toggle-btn"
        @click="toggleSidebar"
        title="Toggle Sidebar"
      >
        <span class="icon">
          <SidebarCollapse :class="{ 'is-collapsed': !localIsOpen }" />
        </span>
      </button>
    </div>

    <div class="sidebar-search px-4 pb-3" v-if="localIsOpen">
      <div class="control has-icons-left search-box-container">
        <input
          class="input is-small search-input"
          type="text"
          placeholder="Search..."
        />
        <span class="icon is-small is-left">
          <i class="fas fa-search has-text-grey"></i>
        </span>
      </div>
    </div>

    <div class="sidebar-content px-0.5 py-2">
      <ul class="menu-list">
        <SidebarTree
          v-for="item in items"
          :key="item.to || item.label"
          :item="item"
          :is-sidebar-open="localIsOpen"
        />
      </ul>
    </div>

    <div class="sidebar-footer p-4">
      <div
        class="user-popover-container mb-2"
        v-if="localIsOpen && showUserMenu"
      >
        <div class="user-popover has-background-white">
          <ul class="menu-list is-size-7">
            <li>
              <a
                class="is-active-item has-text-grey-dark has-text-weight-medium"
                >Detail Profile</a
              >
            </li>
          </ul>
        </div>
      </div>

      <div
        class="user-profile-card is-flex is-align-items-center p-2"
        @click="showUserMenu = !showUserMenu"
        :class="{ 'is-justify-content-center': !localIsOpen }"
      >
        <div class="avatar-wrapper is-relative">
          <img
            src="https://ui-avatars.com/api/?name=Ujang+Maman&background=random"
            alt="User Avatar"
            class="avatar"
          />
          <span class="status-indicator"></span>
        </div>

        <div class="user-details ml-3 is-flex-grow-1" v-if="localIsOpen">
          <p
            class="has-text-weight-bold has-text-grey-dark is-size-7 mb-0 line-height-tight"
          >
            Ujang Maman
          </p>
          <p
            class="has-text-grey is-size-7 line-height-tight"
            style="font-size: 0.65rem !important"
          >
            Staff Keuangan
          </p>
        </div>

        <span class="icon is-small has-text-grey" v-if="localIsOpen">
          <i class="fas fa-chevron-down is-size-7"></i>
        </span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { Component, ref } from 'vue';
import type { ModuleMenuItem } from '@/config/modules';
import SidebarTree from './SidebarTree.vue';
import { SidebarCollapse } from '@iconoir/vue';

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

// Menggunakan local state agar sidebar bisa membuka/menutup dirinya sendiri
const localIsOpen = ref(props.isOpen);
const showUserMenu = ref(false);

const toggleSidebar = () => {
  localIsOpen.value = !localIsOpen.value;
  emit('toggle', localIsOpen.value); // Tetap emit jika parent membutuhkan datanya
};
</script>

<style scoped>
/* Core Sidebar Styles */
.sidebar-module {
  width: 317px;
  height: 100vh;
  border-right: 1px solid rgba(0, 0, 0, 0.06);
  transition: width 0.3s ease;
}

.sidebar-module.is-closed {
  width: 72px;
}

/* Header & Toggle */
.sidebar-header {
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
  margin-bottom: 12px;
  min-height: 64px;
}

.brand-logo {
  max-height: 32px;
  object-fit: contain;
}

.toggle-btn {
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  color: #a0aec0;
}

/* Search Bar (Dengan Border Box) */
/* Search Bar */
.sidebar-search {
  border-bottom: 1px solid #edf2f7;
  padding-bottom: 12px !important;
  margin-bottom: 8px;
}

.search-box-container {
  border: 1px solid #a0aec0;
  border-radius: 8px;
  background-color: #ffffff;
  overflow: hidden;
}

.search-input {
  border: none;
  box-shadow: none;
  font-size: 0.85rem;
  padding-left: 2.25em;
  background-color: transparent;
}

.search-input:focus {
  outline: none;
  box-shadow: none;
}

.search-input::placeholder {
  color: #a0aec0;
}

/* Sidebar Content & Scrollbar */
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

/* Menu Items (Diubah menjadi warna Grey) */
:deep(.menu-list a) {
  border-radius: 8px;
  padding: 0.65em 0.75em;
  color: #808080; /* Warna dasar grey */
  display: flex;
  align-items: center;
  margin-bottom: 0.25rem;
  transition: all 0.2s;
}

.toggle-btn .is-collapsed {
  transform: rotate(180deg);
}

:deep(.menu-list a:hover) {
  background-color: #f7fafc;
  color: #4a5568; /* Grey sedikit lebih gelap saat hover */
}

:deep(.menu-list a.is-active),
:deep(.menu-list a.router-link-active) {
  background-color: #f0f4f8;
  color: #4a5568 !important; /* Grey dominan saat aktif */
  font-weight: 500;
}

/* User Profile Footer */
.sidebar-footer {
  border-top: 1px solid rgba(0, 0, 0, 0.04);
  position: relative;
}

.user-profile-card {
  border: 1px solid #edf2f7;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.user-profile-card:hover {
  background-color: #f7fafc;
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
  border: 1px solid #e2e8f0;
}

.status-indicator {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  background-color: #48c774;
  border: 2px solid #ffffff;
  border-radius: 50%;
}

.line-height-tight {
  line-height: 1.2;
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
  border: 1px solid #edf2f7;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  padding: 8px;
}

.user-popover a {
  border-radius: 6px;
  padding: 8px 12px;
}

.user-popover a.is-active-item {
  background-color: #f8f9fa;
}

.user-popover a.logout-item {
  background-color: #fff5f5;
}

.user-popover a.logout-item:hover {
  background-color: #fed7d7;
}

/* Closed State Overrides */
.is-closed .sidebar-header {
  justify-content: center;
  padding: 1rem 0.5rem;
}

.is-closed .user-profile-card {
  padding: 0.5rem;
  border-color: transparent;
}
</style>
