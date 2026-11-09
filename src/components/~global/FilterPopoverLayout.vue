<!-- src/components/~global/FilterPopoverLayout.vue -->
<template>
  <Teleport to="body">
    <!-- Backdrop Overlay -->
    <Transition name="fade">
      <div v-if="open" class="filter-backdrop" @click="emit('close')" />
    </Transition>

    <!-- Drawer Sisi Kanan -->
    <Transition name="slide-right">
      <div v-if="open" class="filter-drawer">
        <!-- Header -->
        <div class="filter-header">
          <div class="header-content">
            <h3 class="filter-title">Filter</h3>
            <p class="filter-subtitle">
              Select one or more options to filter the results.
            </p>
          </div>
          <button class="close-btn" type="button" @click="emit('close')">
            <i class="fas fa-times"></i>
          </button>
        </div>

        <div v-if="$slots['top-control']" class="filter-top-control">
          <slot name="top-control" />
        </div>

        <!-- Body Scrollable -->
        <div class="filter-body">
          <!-- SECTION ACTIVE -->
          <div v-if="activeItemsList.length > 0" class="active-section">
            <div
              class="active-header"
              @click="isActiveExpanded = !isActiveExpanded"
            >
              <span class="active-title-group">
                <span class="active-title">Active</span>
                <span class="divider-line"></span>
              </span>
              <div class="active-right-controls">
                <span class="count-badge active-badge">{{
                  activeItemsList.length
                }}</span>
                <button class="chevron-btn" type="button">
                  <i
                    class="fas"
                    :class="
                      isActiveExpanded ? 'fa-chevron-up' : 'fa-chevron-down'
                    "
                  />
                </button>
              </div>
            </div>

            <!-- List item terpilih -->
            <div v-show="isActiveExpanded" class="active-content-list">
              <div
                v-for="item in activeItemsList"
                :key="`${item.groupKey}-${item.value}`"
                class="active-item-row"
              >
                <label class="active-item-label">
                  <input
                    type="checkbox"
                    class="custom-checkbox"
                    checked
                    @change="
                      emit('remove-active-item', item.groupKey, item.value)
                    "
                  />
                  <span class="active-item-text">{{ item.label }}</span>
                </label>
              </div>
            </div>
          </div>

          <!-- LIST GROUP FILTER -->
          <div v-for="group in groups" :key="group.key" class="filter-group">
            <div class="group-header-row">
              <div class="group-label">
                <!-- Checkbox ini digunakan untuk Select All / Clear All -->
                <input
                  type="checkbox"
                  class="custom-checkbox"
                  :checked="isGroupChecked(group.key)"
                  :indeterminate.prop="isGroupIndeterminate(group.key)"
                  :disabled="isGroupSelectDisabled(group.key)"
                  @change="handleGroupCheckboxChange(group.key, $event)"
                  :aria-label="`Select or clear all options for ${group.label}`"
                  title="Select / clear all options"
                />

                <!-- 2. Area teks dikhususkan untuk expand/collapse Accordion -->
                <div class="label-text-wrapper" @click="toggleGroup(group.key)">
                  <span class="label-text">{{ group.label }}</span>
                  <span v-if="getBadgeCount(group.key)" class="count-badge">
                    {{ getBadgeCount(group.key) }}
                  </span>
                </div>
              </div>

              <button
                class="chevron-btn"
                type="button"
                :aria-expanded="expandedGroup === group.key"
                @click="toggleGroup(group.key)"
              >
                <i
                  class="fas"
                  :class="
                    expandedGroup === group.key
                      ? 'fa-chevron-up'
                      : 'fa-chevron-down'
                  "
                />
              </button>
            </div>

            <!-- Content Group Slot -->
            <div v-show="expandedGroup === group.key" class="group-content">
              <slot
                :name="`group-${group.key}`"
                :active="expandedGroup === group.key"
              />
            </div>
          </div>

          <div v-if="groups.length === 0" class="empty-state">
            Tidak ada filter yang ditemukan.
          </div>
        </div>

        <!-- Footer Sticky -->
        <div class="filter-footer">
          <button class="btn-primary" type="button" @click="emit('apply')">
            Apply Filter
          </button>
          <button class="btn-outline" type="button" @click="emit('clear')">
            Clear Filter
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

export interface FilterGroup {
  key: string;
  label: string;
}

export interface ActiveDisplayItem {
  groupKey: string;
  value: string | number;
  label: string;
}

const props = withDefaults(
  defineProps<{
    open: boolean;
    groups: FilterGroup[];
    defaultExpanded?: string;
    activeItemsList?: ActiveDisplayItem[];
    isGroupChecked?: (key: string) => boolean;
    isGroupIndeterminate?: (key: string) => boolean;
    isGroupSelectDisabled?: (key: string) => boolean;
    getBadgeCount?: (key: string) => number;
  }>(),
  {
    defaultExpanded: '',
    activeItemsList: () => [],
  }
);

