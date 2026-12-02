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
            permission="position.cost-center.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="position.cost-center.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="cost-center-form"
            :permission="
              isCreateMode
                ? 'position.cost-center.create'
                : 'position.cost-center.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.cost-center.clone"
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
      <CostCenterForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleSave"
      />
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

import { CostCenter } from '@/components/position/cost-center/cost-center';
import CostCenterForm from '@/components/position/cost-center/CostCenterForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'cost-center-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'cost-center-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Cost Center';
  return isEditMode.value ? 'Edit Cost Center' : 'Cost Center Detail';
});

const createEmptyForm = (): CostCenter => ({
  id: null,
  name: null,
  code: null,
  displayOrder: null as unknown as number,
  showOnReport: false,
  recordType: null,
});

const form = reactive<CostCenter>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<CostCenter>>(
      `/api/hcadmin/cost-centers/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Cost Center.',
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
      name: 'cost-center-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Cost Center' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Cost Center?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const { id, ...payload } = form;
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/cost-centers', payload);

      notify({
        type: 'success',
        message: 'Cost Center created successfully.',
      });

      router.push({
        name: 'cost-center',
      });
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/cost-centers/${id}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      router.back();
    }
  } catch (e: any) {
    notify({
      type: 'error',
      message: e.message || 'Failed to save data.',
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
    name: 'cost-center-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Cost Center',
    message: `Are you sure you want to delete Cost Center "${
      form.name ?? ''
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/cost-centers/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Cost Center deleted successfully.',
    });

    router.push({ name: 'cost-center' });
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Cost Center.',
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
