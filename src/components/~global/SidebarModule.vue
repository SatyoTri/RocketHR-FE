<template>
  <aside
    class="sidebar-module flex flex-col"
    :class="{ 'is-closed': !localIsOpen }"
  >
    <!-- Brand & Collapse Header -->
    <header class="sidebar-header flex items-center justify-between px-4 py-4">
      <RouterLink
        v-if="localIsOpen"
        to="/"
        class="brand-link flex items-center gap-3 min-w-0"
      >
        <div class="brand-mark flex items-center justify-center shrink-0">
          <i class="fas fa-rocket text-sm text-white"></i>
        </div>
        <div class="min-w-0">
          <p class="brand-name truncate">RocketHR</p>
          <p class="brand-module truncate">
            {{ moduleTitle || 'Workspace' }}
          </p>
        </div>
      </RouterLink>

      <div class="header-actions flex items-center gap-1">
        <button
          class="action-btn flex items-center justify-center"
          @click="toggleSidebar"
          :title="localIsOpen ? 'Collapse Sidebar' : 'Expand Sidebar'"
        >
          <SidebarCollapse
            :class="{ 'is-collapsed': !localIsOpen }"
            width="20"
            height="20"
            class="icon-svg"
          />
        </button>
      </div>
    </header>

    <!-- Quick Command Search Trigger -->
    <div class="px-3 pb-3">
      <button
        type="button"
        class="search-trigger flex w-full items-center"
        :class="localIsOpen ? 'justify-between px-3 py-2' : 'justify-center p-2.5'"
        title="Global Search"
        @click="onSearchClick"
      >
        <span class="flex items-center gap-2.5 min-w-0">
          <Search width="16" height="16" class="shrink-0 text-slate-400" />
          <span v-if="localIsOpen" class="truncate text-xs text-slate-400">
            Quick search...
          </span>
        </span>
        <kbd v-if="localIsOpen" class="search-kbd">⌘K</kbd>
      </button>
    </div>

    <!-- Navigation Tree -->
    <nav class="sidebar-content flex-1 overflow-y-auto px-3 py-1">
      <p v-if="localIsOpen" class="nav-section-label px-2.5 pb-2">
        Navigation
      </p>
      <ul class="space-y-1">
        <SidebarTree
          v-for="item in items"
          :key="item.to || item.label"
          :item="item"
          :is-sidebar-open="localIsOpen"
        />
      </ul>
    </nav>

    <!-- Footer: Notifications & User Profile -->
    <footer class="sidebar-footer px-3 pb-3 pt-2">
      <button
        v-if="localIsOpen"
        type="button"
        class="notification-card mb-2.5 flex w-full items-center justify-between px-3 py-2"
        @click="onNotificationClick"
      >
        <span class="flex items-center gap-2.5">
          <Bell width="17" height="17" class="text-slate-300" />
          <span class="text-xs font-medium text-slate-200">Notifications</span>
        </span>

        <span
          v-if="notificationStore.unreadCount > 0"
          class="sidebar-notification-badge"
        >
          {{
            notificationStore.unreadCount > 99
              ? '99+'
              : notificationStore.unreadCount
          }}
        </span>
      </button>

      <!-- User Popover -->
      <Transition name="popover-fade">
        <div
          v-if="localIsOpen && showUserMenu"
          class="user-popover-container"
        >
          <div class="user-popover">
            <button
              type="button"
              class="popover-item flex w-full items-center gap-2.5"
              @click="onDetailProfile"
            >
              <User width="16" height="16" />
              <span>Detail Profile</span>
            </button>
            <div class="popover-divider my-1"></div>
            <button
              type="button"
              class="popover-item logout-item flex w-full items-center gap-2.5"
              @click="handleLogout"
            >
              <LogOut width="16" height="16" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </Transition>

      <!-- User Profile Card -->
      <button
        type="button"
        class="user-profile-card flex w-full items-center text-left"
        :class="localIsOpen ? 'gap-3 p-2' : 'justify-center p-1.5'"
        @click="showUserMenu = !showUserMenu"
      >
        <div class="avatar-wrapper relative shrink-0">
          <div class="avatar-initials flex items-center justify-center">
            {{ userInitials }}
          </div>
          <span class="status-indicator"></span>
        </div>

        <div v-if="localIsOpen" class="min-w-0 flex-1">
          <p class="truncate text-xs font-semibold text-white">
            {{ employeeName }}
          </p>
          <p class="truncate text-[11px] text-slate-400">
            {{ jobTitle }}
          </p>
        </div>

        <NavArrowDown
          v-if="localIsOpen"
          width="15"
          height="15"
          class="arrow-icon shrink-0 text-slate-400"
          :class="{ 'is-rotated': showUserMenu }"
        />
      </button>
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
  router.push('/profile');
};

