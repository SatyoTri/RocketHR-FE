<template>
  <nav class="navbar-header">
    <div class="header-titles">
      <div class="breadcrumb">
        <!-- Home -->
        <router-link to="/" class="breadcrumb-link home-link">
          <HomeSimpleDoor class="home-icon" :width="18" />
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

          <!-- Active page -->
          <span class="separator">/</span>

          <span class="breadcrumb-current">
            {{ route.meta.breadcrumb ?? 'Detail' }}
          </span>
        </template>

        <!-- Current menu -->
        <template v-else-if="currentMenu">
          <span class="separator">/</span>

          <!-- Parent menu is clickable on detail pages -->
          <router-link
            v-if="route.meta.viewType === 'detail'"
            :to="currentMenu.to"
            class="breadcrumb-link"
          >
            {{ currentMenu.label }}
          </router-link>

          <!-- Active menu page -->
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

// Module title
const moduleTitle = computed(() => moduleConfig.value?.title ?? 'Module');

// Find the current menu, including nested children
const currentMenu = computed(() => {
  const menus = moduleConfig.value?.sidebar ?? [];

  const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';

  const currentPath = normalizePath(route.path);

  const findMenu = (items: ModuleMenuItem[]): ModuleMenuItem | undefined => {
    for (const item of items) {
      const menuPath = normalizePath(item.to);

      // 1. Exact path match
      if (menuPath === currentPath) {
        return item;
      }

      // 2. Search nested menu items
      if (item.children?.length) {
        const child = findMenu(item.children);

        if (child) {
          return child;
        }
      }

      // 3. Parent menu matching for detail pages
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

// Module landing/list path
const moduleListPath = computed(() => {
  const config = moduleConfig.value;

  return config?.sidebar[0]?.to ?? '/';
});
</script>

<style scoped>
.navbar-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 28px 10px 5px 19px;
  background: transparent;
  position: relative;
}

.header-titles {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: var(--font-size-b2);
}

/*
 * All inactive breadcrumbs use exactly the same color.
 * Explicitly override global utility classes such as text-b2.
 */
.breadcrumb .breadcrumb-link,
.breadcrumb .breadcrumb-link:visited,
.breadcrumb .home-link,
.breadcrumb .home-link:visited {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--color-text-disabled) !important;
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-regular);
  text-decoration: none;
  transition: color 0.2s ease;
}

/* Hover only */
.breadcrumb .breadcrumb-link:hover,
.breadcrumb .home-link:hover {
  color: var(--color-interactive-link-hover) !important;
}

/* Current/active page */
.breadcrumb .breadcrumb-current {
  display: inline-flex;
  align-items: center;
  color: var(--color-text-heading) !important;
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-semibold);
}

/* Slash separators */
.breadcrumb .separator {
  color: var(--color-text-disabled);
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-regular);
}
</style>
