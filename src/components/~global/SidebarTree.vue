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
  color: var(--color-sidebar-ink);
  font-size: 0.84rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.item-icon {
  color: var(--color-ink-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s ease;
}

.menu-item-link:hover {
  background-color: var(--color-surface-subtle);
  color: var(--color-brand-primary);
}

.menu-item-link:hover .item-icon {
  color: var(--color-brand-primary);
}

.menu-item-link.is-parent-active {
  color: var(--color-brand-primary);
  background-color: var(--color-brand-soft);
  font-weight: 600;
}

.menu-item-link.is-parent-active .item-icon {
  color: var(--color-brand-action);
}

.menu-item-link.is-active {
  background: var(--color-brand-primary);
  color: #ffffff;
  font-weight: 600;
  padding-right: 22px;
  box-shadow: 0 4px 12px -4px rgba(0, 43, 91, 0.45);
}

.menu-item-link.is-active .item-icon {
  color: #ffffff;
}

/* Signature Gold vertical accent pill on right edge of active nav item */
.menu-item-link.is-active::after {
  content: '';
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 18px;
  border-radius: 9999px;
  background-color: var(--color-brand-accent);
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
  border-left: 1px solid var(--color-border);
}
</style>
