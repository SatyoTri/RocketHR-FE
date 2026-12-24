<template>
  <nav class="navbar-header">
    <div class="breadcrumb-bar">
      <!-- Home -->
      <router-link to="/" class="breadcrumb-link home-link">
        <HomeSimpleDoor class="home-icon" :width="14" :height="14" />
        <span>Home</span>
      </router-link>

      <span class="separator">/</span>

      <!-- Module Title -->
      <router-link :to="moduleListPath" class="breadcrumb-link">
        {{ moduleTitle }}
      </router-link>

      <!-- Context-specific breadcrumb parents -->
      <template v-if="route.meta.breadcrumbParents?.length">
        <template
          v-for="parent in route.meta.breadcrumbParents"
          :key="parent.routeName"
        >
          <span class="separator">/</span>

          <router-link :to="getParentLink(parent)" class="breadcrumb-link">
            {{ parent.label }}
          </router-link>
        </template>

        <span class="separator">/</span>

        <span class="breadcrumb-current">
          {{ route.meta.breadcrumb ?? 'Detail' }}
        </span>
      </template>

      <!-- Current menu -->
      <template v-else-if="currentMenu">
        <span class="separator">/</span>

        <router-link
          v-if="route.meta.viewType === 'detail'"
          :to="currentMenu.to"
          class="breadcrumb-link"
        >
          {{ currentMenu.label }}
        </router-link>

        <span v-else class="breadcrumb-current">
          {{ currentMenu.label }}
        </span>
      </template>

      <!-- Detail page without breadcrumb parents -->
      <template
        v-if="
          route.meta.viewType === 'detail' &&
          !route.meta.breadcrumbParents?.length
        "
      >
        <span class="separator">/</span>

        <span class="breadcrumb-current">
          {{ route.meta.breadcrumb ?? 'Detail' }}
        </span>
      </template>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { HomeSimpleDoor } from '@iconoir/vue';
import { getModuleByKey, type ModuleMenuItem } from '@/config/modules';

const route = useRoute();
const router = useRouter();

const getParentLink = (parent: { label: string; routeName: string }) => {
  const targetRoute = router
    .getRoutes()
    .find((record) => record.name === parent.routeName);
  const requiresId = targetRoute?.path.includes(':id');

  if (requiresId && route.params.id) {
    return {
      name: parent.routeName,
      params: { id: route.params.id },
    };
  }

  return { name: parent.routeName };
};

const moduleKey = computed(() => route.meta.moduleKey as string | undefined);

const moduleConfig = computed(() =>
  moduleKey.value ? getModuleByKey(moduleKey.value) : undefined
);

const moduleTitle = computed(() => moduleConfig.value?.title ?? 'Module');

const currentMenu = computed(() => {
  const menus = moduleConfig.value?.sidebar ?? [];
  const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';
  const currentPath = normalizePath(route.path);

  const findMenu = (items: ModuleMenuItem[]): ModuleMenuItem | undefined => {
    for (const item of items) {
      const menuPath = normalizePath(item.to);

      if (menuPath === currentPath) {
        return item;
      }

      if (item.children?.length) {
        const child = findMenu(item.children);
        if (child) {
          return child;
        }
      }

      if (
        route.meta.viewType === 'detail' &&
        menuPath !== '/' &&
        currentPath.startsWith(`${menuPath}/`)
      ) {
        return item;
      }
    }

    return undefined;
  };

  return findMenu(menus);
});

const moduleListPath = computed(() => {
  const config = moduleConfig.value;
  return config?.sidebar[0]?.to ?? '/';
});
</script>

<style scoped>
.navbar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 44px;
  padding: 18px 30px 4px;
  background: transparent;
}

.breadcrumb-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.78rem;
}

.breadcrumb-link,
.breadcrumb-link:visited,
.home-link,
.home-link:visited {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--color-ink-muted) !important;
  font-weight: 500;
  text-decoration: none;
  padding: 2px 4px;
  border-radius: 6px;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.breadcrumb-link:hover,
.home-link:hover {
  color: var(--color-brand-action) !important;
  background-color: var(--color-brand-soft);
}

.breadcrumb-current {
  display: inline-flex;
  align-items: center;
  color: var(--color-brand-action) !important;
  font-weight: 600;
  padding: 2px 4px;
}

.separator {
  color: var(--color-ink-subtle);
  font-weight: 400;
  user-select: none;
}
</style>
