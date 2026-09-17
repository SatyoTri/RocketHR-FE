<template>
  <aside
    class="menu sidebar-module has-background-white-bis is-flex is-flex-direction-column"
    :class="{ 'is-closed': !isOpen }"
  >
    <div class="p-3 sidebar-header">
      <RouterLink
        to="/"
        class="is-flex is-align-items-center has-text-black back-link transition-all"
        title="Back to Menu"
      >
        <span class="icon is-small">
          <i class="fas fa-arrow-left"></i>
        </span>
        <span
          class="ml-2 nav-item-label is-size-7 has-text-weight-medium has-text-black"
        >
          BACK TO MENU
        </span>
      </RouterLink>
    </div>

    <div class="sidebar-content">
      <ul>
        <SidebarTree
          v-for="item in items"
          :key="item.to || item.label"
          :item="item"
          :is-sidebar-open="isOpen"
        />
      </ul>
    </div>
  </aside>
</template>

<script setup lang="ts">
import type { ModuleMenuItem } from '@/config/modules';
import SidebarTree from './SidebarTree.vue';

interface Props {
  moduleTitle: string;
  moduleIcon: string;
  items: ModuleMenuItem[];
  isOpen?: boolean;
}

withDefaults(defineProps<Props>(), {
  isOpen: true,
});
</script>

<style scoped>
.sidebar-module {
  width: 220px;
  height: 100vh;
  border-right: 1px solid rgba(0, 0, 0, 0.05);
}

.sidebar-header {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  margin-bottom: 8px;
  flex-shrink: 0;
}

.sidebar-content {
  overflow-y: auto;
  flex-grow: 1;
}

.menu-item-link {
  border-radius: 6px;
  margin: 0 4px;
  border-left: 3px solid transparent;
}

.menu-item-link:hover {
  background-color: rgba(0, 0, 0, 0.04);
}

.back-link:hover {
  opacity: 0.6;
}

.menu-item-link.is-active {
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  color: #000000 !important;
  font-weight: 600 !important;
  transform: none;
}

.is-closed {
  width: 64px;
}

.is-closed .nav-item-label {
  display: none;
}

.is-closed .is-flex {
  justify-content: center;
}

.is-closed .menu-item-link {
  margin: 0;
  padding-left: 0;
  padding-right: 0;
}

.is-closed .icon {
  margin: 0 !important;
}
</style>
