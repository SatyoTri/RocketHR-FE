<template>
  <aside
    class="sidebar-module flex flex-col"
    :class="{ 'is-closed': !localIsOpen }"
  >
    <!-- Brand & Header Actions (Search + Collapse) -->
    <header class="sidebar-header flex items-center justify-between px-4 py-4">
      <RouterLink
        v-if="localIsOpen"
        to="/"
        class="brand-link flex items-center gap-2.5 min-w-0"
      >
        <div class="brand-mark flex items-center justify-center shrink-0">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M4 13.5C6.5 10.5 9.5 10.5 12 13C14.5 15.5 17.5 15.5 20 12.5"
              stroke="#F5A623"
              stroke-width="2.4"
              stroke-linecap="round"
            />
            <path
              d="M4 9.5C6.5 6.5 9.5 6.5 12 9C14.5 11.5 17.5 11.5 20 8.5"
              stroke="#FFFFFF"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-opacity="0.92"
            />
          </svg>
        </div>
        <div class="min-w-0">
          <p class="brand-name truncate">RocketHR</p>
          <p class="brand-module truncate">
            {{ moduleTitle || 'HR Portal' }}
          </p>
        </div>
      </RouterLink>

      <div class="header-actions flex items-center gap-1">
        <button
          v-if="localIsOpen"
          type="button"
          class="action-btn flex items-center justify-center"
          title="Quick Search"
          @click="onSearchClick"
        >
          <Search width="17" height="17" />
        </button>

        <button
          type="button"
          class="action-btn flex items-center justify-center"
          @click="toggleSidebar"
          :title="localIsOpen ? 'Collapse Sidebar' : 'Expand Sidebar'"
        >
          <SidebarCollapse
            :class="{ 'is-collapsed': !localIsOpen }"
            width="18"
            height="18"
            class="icon-svg"
          />
        </button>
      </div>
    </header>

    <!-- Compact Search Icon when Collapsed -->
    <div v-if="!localIsOpen" class="px-3 pb-2 flex justify-center">
      <button
        type="button"
        class="action-btn flex items-center justify-center"
        title="Quick Search"
        @click="onSearchClick"
      >
        <Search width="17" height="17" />
      </button>
    </div>

    <!-- Navigation Tree -->
    <nav class="sidebar-content flex-1 overflow-y-auto px-3 py-2">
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
    <footer class="sidebar-footer px-3 pb-3.5 pt-3">
      <button
        v-if="localIsOpen"
        type="button"
        class="notification-card mb-2.5 flex w-full items-center justify-between px-3 py-2.5"
        @click="onNotificationClick"
      >
        <span class="flex items-center gap-2.5">
          <Bell width="16" height="16" class="text-ink-primary" />
          <span class="text-xs font-semibold text-ink-primary">Notification</span>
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
        :class="localIsOpen ? 'gap-2.5 p-2' : 'justify-center p-1.5'"
        @click="showUserMenu = !showUserMenu"
      >
        <div class="avatar-wrapper relative shrink-0">
          <div class="avatar-initials flex items-center justify-center">
            {{ userInitials }}
          </div>
          <span class="status-indicator"></span>
        </div>

        <div v-if="localIsOpen" class="min-w-0 flex-1">
          <p class="truncate text-xs font-bold text-ink-primary">
            {{ employeeName }}
          </p>
          <p class="truncate text-[11px] text-ink-muted">
            {{ jobTitle }}
          </p>
        </div>

        <NavArrowDown
          v-if="localIsOpen"
          width="15"
          height="15"
          class="arrow-icon shrink-0 text-ink-muted"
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
  return userStore.user?.jobTitle?.name || 'Staff · HR Portal';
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
  width: 256px;
  flex-shrink: 0;
  background: var(--color-sidebar-bg);
  border-right: 1px solid var(--color-sidebar-border);
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  color: var(--color-sidebar-ink);
}

.sidebar-module.is-closed {
  width: 74px;
}

.sidebar-header {
  min-height: 68px;
  border-bottom: 1px solid transparent;
}

.brand-link {
  text-decoration: none;
}

.brand-mark {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(145deg, #002b5b 0%, #003e80 100%);
  box-shadow: 0 4px 10px -3px rgba(0, 43, 91, 0.35);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--color-brand-primary);
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.brand-module {
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--color-brand-action);
  line-height: 1.2;
  margin-top: 1px;
}

.action-btn {
  height: 32px;
  width: 32px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--color-ink-muted);
  cursor: pointer;
  transition: all 0.15s ease;
}

.action-btn:hover {
  background: var(--color-surface-subtle);
  color: var(--color-brand-primary);
}

.icon-svg.is-collapsed {
  transform: rotate(180deg);
}

.sidebar-content::-webkit-scrollbar {
  width: 4px;
}

.sidebar-content::-webkit-scrollbar-thumb {
  background-color: var(--color-border-strong);
  border-radius: 9999px;
}

.sidebar-footer {
  position: relative;
  border-top: 1px solid var(--color-border);
}

.notification-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 11px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.notification-card:hover {
  background: var(--color-surface-hover);
  border-color: var(--color-brand-border);
}

.sidebar-notification-badge {
  background: #b45309;
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  line-height: 1;
}

.user-profile-card {
  background: var(--color-sidebar-elevated);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.user-profile-card:hover {
  background: var(--color-brand-soft);
  border-color: var(--color-brand-border);
}

.avatar-wrapper {
  width: 36px;
  height: 36px;
}

.avatar-initials {
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  background: var(--color-brand-primary);
  border: 2px solid var(--color-brand-accent);
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.status-indicator {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  background-color: #16a34a;
  border: 2px solid #ffffff;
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
  bottom: 74px;
  left: 12px;
  right: 12px;
  z-index: 30;
}

.user-popover {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  box-shadow: var(--shadow-popover);
  padding: 6px;
}

.popover-item {
  background: transparent;
  border: none;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-ink-secondary);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.popover-item:hover {
  background: var(--color-surface-subtle);
  color: var(--color-ink-primary);
}

.popover-divider {
  height: 1px;
  background: var(--color-border);
}

.logout-item {
  color: var(--color-semantic-danger);
}

.logout-item:hover {
  background: var(--color-semantic-danger-soft);
  color: var(--color-semantic-danger-ink);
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
