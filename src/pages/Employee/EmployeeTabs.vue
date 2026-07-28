<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton />

        <div>
          <h1 class="title is-4 mb-1">
            {{ pageTitle }}
          </h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            v-if="actions.create"
            color="link"
            size="small"
            icon-left="fas fa-plus"
            @click="actions.create()"
          >
            Create
          </Button>

          <Button
            v-if="actions.edit"
            color="link"
            size="small"
            icon-left="fas fa-edit"
            @click="actions.edit()"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="actions.save"
            color="info"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            @click="actions.save()"
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="actions.clone"
            color="success"
            size="small"
            icon-left="fas fa-copy"
            :loading="saving"
            @click="actions.clone()"
          >
            Clone
          </Button>

          <Button
            v-if="actions.delete"
            color="danger"
            size="small"
            icon-left="fas fa-trash"
            @click="actions.delete()"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <BaseTabs
      v-if="showTabs"
      :tabs="allTabs"
      :active-tab="currentTab"
      @change="changeTab"
    />

    <RouterView v-slot="{ Component }">
      <component :is="Component" ref="childRef" />
    </RouterView>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';

import { RouterView, useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BaseTabs, { TabItem } from '@/components/~global/BaseTabs.vue';
import BackButton from '@/components/~global/BackButton.vue';

const route = useRoute();
const router = useRouter();

interface EmployeeActions {
  edit?: () => void | Promise<void>;

  save?: () => void | Promise<void>;

  clone?: () => void | Promise<void>;

  delete?: () => void | Promise<void>;

  create?: () => void | Promise<void>;
}

const childRef = ref<any>(null);
const actions = ref<EmployeeActions>({});
const saving = ref(false);
const isCreateMode = computed(() => route.name === 'employee-create');
const isEditMode = computed(() => route.name === 'employee-edit');
const showTabs = computed(() => !isCreateMode.value && !isEditMode.value);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Employee';

  if (isEditMode.value) return 'Edit Employee';

  return 'Employee Data';
});

const allTabs: TabItem[] = [
  {
    id: 'detail',
    label: 'Detail',
    route: 'employee-detail',
  },

  {
    id: 'education',
    label: 'Education',
    route: 'education-employee',
  },

  {
    id: 'address',
    label: 'Address',
    route: 'employee-address',
  },
];

const currentTab = computed(() => {
  return allTabs.find((tab) => tab.route === route.name)?.id ?? 'detail';
});

const changeTab = (tab: TabItem) => {
  if (!tab.route || tab.route === route.name) return;

  router.push({
    name: tab.route,
    params: route.params,
  });
};

watch(
  childRef,
  (newComponentRef) => {
    if (newComponentRef?.actions) {
      actions.value = newComponentRef.actions;
    } else {
      actions.value = {};
    }
  },
  {
    immediate: true,
    flush: 'post',
  }
);
</script>
