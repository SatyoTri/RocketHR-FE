<template>
  <li class="mb-2">
    <!-- PARENT NODE WITH CHILDREN -->
    <div v-if="hasChildren">
      <button
        type="button"
        class="w-100 menu-item-link transition-all is-flex is-align-items-center is-justify-content-space-between"
        :class="{ 'is-expanded': isExpanded, 'is-active': hasActiveChild }"
        :title="item.label"
        @click="toggle"
      >
        <div class="is-flex is-align-items-center">
          <span v-if="item.icon" class="icon item-icon">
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
          <NavArrowDown width="16" height="16" />
        </span>
      </button>

      <ul v-show="isExpanded && isSidebarOpen" class="pl-3 sub-menu mt-1">
        <SidebarTree
          v-for="child in item.children"
          :key="child?.to || child?.label"
          :item="child"
          :is-sidebar-open="isSidebarOpen"
        />
      </ul>
    </div>

    <!-- LEAF NODE (NO CHILDREN) -->
    <RouterLink
      v-else
      :to="item.to || '#'"
      class="menu-item-link transition-all is-flex is-align-items-center"
      active-class="is-active"
      exact-active-class="is-active"
      :title="item.label"
    >
      <span v-if="item.icon" class="icon item-icon">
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
import { NavArrowDown } from '@iconoir/vue';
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

const hasActiveChild = computed(() => {
  if (!hasChildren.value) return false;

  const checkActive = (items: ModuleMenuItem[]): boolean => {
    return items.some((child) => {
      if (child.to === route.path) return true;
      if (child.children?.length) return checkActive(child.children);
      return false;
    });
  };

  return checkActive(props.item.children ?? []);
});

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
  cursor: pointer;
  text-align: left;
}

/* Base Menu Link Styling */
.menu-item-link {
  border-radius: 10px;
  padding: 10px 14px;
  background-color: transparent;
  color: #9ca3af;
  text-decoration: none;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
  transition: all 0.2s ease;
  width: 100%;
}

/* Icon Styling */
.item-icon {
  color: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Text Styling */
.nav-item-label {
  font-size: 14px;
  color: inherit;
}

/* Hover State */
.menu-item-link:hover {
  background-color: #f9fafb;
  color: #4b5563;
}

/* Active State */
.menu-item-link.is-active {
  background-color: #f3f4f6;
  border: 1px solid #e5e7eb;
  color: #6b7280;
  font-weight: 500;
}

/* Chevron Icon Animation */
.arrow-icon {
  color: inherit;
  transition: transform 0.3s ease;
}

.arrow-icon.is-open {
  transform: rotate(180deg);
}

/* Sub-menu Styling */
.sub-menu {
  list-style: none;
  margin-top: 4px;
}
</style>
