<template>
  <li>
    <div v-if="hasChildren">
      <button
        type="button"
        class="menu-item-link flex w-full items-center justify-between"
        :class="{
          'is-expanded': isExpanded,
          'is-parent-active': hasActiveChild,
          'justify-center px-2': !isSidebarOpen,
        }"
        :title="item.label"
        @click="toggle"
      >
        <div class="flex min-w-0 items-center gap-2.5">
          <span v-if="item.icon" class="item-icon shrink-0">
            <component :is="item.icon" :width="18" :height="18" />
          </span>
          <span v-if="isSidebarOpen" class="nav-item-label truncate">
            {{ item.label }}
          </span>
        </div>

        <span
          v-if="isSidebarOpen"
          class="arrow-icon shrink-0"
          :class="{ 'is-open': isExpanded }"
        >
          <NavArrowDown width="15" height="15" />
        </span>
      </button>

      <ul v-show="isExpanded && isSidebarOpen" class="sub-menu mt-1 space-y-0.5">
        <SidebarTree
          v-for="child in item.children"
          :key="child?.to || child?.label"
          :item="child"
          :is-sidebar-open="isSidebarOpen"
        />
      </ul>
    </div>

    <RouterLink
      v-else
      :to="item.to || '#'"
      class="menu-item-link flex items-center gap-2.5"
      :class="{ 'justify-center px-2': !isSidebarOpen }"
      active-class="is-active"
      exact-active-class="is-active"
      :title="item.label"
    >
      <span v-if="item.icon" class="item-icon shrink-0">
        <component :is="item.icon" :width="18" :height="18" />
      </span>
      <span v-if="isSidebarOpen" class="nav-item-label truncate">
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
.menu-item-link {
  position: relative;
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 9px 12px;
  background-color: transparent;
  color: #94a3b8;
  font-size: 0.835rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.item-icon {
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.menu-item-link:hover {
  background-color: rgba(148, 163, 184, 0.1);
  color: #f8fafc;
}

.menu-item-link.is-parent-active {
  color: #e0e7ff;
  background-color: rgba(99, 102, 241, 0.12);
}

.menu-item-link.is-active {
  background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);
  color: #ffffff;
  font-weight: 600;
  box-shadow: 0 4px 14px -4px rgba(79, 70, 229, 0.65);
}

.arrow-icon {
  display: inline-flex;
  align-items: center;
  color: inherit;
  transition: transform 0.2s ease;
}

.arrow-icon.is-open {
  transform: rotate(180deg);
}

.sub-menu {
  list-style: none;
  margin-left: 18px;
  padding-left: 10px;
  border-left: 1px solid rgba(148, 163, 184, 0.18);
}
</style>
