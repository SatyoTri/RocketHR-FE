<template>
  <nav class="navbar-header">
    <div class="header-titles">
      <div class="breadcrumb">
        <!-- Level 1: Home -->
        <router-link to="/" class="home-link">
          <HomeSimpleDoor class="home-icon" :width="18" />
          <span class="text-b2">Home</span>
        </router-link>

        <span class="separator">/</span>

        <!-- Level 2: Module Title -->
        <router-link :to="moduleListPath" class="breadcrumb-link">
          {{ moduleTitle }}
        </router-link>

        <!-- Context-specific breadcrumb levels, such as employee education detail -->
        <template v-if="route.meta.breadcrumbParents?.length">
          <template
            v-for="parent in route.meta.breadcrumbParents"
            :key="parent.routeName"
          >
            <span class="separator">/</span>
            <router-link
              :to="{
                name: parent.routeName,
                params: { id: route.params.id },
              }"
              class="breadcrumb-link text-b2"
            >
              {{ parent.label }}
            </router-link>
          </template>

          <span class="separator">/</span>
          <span class="module-subtitle text-b2">
            {{ route.meta.breadcrumb ?? 'Detail' }}
          </span>
        </template>

        <!-- Level 3: List Page / Current Menu -->
        <template v-else-if="currentMenu">
          <span class="separator">/</span>

          <!-- Jika di halaman detail, List Page dirender sebagai clickable link -->
          <router-link
            v-if="route.meta.viewType === 'detail'"
            :to="currentMenu.to"
            class="breadcrumb-link text-b2"
          >
            {{ currentMenu.label }}
          </router-link>

          <!-- Jika di halaman list/menu biasa, dirender sebagai teks aktif (bukan link) -->
          <span v-else class="module-subtitle text-b2">
            {{ currentMenu.label }}
          </span>
        </template>

        <!-- Level 4: Detail Page (hanya muncul saat viewType === 'detail') -->
        <template
          v-if="
            route.meta.viewType === 'detail' &&
            !route.meta.breadcrumbParents?.length
          "
        >
          <span class="separator">/</span>

          <span class="module-subtitle text-b2">
            {{ route.meta.breadcrumb ?? 'Detail' }}
          </span>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { HomeSimpleDoor } from '@iconoir/vue';
import { getModuleByKey, type ModuleMenuItem } from '@/config/modules';

const route = useRoute();

const moduleKey = computed(() => route.meta.moduleKey as string | undefined);

const moduleConfig = computed(() =>
  moduleKey.value ? getModuleByKey(moduleKey.value) : undefined
);

const moduleTitle = computed(() => moduleConfig.value?.title ?? 'Module');

// Mencari menu item yang cocok
const currentMenu = computed(() => {
  const menus = moduleConfig.value?.sidebar ?? [];

  const findMenu = (items: ModuleMenuItem[]): ModuleMenuItem | undefined => {
    const currentPath = route.path.replace(/\/+$/, '') || '/';

    for (const item of items) {
      const resolvedMenuPath = item.to.replace(/\/+$/, '') || '/';

      // 1. Cek exact match lebih dahulu
      if (resolvedMenuPath === currentPath) {
        return item;
      }

      // 2. Cek submenu jika ada
      if (item.children?.length) {
        const child = findMenu(item.children);
        if (child) return child;
      }

      // 3. Jika di halaman detail, gunakan prefix matching agar parent/list page tetap terdeteksi
      if (
        route.meta.viewType === 'detail' &&
        resolvedMenuPath !== '/' &&
        currentPath.startsWith(resolvedMenuPath)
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

  if (!config) return '/';

  return config.sidebar[0]?.to ?? '/';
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
  font-size: 0.875rem;
}

.home-link,
.breadcrumb-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--color-text-disabled);
  text-decoration: none;
  transition: color 0.2s ease;
}

.home-link:hover,
.breadcrumb-link:hover {
  color: #3273dc;
}

.separator {
  color: #9ca3af;
}

.module-subtitle {
  color: var(--color-text-disabled);
  font-size: 0.875rem;
}
</style>
