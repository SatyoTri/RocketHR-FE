<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton />
        <div>
          <h1 class="title is-4 mb-1">{{ pageTitle }}</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            @click="toggleEditMode"
            permission="position.position-group.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="position-group-form"
            :permission="
              isCreateMode
                ? 'position.position-group.create'
                : 'position.position-group.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="position.position-group.delete"
          >
            Delete
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.position-group.clone"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

    <div v-else>
      <PositionGroupForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleSave"
      />

      <div v-if="!isCreateMode && form.id" class="mt-6">
        <CollabsibleSection title="MPP List" :default-open="true">
          <template #header-actions>
            <Button
              color="secondary"
              size="small"
              @click="goCreateMpp"
              permission="position.mpp.create"
            >
              Add MPP
            </Button>
          </template>

          <MppTable :search-keyword="''" :position-group-id="form.id" />
        </CollabsibleSection>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

import type { DefaultResponse } from '@/types/response';

import type { PositionGroup } from '@/components/position/position-group/position-group';
import PositionGroupForm from '@/components/position/position-group/PositionGroupForm.vue';
import MppTable from '@/components/position/mpp/MppTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const goCreateMpp = () => {
  router.push({
    name: 'mpp-create',
    query: {
      positionGroupId: form.id ?? '',
      positionGroupName: form.name ?? '',
    },
  });
};

const isCreateMode = computed(() => route.name === 'position-group-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'position-group-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Position Group';
  return isEditMode.value ? 'Edit Position Group' : 'Position Group Detail';
});

const createEmptyForm = (): PositionGroup => ({
  id: null,
  name: null,
  code: null,
  organizationGroupId: null,
});

const form = reactive<PositionGroup>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<PositionGroup>>(
      `/api/hcadmin/position-groups/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Position Group.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const id = route.params.id as string;

  if (isEditMode.value) {
    const ok = await confirm({
      title: 'Discard Changes?',
      message:
        'Are you sure you want to cancel? Any unsaved changes will be lost.',
      confirmText: 'Yes, Discard',
      cancelText: 'No',
      type: 'is-danger',
    });

    if (!ok) return;

    fetchDetail(id);
    router.back();
  } else {
    router.push({
      name: 'position-group-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Position Group' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Position Group?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/position-groups', {
        ...form,
        id: undefined,
      });

      notify({
        type: 'success',
        message: 'Position Group created successfully.',
      });

      router.back();
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/position-groups/${id}`, form);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      router.back();
    }
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to save data.',
    });

    console.error(e);
  } finally {
    saving.value = false;
  }
};

const handleClone = () => {
  const clonedData = {
    ...form,
    id: '',
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'position-group-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Position Group',
    message: `Are you sure you want to delete Position Group "${
      form.name ?? ''
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/position-groups/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Position Group deleted successfully.',
    });

    router.push({ name: 'position-group' });
  } catch (error: unknown) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Failed to delete Position Group.',
    });
    console.error(error);
  }
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      Object.assign(form, JSON.parse(cloned));
      form.id = '';
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