const emit = defineEmits<{
  close: [];
  apply: [];
  clear: [];
  'toggle-group-select': [groupKey: string, isChecked: boolean];
  'remove-active-item': [groupKey: string, value: string | number];
}>();

const expandedGroup = ref<string | null>(props.defaultExpanded || null);
const isActiveExpanded = ref(true);

const toggleGroup = (key: string) => {
  expandedGroup.value = expandedGroup.value === key ? null : key;
};

const handleGroupCheckboxChange = (groupKey: string, event: Event) => {
  const checkbox = event.currentTarget as HTMLInputElement;
  emit('toggle-group-select', groupKey, checkbox.checked);
};

const isGroupChecked = (key: string) => props.isGroupChecked?.(key) ?? false;
const isGroupIndeterminate = (key: string) =>
  props.isGroupIndeterminate?.(key) ?? false;
const isGroupSelectDisabled = (key: string) =>
  props.isGroupSelectDisabled?.(key) ?? false;
const getBadgeCount = (key: string) => props.getBadgeCount?.(key) ?? 0;

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen && props.defaultExpanded) {
      expandedGroup.value = props.defaultExpanded;
    }
  }
);
</script>

<style scoped>
/* Area CSS sama seperti sebelumnya, dengan sedikit penyesuaian untuk label-text-wrapper */
.filter-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.35);
  z-index: 998;
}
.filter-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 450px;
  max-width: 90vw;
  background-color: #ffffff;
  z-index: 999;
  display: flex;
  flex-direction: column;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.12);
  border-radius: 16px 0 0 16px;
}
.filter-header {
  padding: 20px 20px 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-bottom: 1px solid #f0f0f0;
}
.filter-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #111827;
  margin: 0;
}
.filter-subtitle {
  font-size: 0.8125rem;
  color: #6b7280;
  margin-top: 4px;
  margin-bottom: 0;
}
.close-btn {
  background: transparent;
  border: none;
  font-size: 1.125rem;
  color: #6b7280;
  cursor: pointer;
}
.filter-body {
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px;
}
.active-section {
  border-bottom: 1px solid #f3f4f6;
  padding-bottom: 8px;
  margin-bottom: 8px;
}
.active-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 4px;
  cursor: pointer;
}
.active-title-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}
.active-title {
  font-size: 0.9375rem;
  font-weight: 700;
  color: #111827;
}
.divider-line {
  flex: 1;
  height: 1px;
  background-color: #e5e7eb;
}
.active-right-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}
.active-badge {
  background-color: #e6f4ea;
  color: #10b981;
}
.active-content-list {
  padding: 4px 4px 8px 12px;
  max-height: 200px;
  overflow-y: auto;
}
.active-item-row {
  display: flex;
  align-items: center;
  padding: 6px 0;
}
.active-item-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 0.875rem;
  color: #374151;
}
.filter-group {
  border-bottom: 1px solid #f3f4f6;
}
.group-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 4px;
}
.group-label {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #1f2937;
  flex: 1;
}

/* Membungkus area teks agar bisa diklik sebagai accordion tanpa menyentuh checkbox */
.label-text-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  flex: 1;
}
.label-text-wrapper:hover .label-text {
  color: #10b981;
}

.count-badge {
  background-color: #f3f4f6;
  color: #374151;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 12px;
}
.chevron-btn {
  background: transparent;
  border: none;
  color: #9ca3af;
  cursor: pointer;
  padding: 4px;
}
.group-content {
  padding: 0 4px 12px 12px;
}

.custom-checkbox,
:deep(input[type='checkbox']) {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 1.5px solid #d1d5db;
  border-radius: 4px;
  outline: none;
  cursor: pointer;
  position: relative;
  background-color: #fff;
  transition: all 0.15s ease-in-out;
}
.custom-checkbox:checked,
:deep(input[type='checkbox']:checked) {
  background-color: #10b981;
  border-color: #10b981;
}
.custom-checkbox:checked::after,
:deep(input[type='checkbox']:checked::after) {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  width: 5px;
  height: 9px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.custom-checkbox:indeterminate,
:deep(input[type='checkbox']:indeterminate) {
  background-color: #10b981;
  border-color: #10b981;
}
.custom-checkbox:indeterminate::after,
:deep(input[type='checkbox']:indeterminate::after) {
  content: '';
  position: absolute;
  left: 3px;
  top: 7px;
  width: 10px;
  height: 2px;
  background-color: white;
}
.custom-checkbox:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.filter-footer {
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background-color: #ffffff;
}
.btn-primary {
  width: 100%;
  background-color: #4b5563;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
}
.btn-outline {
  width: 100%;
  background-color: #ffffff;
  color: #374151;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
}
.empty-state {
  padding: 24px;
  text-align: center;
  color: #9ca3af;
  font-size: 0.875rem;
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.3s ease-in-out;
}
.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
