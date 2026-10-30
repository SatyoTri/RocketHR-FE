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
        @toggle="toggleSidebar"
        @open-search="openSearchModal"
        @open-notification="isNotificationOpen = true"
      />

      <NotificationBell
        :is-open="isNotificationOpen"
        @close="isNotificationOpen = false"
      />

      <div class="content-wrapper" :class="viewTypeClass">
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

    <Transition name="fade">
      <div
        v-if="isSearchOpen"
        class="search-overlay"
        @click.self="closeSearchModal"
      >
        <div class="search-modal-card">
          <div class="search-input-wrapper">
            <Search class="search-icon" width="20" height="20" />
            <input
              ref="searchInputRef"
              v-model="searchInput"
              type="text"
              placeholder="Search..."
              class="search-input"
              @keyup.enter="executeSearch"
              @keyup.esc="closeSearchModal"
            />
          </div>
          <button
            class="close-btn"
            @click="closeSearchModal"
            title="Close Search"
          >
            <Xmark width="20" height="20" />
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Search, Xmark } from '@iconoir/vue';

import SidebarModule from '@/components/~global/SidebarModule.vue';
import { getModuleByKey, ModuleMenuItem } from '@/config/modules';
import { useUserStore } from '@/stores/user/user-store';
import ReportBuilderSidebar from '@/components/report/report-builder/ReportBuilderSidebar.vue';
import NavbarModule from '@/components/~global/NavbarModule.vue';
import NotificationBell from '@/components/~global/NotificationBell.vue';

const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

const moduleConfig = computed(() => {
  const key = route.meta.moduleKey as string | undefined;
  return key ? getModuleByKey(key) : undefined;
});

const isReportBuilder = computed(() => {
  return route.meta.reportBuilder === true;
});

const isNotificationOpen = ref(false);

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

// Script setup
const viewTypeClass = computed(() => {
  const type = route.meta.viewType as string | undefined;
  return type ? `view-${type}` : 'view-default';
});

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

const toggleSidebar = (val?: boolean) => {
  if (typeof val === 'boolean') {
    isSidebarOpen.value = val;
  } else {
    isSidebarOpen.value = !isSidebarOpen.value;
  }
};

/* Search State & Navigation Logic */
const isSearchOpen = ref(false);
const searchInput = ref('');
const searchInputRef = ref<HTMLInputElement | null>(null);

const openSearchModal = () => {
  // Samakan nilai input awal dengan query parameter jika sedang berada di halaman pencarian
  if (route.query.q) {
    searchInput.value = route.query.q as string;
  }
  isSearchOpen.value = true;
  nextTick(() => {
    searchInputRef.value?.focus();
  });
};

const closeSearchModal = () => {
  isSearchOpen.value = false;
};

// Mengarahkan langsung ke halaman Global Search Result dengan query parameter ?q=
const executeSearch = () => {
  const query = searchInput.value.trim();
  if (query) {
    closeSearchModal();
    router.push({
      name: 'global-search', // Ganti dengan path atau name route halaman Search Result Anda (misal: '/search' atau '/global-search')
      query: { q: query },
    });
  }
};
</script>

<style scoped>
.module-layout {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border-top-left-radius: 12px;
  transition: background-color 0.25s ease-in-out;
}

.module-content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  padding: 5px 30px;
}

.content-wrapper.view-detail {
  background-color: #ffffff;
}

.content-wrapper.view-detail :deep(.navbar-module),
.content-wrapper.view-detail :deep(nav) {
  background-color: #ffffff;
}

.content-wrapper.view-table {
  background-color: #f8fafc;
}

.content-wrapper.view-table :deep(.navbar-module),
.content-wrapper.view-table :deep(nav) {
  background-color: #f8fafc;
}

.content-wrapper.view-default {
  background-color: #f9f9f9;
}
.module-body {
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border-top-left-radius: 12px;
}

.module-content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  padding: 5px 30px;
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

/* Floating Search Popup Overlay */
.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(2px);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 80px;
}

.search-modal-card {
  width: 90%;
  max-width: 650px;
  background: #ffffff;
  border-radius: 20px;
  padding: 16px 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  flex: 1;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 6px 12px;
  background: #ffffff;
}

.search-icon {
  color: #6b7280;
  margin-right: 8px;
  flex-shrink: 0;
}

.search-input {
  width: 100%;
  border: none;
  outline: none;
  font-size: 0.95rem;
  color: #1f2937;
  background: transparent;
}

.close-btn {
  background: transparent;
  border: none;
  color: #6b7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 50%;
  transition: background-color 0.2s, color 0.2s;
}

.close-btn:hover {
  background-color: #f3f4f6;
  color: #111827;
}

/* Modal Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
