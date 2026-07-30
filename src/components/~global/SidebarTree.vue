<template>
  <li class="mb-1">
    <!-- JIKA MEMILIKI SUB-MENU (PARENT NODE) -->
    <div v-if="hasChildren">
      <button
        type="button"
        class="is-flex is-align-items-center is-justify-content-space-between w-100 py-2 menu-item-link transition-all"
        :class="{ 'is-expanded': isExpanded }"
        @click="toggle"
        :title="item.label"
      >
        <div class="is-flex is-align-items-center">
          <span v-if="item.icon" class="icon">
            <i :class="item.icon"></i>
          </span>
          <span v-if="isSidebarOpen" class="ml-3 nav-item-label">
            {{ item.label }}
          </span>
        </div>

        <!-- Panah Chevron -->
        <span
          v-if="isSidebarOpen"
          class="icon is-small arrow-icon"
          :class="{ 'is-open': isExpanded }"
        >
          <i class="fas fa-chevron-right"></i>
        </span>
      </button>

      <!-- SUB-MENU (REKURSIF) -->
      <ul v-show="isExpanded && isSidebarOpen" class="pl-3 sub-menu">
        <!-- LANGSUNG PANGGIL KOMPONEN TANPA BUNGKUSAN LI EKSTRA -->
        <SidebarTree
          v-for="child in item.children"
          :key="child?.to || child?.label"
          :item="child"
          :is-sidebar-open="isSidebarOpen"
        />
      </ul>
    </div>

    <!-- JIKA MENU BIASA / LEAF NODE -->
    <RouterLink
      v-else
      :to="item.to || '#'"
      class="is-flex is-align-items-center py-2 menu-item-link transition-all"
      active-class="is-active"
      exact-active-class="is-active"
      :title="item.label"
    >
      <span v-if="item.icon" class="icon">
        <i :class="item.icon"></i>
      </span>
      <span v-if="isSidebarOpen" class="ml-3 nav-item-label">
        {{ item.label }}
      </span>
    </RouterLink>
  </li>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { ModuleMenuItem } from '@/config/modules';

interface Props {
  item: ModuleMenuItem;
  isSidebarOpen?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isSidebarOpen: true,
});

const isExpanded = ref(false);

const hasChildren = computed(() => {
  return Array.isArray(props.item.children) && props.item.children.length > 0;
});

const toggle = () => {
  isExpanded.value = !isExpanded.value;
};
</script>

<style scoped>
/* Reset Button */
.w-100 {
  width: 100%;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
}

/* Menyamakan font & ukuran pada Button dan RouterLink secara eksplisit */
.menu-item-link {
  border-radius: 6px;
  margin: 0 4px;
  border-left: 3px solid transparent;
  color: #000000 !important;
  text-decoration: none;
  font-family: inherit !important; /* Paksa button & link menggunakan font induk */
  font-size: 0.75rem !important; /* 12px presisi */
  font-weight: 300 !important; /* Light weight konsisten */
  line-height: 1.2 !important;
}

.nav-item-label {
  font-family: inherit !important;
  font-size: inherit !important;
  font-weight: inherit !important;
  color: inherit !important;
}

.menu-item-link:hover {
  background-color: rgba(0, 0, 0, 0.04);
}

.menu-item-link.is-active {
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  color: #000000 !important;
}

.menu-item-link.is-active .nav-item-label {
  font-weight: 600 !important; /* Hanya tebal jika menu sedang AKTIF/DIBUKA */
}

.arrow-icon {
  transition: transform 0.2s ease;
  font-size: 0.65rem;
  margin-right: 8px;
}

.arrow-icon.is-open {
  transform: rotate(90deg);
}

.sub-menu {
  border-left: 1px solid rgba(0, 0, 0, 0.08);
  margin-left: 12px;
  margin-top: 4px;
  list-style: none;
}
</style>
