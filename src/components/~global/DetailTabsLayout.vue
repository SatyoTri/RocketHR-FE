<template>
  <section class="w-full">
    <div
      class="mb-4 flex flex-wrap items-center justify-between gap-3"
    >
      <div class="flex items-center gap-3">
        <BackButton :fallback-route="config.backRoute" size="small" />

        <h1 class="font-display text-2xl font-bold tracking-tight text-brand-primary">
          {{ pageTitle }}
        </h1>

        <span
          v-if="!isCreateMode && !isEditMode"
          class="hidden sm:inline-flex items-center rounded-full border border-semantic-success-border bg-semantic-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-semantic-success-ink"
        >
          Active
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <Button
          v-if="canShow(actions.create)"
          color="primary"
          size="small"
          icon-left="fas fa-plus"
          @click="actions.create?.execute()"
        >
          Create
        </Button>

        <Button
          v-if="canShow(actions.edit)"
          :color="isEditMode ? 'secondary' : 'primary'"
          :light="!isEditMode"
          size="small"
          :icon-left="isEditMode ? 'fas fa-xmark' : 'fas fa-pen'"
          @click="actions.edit?.execute()"
        >
          {{ isEditMode ? 'Cancel' : 'Edit' }}
        </Button>

        <Button
          v-if="canShow(actions.delete)"
          color="danger"
          light
          size="small"
          icon-left="fas fa-trash-can"
          @click="actions.delete?.execute()"
        >
          Delete
        </Button>

        <Button
          v-if="canShow(actions.save) && (isEditMode || isCreateMode)"
          color="primary"
          size="small"
          icon-left="fas fa-check"
          @click="actions.save?.execute()"
        >
          {{ isCreateMode ? 'Create' : 'Save' }}
        </Button>

        <Button
          v-if="canShow(actions.clone) && !isEditMode && !isCreateMode"
          color="secondary"
          size="small"
          icon-left="far fa-copy"
          @click="actions.clone?.execute()"
        >
          Clone
        </Button>

        <Button
          v-for="action in visibleCustomActions"
          :key="action.id"
          :color="action.color ?? 'secondary'"
          size="small"
          :icon-left="action.iconLeft"
          :loading="action.loading"
          @click="action.execute()"
        >
          {{ action.label }}
        </Button>
      </div>
    </div>

    <BaseTabs
      v-if="showTabs"
      :tabs="visibleTabs"
      :active-tab="currentTab"
      @change="changeTab"
    />

    <RouterView v-slot="{ Component }">
      <component :is="Component" ref="childRef" />
    </RouterView>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterView, useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BaseTabs from '@/components/~global/BaseTabs.vue';
import BackButton from '@/components/~global/BackButton.vue';

import type { DetailTabsConfig, TabItem } from '@/config/detail-tabs/types';
import {
  type CustomPageAction,
  type PageAction,
  useChildActions,
} from '@/composables/useChildActions';
import { usePermission } from '@/composables/permission';

const props = defineProps<{
  config: DetailTabsConfig;
}>();

const route = useRoute();
const router = useRouter();

const { hasPermission } = usePermission();

const canShow = (action?: PageAction) => {
  if (!action || !action.visible) return false;

  if (action.permission) {
    return hasPermission(action.permission);
  }

  return true;
};

const visibleTabs = computed(() => {
  return props.config.tabs.filter((tab) => {
    if (tab.permission) {
      return hasPermission(tab.permission);
    }
    return true;
  });
});

const childRef = ref<any>(null);
const { actions } = useChildActions(childRef);

const isCreateMode = computed(
  () =>
    !!props.config.routeNames.create &&
    route.name === props.config.routeNames.create
);
const isEditMode = computed(
  () =>
    !!props.config.routeNames.edit &&
    route.name === props.config.routeNames.edit
);

const visibleCustomActions = computed(() =>
  (actions.value.customActions ?? []).filter(
    (action: CustomPageAction) =>
      canShow(action) &&
      (!action.detailOnly || (!isEditMode.value && !isCreateMode.value))
  )
);

const hiddenRoutes = computed(() => {
  if (props.config.hideTabsOnRoutes) {
    return props.config.hideTabsOnRoutes;
  }

  const routes: string[] = [];
  if (props.config.routeNames.edit) routes.push(props.config.routeNames.edit);
  if (props.config.routeNames.create)
    routes.push(props.config.routeNames.create);
  return routes;
});

const showTabs = computed(() => {
  return !hiddenRoutes.value.includes(route.name as string);
});

const currentTab = computed(() => {
  const activeTab = props.config.tabs.find((tab) => tab.route === route.name);
  if (activeTab) return activeTab.id;

  if (route.name === props.config.routeNames.detail) return '';

  return props.config.tabs[0]?.id ?? '';
});

const changeTab = (tab: TabItem) => {
  if (!tab.route || tab.route === route.name) return;

  router.push({
    name: tab.route,
    params: route.params,
  });
};

const pageTitle = computed(() => {
  if (isCreateMode.value) return `Create ${props.config.title}`;
  if (isEditMode.value) return `Edit ${props.config.title}`;
  return `${props.config.title} Detail`;
});
</script>
