<!-- src/components/~global/FilterPopoverLayout.vue -->
<template>
  <Teleport to="body">
    <!-- Backdrop Overlay -->
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-[998] bg-ink-primary/35 backdrop-blur-xs"
        @click="emit('close')"
      />
    </Transition>

    <!-- Right Slide-over Drawer -->
    <Transition name="slide-right">
      <div
        v-if="open"
        class="fixed inset-y-0 right-0 z-[999] flex w-[440px] max-w-[92vw] flex-col rounded-l-2xl border-l border-border bg-surface shadow-modal"
      >
        <!-- Header -->
        <div
          class="flex items-start justify-between border-b border-border px-5 py-4"
        >
          <div>
            <h3 class="text-base font-semibold text-ink-primary">Filter</h3>
            <p class="mt-0.5 text-xs text-ink-muted">
              Select one or more options to filter the results.
            </p>
          </div>
          <button
            class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
            type="button"
            aria-label="Close filter drawer"
            @click="emit('close')"
          >
            <i class="fas fa-times text-sm"></i>
          </button>
        </div>

        <div
          v-if="$slots['top-control']"
          class="border-b border-border px-5 py-3"
        >
          <slot name="top-control" />
        </div>

        <!-- Scrollable Body -->
        <div class="flex-1 overflow-y-auto px-5 py-3">
          <!-- Active Section -->
          <div
            v-if="activeItemsList.length > 0"
            class="mb-2 border-b border-border pb-2"
          >
            <div
              class="flex cursor-pointer items-center justify-between py-2"
              @click="isActiveExpanded = !isActiveExpanded"
            >
              <span class="flex flex-1 items-center gap-3">
                <span class="text-sm font-semibold text-ink-primary">Active</span>
                <span class="h-px flex-1 bg-border"></span>
              </span>
              <div class="ml-3 flex items-center gap-2">
                <span
                  class="inline-flex items-center rounded-full border border-brand-border bg-brand-soft px-2 py-0.5 text-xs font-semibold tabular-nums text-brand-active"
                >
                  {{ activeItemsList.length }}
                </span>
                <button
                  class="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-ink-subtle hover:text-ink-primary"
                  type="button"
                >
                  <i
                    class="fas text-xs"
                    :class="
                      isActiveExpanded ? 'fa-chevron-up' : 'fa-chevron-down'
                    "
                  />
                </button>
              </div>
            </div>

            <div
              v-show="isActiveExpanded"
              class="max-h-[200px] space-y-1.5 overflow-y-auto py-1 pl-2"
            >
              <div
                v-for="item in activeItemsList"
                :key="`${item.groupKey}-${item.value}`"
                class="flex items-center"
              >
                <label
                  class="flex cursor-pointer items-center gap-2.5 text-sm text-ink-secondary hover:text-ink-primary"
                >
                  <input
                    type="checkbox"
                    class="h-4 w-4 cursor-pointer rounded border-border-strong accent-brand-primary"
                    checked
                    @change="
                      emit('remove-active-item', item.groupKey, item.value)
                    "
                  />
                  <span>{{ item.label }}</span>
                </label>
              </div>
            </div>
          </div>

          <!-- Filter Groups -->
          <div
            v-for="group in groups"
            :key="group.key"
            class="border-b border-border/70 last:border-b-0"
          >
            <div class="flex items-center justify-between py-3">
              <div class="flex flex-1 items-center gap-3">
                <input
                  type="checkbox"
                  class="h-4 w-4 shrink-0 cursor-pointer rounded border-border-strong accent-brand-primary disabled:cursor-not-allowed disabled:opacity-45"
                  :checked="isGroupChecked(group.key)"
                  :indeterminate.prop="isGroupIndeterminate(group.key)"
                  :disabled="isGroupSelectDisabled(group.key)"
                  @change="handleGroupCheckboxChange(group.key, $event)"
                  :aria-label="`Select or clear all options for ${group.label}`"
                  title="Select / clear all options"
                />

                <div
                  class="flex flex-1 cursor-pointer select-none items-center gap-2"
                  @click="toggleGroup(group.key)"
                >
                  <span
                    class="text-sm font-semibold text-ink-primary transition-colors hover:text-brand-primary"
                  >
                    {{ group.label }}
                  </span>
                  <span
                    v-if="getBadgeCount(group.key)"
                    class="inline-flex items-center rounded-full bg-surface-subtle px-2 py-0.5 text-xs font-semibold tabular-nums text-ink-secondary"
                  >
                    {{ getBadgeCount(group.key) }}
                  </span>
                </div>
              </div>

              <button
                class="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-ink-subtle transition-colors hover:text-ink-primary"
                type="button"
                :aria-expanded="expandedGroup === group.key"
                @click="toggleGroup(group.key)"
              >
                <i
                  class="fas text-xs"
                  :class="
                    expandedGroup === group.key
                      ? 'fa-chevron-up'
                      : 'fa-chevron-down'
                  "
                />
              </button>
            </div>

            <div v-show="expandedGroup === group.key" class="pb-3 pl-3">
              <slot
                :name="`group-${group.key}`"
                :active="expandedGroup === group.key"
              />
            </div>
          </div>

          <div
            v-if="groups.length === 0"
            class="py-8 text-center text-sm text-ink-muted"
          >
            Tidak ada filter yang ditemukan.
          </div>
        </div>

        <!-- Sticky Footer -->
        <div
          class="flex flex-col gap-2 border-t border-border bg-surface px-5 py-4"
        >
          <button
            class="h-10 w-full cursor-pointer rounded-md bg-brand-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40"
            type="button"
            @click="emit('apply')"
          >
            Apply Filter
          </button>
          <button
            class="h-10 w-full cursor-pointer rounded-md border border-border-strong bg-surface px-4 text-sm font-semibold text-ink-primary transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40"
            type="button"
            @click="emit('clear')"
          >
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
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
