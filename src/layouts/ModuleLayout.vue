<template>
  <div
    class="module-layout"
    :class="{ 'report-builder-layout': isReportBuilder }"
  >
    <div class="module-body">
      <ReportBuilderSidebar v-if="isReportBuilder" :is-open="isSidebarOpen" />

      <SidebarModule
        v-else
        :module-title="moduleConfig?.title ?? 'Module'"
        :module-icon="moduleConfig?.icon"
        :items="accessibleSidebar"
        :is-open="isSidebarOpen"
      />

      <div class="content-wrapper">
        <NavbarModule />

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
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

import SidebarModule from '@/components/~global/SidebarModule.vue';
import { getModuleByKey, ModuleMenuItem } from '@/config/modules';
import { useUserStore } from '@/stores/user/user-store';
import ReportBuilderSidebar from '@/components/report/report-builder/ReportBuilderSidebar.vue';
import NavbarModule from '@/components/~global/NavbarModule.vue';

const userStore = useUserStore();
const route = useRoute();

const moduleConfig = computed(() => {
  const key = route.meta.moduleKey as string | undefined;
  return key ? getModuleByKey(key) : undefined;
});

const isReportBuilder = computed(() => {
  return route.meta.reportBuilder === true;
});

const filterMenyByPermission = (items: ModuleMenuItem[]): ModuleMenuItem[] => {
  return items
    .filter(
      (item) => !item.permission || userStore.hasPermission(item.permission)
    )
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
};

const dynamicSidebar = ref<ModuleMenuItem[]>([]);

const loadDynamicSidebar = async () => {
  dynamicSidebar.value = [];

  if (!moduleConfig.value?.loadSidebar) {
    return;
  }

  dynamicSidebar.value = await moduleConfig.value.loadSidebar();
};

const accessibleSidebar = computed(() => {
  const items = [
    ...(moduleConfig.value?.sidebar ?? []),
    ...dynamicSidebar.value,
  ];

  return filterMenyByPermission(items);
});

watch(
  () => moduleConfig.value?.key,
  () => {
    loadDynamicSidebar();
  },
  { immediate: true }
);

const isSidebarOpen = ref(true);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};
</script>

<style scoped>
.module-layout {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f9f9f9;
  overflow: hidden;
}

.module-body {
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

/* Wrapper Baru untuk menampung Nav & Main berdampingan dengan Sidebar */
.content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border-top-left-radius: 12px; /* Opsional: memberikan kesan terpisah dari sidebar spt di gambar */
}

.module-content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  padding: 5px 30px; /* Disesuaikan paddingnya dengan Navbar */
}

.report-builder-layout .module-content {
  padding: 0;
  overflow: hidden;
}

.report-builder-layout .module-body {
  min-height: 0;
  overflow: hidden;
}

.permission-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #aaa;
}
</style>