const authStore = useAuthStore();
const handleLogout = () => {
  authStore.signOut();
};
</script>

<style scoped>
.sidebar-module {
  height: 100vh;
  width: 272px;
  flex-shrink: 0;
  background: linear-gradient(180deg, #0b1120 0%, #0f172a 55%, #131c33 100%);
  border-right: 1px solid var(--color-sidebar-border);
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  color: var(--color-sidebar-ink);
}

.sidebar-module.is-closed {
  width: 76px;
}

.sidebar-header {
  min-height: 70px;
}

.brand-link {
  text-decoration: none;
}

.brand-mark {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  box-shadow: 0 6px 16px -4px rgba(99, 102, 241, 0.55);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.brand-module {
  font-size: 0.7rem;
  font-weight: 500;
  color: #94a3b8;
  line-height: 1.2;
  margin-top: 2px;
}

.action-btn {
  height: 34px;
  width: 34px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.15s ease;
}

.action-btn:hover {
  background: rgba(148, 163, 184, 0.12);
  color: #ffffff;
}

.icon-svg.is-collapsed {
  transform: rotate(180deg);
}

.search-trigger {
  background: rgba(30, 41, 59, 0.75);
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.search-trigger:hover {
  background: rgba(30, 41, 59, 1);
  border-color: rgba(99, 102, 241, 0.45);
}

.search-kbd {
  font-family: var(--font-sans);
  font-size: 0.65rem;
  font-weight: 600;
  color: #94a3b8;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 5px;
  padding: 1px 6px;
}

.nav-section-label {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
}

.sidebar-content::-webkit-scrollbar {
  width: 4px;
}

.sidebar-content::-webkit-scrollbar-thumb {
  background-color: rgba(148, 163, 184, 0.22);
  border-radius: 9999px;
}

.sidebar-footer {
  position: relative;
  border-top: 1px solid var(--color-sidebar-border);
}

.notification-card {
  background: rgba(30, 41, 59, 0.55);
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.notification-card:hover {
  background: rgba(30, 41, 59, 0.95);
  border-color: rgba(99, 102, 241, 0.4);
}

.sidebar-notification-badge {
  background: linear-gradient(135deg, #f43f5e 0%, #e11d48 100%);
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 9999px;
  line-height: 1.2;
}

.user-profile-card {
  background: rgba(30, 41, 59, 0.45);
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.user-profile-card:hover {
  background: rgba(30, 41, 59, 0.9);
  border-color: rgba(148, 163, 184, 0.28);
}

.avatar-wrapper {
  width: 36px;
  height: 36px;
}

.avatar-initials {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.status-indicator {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 10px;
  height: 10px;
  background-color: #10b981;
  border: 2px solid #0f172a;
  border-radius: 9999px;
}

.arrow-icon {
  transition: transform 0.2s ease;
}

.arrow-icon.is-rotated {
  transform: rotate(180deg);
}

.user-popover-container {
  position: absolute;
  bottom: 72px;
  left: 12px;
  right: 12px;
  z-index: 30;
}

.user-popover {
  background: #1e293b;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 12px;
  box-shadow: var(--shadow-modal);
  padding: 6px;
}

.popover-item {
  background: transparent;
  border: none;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #e2e8f0;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.popover-item:hover {
  background: rgba(148, 163, 184, 0.14);
  color: #ffffff;
}

.popover-divider {
  height: 1px;
  background: rgba(148, 163, 184, 0.15);
}

.logout-item {
  color: #fda4af;
}

.logout-item:hover {
  background: rgba(225, 29, 72, 0.16);
  color: #fecdd3;
}

.popover-fade-enter-active,
.popover-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.popover-fade-enter-from,
.popover-fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

.is-closed .sidebar-header {
  justify-content: center;
  padding: 1rem 0.5rem;
}

.is-closed .user-profile-card {
  background: transparent;
  border-color: transparent;
}
</style>
