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
            <div class="flex flex-col items-center gap-3">
              <i class="fas fa-circle-notch fa-spin text-2xl text-brand-primary"></i>
              <span class="text-xs font-medium text-ink-muted">
                Loading workspace...
              </span>
            </div>
          </div>

          <router-view v-else />
        </main>
      </div>
    </div>

    <!-- Command-Palette Style Global Search Modal -->
    <Transition name="fade">
      <div
        v-if="isSearchOpen"
        class="search-overlay"
        @click.self="closeSearchModal"
      >
        <div class="search-modal-card">
          <div class="search-input-wrapper">
            <Search class="search-icon" width="18" height="18" />
            <input
              ref="searchInputRef"
              v-model="searchInput"
              type="text"
              placeholder="Search employees, positions, payroll, or settings..."
              class="search-input"
              @keyup.enter="executeSearch"
              @keyup.esc="closeSearchModal"
            />
            <kbd class="search-hint">ESC</kbd>
          </div>
          <button
            class="close-btn"
            @click="closeSearchModal"
            title="Close Search"
          >
            <Xmark width="18" height="18" />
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

const isSearchOpen = ref(false);
const searchInput = ref('');
const searchInputRef = ref<HTMLInputElement | null>(null);

const openSearchModal = () => {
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

const executeSearch = () => {
  const query = searchInput.value.trim();
  if (query) {
    closeSearchModal();
    router.push({
      name: 'global-search',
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
  background-color: var(--color-canvas);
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
  background-color: var(--color-canvas);
  transition: background-color 0.2s ease;
}

.content-wrapper.view-detail {
  background-color: var(--color-surface);
}

.module-content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 30px 36px;
}

/* Unified Workspace Toolbar & Header Styling across all module list pages */
.module-content :deep(> section > .level),
.module-content :deep(> div > section > .level) {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 12px 16px;
  box-shadow: var(--shadow-card);
  margin-bottom: 16px !important;
  gap: 12px;
}

.module-content :deep(> section > div:first-child h5.title),
.module-content :deep(> section > div:first-child h1.title),
.module-content :deep(> section > h5.title) {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--color-ink-primary);
}

.module-content :deep(.level-right) {
  gap: 8px;
}

.module-content :deep(.level-right .level-item) {
  margin-right: 0 !important;
}

.report-builder-layout .module-content {
  padding: 0;
  overflow: hidden;
}

.permission-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 240px;
}

/* Command Palette Search Overlay */
.search-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(6px);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 96px;
}

.search-modal-card {
  width: 92%;
  max-width: 620px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 12px 14px;
  box-shadow: var(--shadow-modal);
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  flex: 1;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 9px 12px;
  background: var(--color-canvas);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.search-input-wrapper:focus-within {
  border-color: var(--color-brand-primary);
  background: var(--color-surface);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-brand-ring) 16%, transparent);
}

.search-icon {
  color: var(--color-brand-primary);
  margin-right: 10px;
  flex-shrink: 0;
}

.search-input {
  width: 100%;
  border: none;
  outline: none;
  font-size: 0.9rem;
  color: var(--color-ink-primary);
  background: transparent;
}

.search-hint {
  font-size: 0.65rem;
  font-weight: 600;
  color: var(--color-ink-muted);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 5px;
  padding: 2px 6px;
  margin-left: 8px;
}

.close-btn {
  background: transparent;
  border: none;
  color: var(--color-ink-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 10px;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.close-btn:hover {
  background-color: var(--color-surface-subtle);
  color: var(--color-ink-primary);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
