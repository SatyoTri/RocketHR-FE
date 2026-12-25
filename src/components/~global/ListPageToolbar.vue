<template>
  <div class="mb-4 space-y-3">
    <!-- Title row (optional) -->
    <div
      v-if="title || $slots['title-extra']"
      class="flex flex-wrap items-end justify-between gap-3"
    >
      <div v-if="title">
        <h5 class="font-display text-xl font-bold tracking-tight text-brand-primary">
          {{ title }}
        </h5>
        <p
          v-if="stackedSummary && filterSummary"
          class="mt-0.5 text-xs text-ink-muted"
        >
          {{ filterSummary }}
          <template v-if="showTimestamp">
            &bull; <RelativeTimeFormat :timestamp="lastRefreshedAt" />
          </template>
        </p>
      </div>

      <slot name="title-extra" />
    </div>

    <!-- Main toolbar row -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <!-- Left side: either compact filter summary OR search/filter controls in stacked mode -->
      <div class="flex min-w-0 flex-wrap items-center gap-2">
        <template v-if="!stackedSummary && filterSummary">
          <span class="text-xs text-ink-muted">
            {{ filterSummary }}
            <template v-if="showTimestamp">
              &bull; <RelativeTimeFormat :timestamp="lastRefreshedAt" />
            </template>
          </span>
        </template>

        <template v-if="stackedSummary">
          <div class="w-full sm:w-80">
            <SearchInput
              :model-value="searchKeyword"
              :placeholder="searchPlaceholder"
              @update:model-value="$emit('update:searchKeyword', $event)"
              @search="$emit('search')"
            />
          </div>

          <div v-if="showFilter" class="relative">
            <Button
              color="secondary"
              size="small"
              :icon-left-component="Filter"
              @click="$emit('update:isFilterOpen', true)"
            >
              {{ filterButtonLabel }}
            </Button>
            <slot name="filter-popover" />
          </div>

          <Button
            v-if="showRefresh"
            color="secondary"
            size="small"
            :icon-left-component="Refresh"
            title="Refresh"
            aria-label="Refresh"
            @click="$emit('refresh')"
          />
        </template>
      </div>

      <!-- Right side: search/filter/refresh (in compact mode) + CRUD/custom actions -->
      <div class="flex flex-wrap items-center gap-2">
        <template v-if="!stackedSummary">
          <div class="w-full sm:w-64">
            <SearchInput
              :model-value="searchKeyword"
              :placeholder="searchPlaceholder"
              @update:model-value="$emit('update:searchKeyword', $event)"
              @search="$emit('search')"
            />
          </div>

          <div v-if="showFilter" class="relative">
            <Button
              size="small"
              :icon-left-component="Filter"
              @click="$emit('update:isFilterOpen', true)"
            >
              {{ filterButtonLabel }}
            </Button>
            <slot name="filter-popover" />
          </div>

          <Button
            v-if="showRefresh"
            size="small"
            :icon-left-component="Refresh"
            title="Refresh"
            aria-label="Refresh"
            @click="$emit('refresh')"
          />
        </template>

        <slot name="actions-before" />

        <Button
          v-if="showCreate"
          color="secondary"
          size="small"
          :icon-left-component="createIcon ? Plus : undefined"
          :permission="createPermission"
          @click="$emit('create')"
        >
          {{ createLabel }}
        </Button>

        <Button
          v-if="showDelete"
          :color="dangerDelete ? 'danger' : 'secondary'"
          :light="dangerDelete"
          size="small"
          :icon-left-component="dangerDelete ? Trash : undefined"
          :permission="deletePermission"
          @click="$emit('delete')"
        >
          {{ deleteLabel }}
        </Button>

        <slot name="actions-after" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Filter, Plus, Refresh, Trash } from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import RelativeTimeFormat from '@/components/~global/RelativeTimeFormat.vue';

const props = withDefaults(
  defineProps<{
    title?: string;
    filterSummary?: string;
    lastRefreshedAt?: number | null;
    showTimestamp?: boolean;
    stackedSummary?: boolean;
    searchKeyword?: string;
    searchPlaceholder?: string;
    isFilterOpen?: boolean;
    activeFilterCount?: number | null;
    showFilter?: boolean;
    showRefresh?: boolean;
    showCreate?: boolean;
    showDelete?: boolean;
    createLabel?: string;
    deleteLabel?: string;
    createPermission?: string;
    deletePermission?: string;
    createIcon?: boolean;
    dangerDelete?: boolean;
  }>(),
  {
    title: '',
    filterSummary: '',
    lastRefreshedAt: null,
    showTimestamp: true,
    stackedSummary: false,
    searchKeyword: '',
    searchPlaceholder: undefined,
    isFilterOpen: false,
    activeFilterCount: null,
    showFilter: true,
    showRefresh: true,
    showCreate: true,
    showDelete: true,
    createLabel: 'Add',
    deleteLabel: 'Delete',
    createPermission: undefined,
    deletePermission: undefined,
    createIcon: false,
    dangerDelete: false,
  }
);

defineEmits<{
  (e: 'update:searchKeyword', value: string): void;
  (e: 'update:isFilterOpen', value: boolean): void;
  (e: 'search'): void;
  (e: 'refresh'): void;
  (e: 'create'): void;
  (e: 'delete'): void;
}>();

const filterButtonLabel = computed(() => {
  if (props.activeFilterCount === null) return 'Filter';
  return props.activeFilterCount > 0
    ? `Filter: ${props.activeFilterCount}`
    : 'Filter: All';
});
</script>
