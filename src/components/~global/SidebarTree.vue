<template>
  <li class="mb-1">
    <!-- PARENT NODE -->
    <div v-if="hasChildren">
      <button
        type="button"
        class="is-flex is-align-items-center is-justify-content-space-between w-100 py-2 menu-item-link transition-all"
        :class="{ 'is-expanded': isExpanded }"
        @click="toggle"
        :title="item.label"
      >
        <div class="is-flex is-align-items-center">
          <<span v-if="item.icon" class="icon">
            <component :is="item.icon" :width="20" :height="20" />
          </span>

          <span v-if="isSidebarOpen" class="ml-3 nav-item-label">
            {{ item.label }}
          </span>
        </div>

        <span
          v-if="isSidebarOpen"
          class="icon is-small arrow-icon"
          :class="{ 'is-open': isExpanded }"
        >
          <i class="fas fa-chevron-right"></i>
        </span>
      </button>

      <ul v-show="isExpanded && isSidebarOpen" class="pl-3 sub-menu">
        <SidebarTree
          v-for="child in item.children"
          :key="child?.to || child?.label"
          :item="child"
          :is-sidebar-open="isSidebarOpen"
        />
      </ul>
    </div>

    <!-- LEAF NODE -->
    <RouterLink
      v-else
      :to="item.to || '#'"
      class="is-flex is-align-items-center py-2 menu-item-link transition-all"
      active-class="is-active"
      exact-active-class="is-active"
      :title="item.label"
    >
      <span v-if="item.icon" class="icon">
        <component :is="item.icon" :width="20" :height="20" />
      </span>

      <span v-if="isSidebarOpen" class="ml-3 nav-item-label">
        {{ item.label }}
      </span>
    </RouterLink>
  </li>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

import type { ModuleMenuItem } from '@/config/modules';

interface Props {
  item: ModuleMenuItem;
  isSidebarOpen?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isSidebarOpen: true,
});

const route = useRoute();

const hasChildren = computed(() => {
  return Array.isArray(props.item.children) && props.item.children.length > 0;
});

/**
 * Cek apakah item atau salah satu child-nya
 * sedang aktif berdasarkan URL saat ini.
 */
const hasActiveChild = computed(() => {
  if (!hasChildren.value) {
    return false;
  }

  const checkActive = (items: ModuleMenuItem[]): boolean => {
    return items.some((child) => {
      if (child.to === route.path) {
        return true;
      }

      if (child.children?.length) {
        return checkActive(child.children);
      }

      return false;
    });
  };

  return checkActive(props.item.children ?? []);
});

/**
 * Parent otomatis terbuka jika salah satu child aktif.
 */
const isExpanded = ref(false);

watch(
  hasActiveChild,
  (active) => {
    if (active) {
      isExpanded.value = true;
    }
  },
  { immediate: true }
);

const toggle = () => {
  isExpanded.value = !isExpanded.value;
};
</script>

<style scoped>
.w-100 {
  width: 100%;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  text-align: left;
}

/* Menu Item */
.menu-item-link {
  border-radius: 6px;
  margin: 0 4px;
  border-left: 3px solid transparent;

  color: #808080 !important;
  text-decoration: none;
  font-family: inherit !important;
  font-size: 0.75rem !important;
  font-weight: 300 !important;
  line-height: 1.2 !important;

  transition: all 0.2s ease;
}

/* Text */
.nav-item-label {
  font-family: inherit !important;
  font-size: inherit !important;
  font-weight: inherit !important;
  color: #808080 !important;
}

/* Icon */
.menu-item-link .icon {
  color: #808080 !important;
}

/* Hover */
.menu-item-link:hover {
  background-color: #f7f7f7;
  color: #666666 !important;
}

.menu-item-link:hover .nav-item-label,
.menu-item-link:hover .icon {
  color: #666666 !important;
}

/* Active */
.menu-item-link.is-active {
  background-color: #f5f5f5;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  color: #666666 !important;
}

.menu-item-link.is-active .nav-item-label {
  color: #666666 !important;
  font-weight: 600 !important;
}

.menu-item-link.is-active .icon {
  color: #666666 !important;
}

/* Arrow */
.arrow-icon {
  color: #808080 !important;
  transition: transform 0.2s ease;
  font-size: 0.65rem;
  margin-right: 8px;
}

.arrow-icon.is-open {
  color: #666666 !important;
  transform: rotate(90deg);
}

/* Sub menu */
.sub-menu {
  border-left: 1px solid #e0e0e0;
  margin-left: 12px;
  margin-top: 4px;
  list-style: none;
}
</style>
