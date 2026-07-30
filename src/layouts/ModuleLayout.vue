<template>
  <div class="module-layout">
    <NavbarModule @toggle-sidebar="toggleSidebar" />

    <div class="module-body">
      <SidebarModule
        :module-title="moduleConfig?.title ?? 'Module'"
        :module-icon="moduleConfig?.icon ?? 'fas fa-th'"
        :items="accessibleSidebar"
        :is-open="isSidebarOpen"
      />

      <main class="module-content">
        <div v-if="userStore.loadingPermission" class="permission-loading">
          <span class="icon is-large">
            <i class="fas fa-spinner fa-spin fa-2x"></i>
          </span>
        </div>

        <router-view v-else />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';

import NavbarModule from '@/components/~global/NavbarModule.vue';
import SidebarModule from '@/components/~global/SidebarModule.vue';

import { getModuleByKey, ModuleMenuItem } from '@/config/modules';
import { useUserStore } from '@/stores/user/user-store';

const userStore = useUserStore();
const route = useRoute();

const moduleConfig = computed(() => {
  const key = route.meta.moduleKey as string | undefined;
  return key ? getModuleByKey(key) : undefined;
});

const filterMenyByPermission = (items: ModuleMenuItem[]) : ModuleMenuItem[] => {
  return items
    .filter((item) => !item.permission || userStore.hasPermission(item.permission))
    .map((item) => {
      if (item.children && item.children.length > 0) {
        return {
          ...item,
          children: filterMenyByPermission(item.children),
        };
      }
      return item;
    })
    .filter((item) => {
      if (item.children && !item.to) {
        return item.children.length > 0;
      }
      
      return true;
    });
}

const accessibleSidebar = computed(() => {
  console.log('=== DEBUG SIDEBAR ===');
  console.log('1. Current Route Meta moduleKey:', route.meta.moduleKey);
  console.log('2. Module Config Result:', moduleConfig.value);
  console.log('3. Raw Sidebar Data:', moduleConfig.value?.sidebar);
  if (!moduleConfig.value?.sidebar) return [];
  return filterMenyByPermission(moduleConfig.value.sidebar);
});

const isSidebarOpen = ref(true);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};
</script>

<style scoped>
.module-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.module-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.module-content {
  flex: 1;
  overflow-y: auto;
  padding: 28px 32px;
  min-height: calc(100vh - 52px);
}

.permission-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #aaa;
}
</style>
