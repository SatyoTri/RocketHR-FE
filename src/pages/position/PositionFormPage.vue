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
            permission="position.position.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            data-testid="btn-delete"
            permission="position.position.delete"
            @click="handleDelete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="position-form"
            :permission="
              isCreateMode
                ? 'position.position.create'
                : 'position.position.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.position.clone"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

    <PositionForm
      v-else
      :form="form"
      :is-edit-mode="isEditMode"
      :is-create-mode="isCreateMode"
      @submit="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

import type { DefaultResponse } from '@/types/response';

import type { Position } from '@/components/position/position';
import PositionForm from '@/components/position/PositionForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'position-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'position-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Position';
  return isEditMode.value ? 'Edit Position' : 'Position Detail';
});

const createEmptyForm = (): Position => ({
  id: null,
  name: null,
  code: null,
  startDate: null,
  endDate: null,
  organizationId: null,
  companyId: null,
  jobTitleId: null,
  positionLevelId: null,
  mppId: null,
  parentPositionId: null,
  fromGradeId: null,
  toGradeId: null,
  organizationType: null,
  remark: null,
  positionJobDescription: null,
  letterNo: null,
  isPositionUsed: false,
  isCommission: false,
});

const form = reactive<Position>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<Position>>(
      `/api/hcadmin/positions/${id}`
    );

    const data = response.data;

    Object.assign(form, data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Position data.',
    });
    console.error(e);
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

    await fetchDetail(id);
    router.back();
  } else {
    router.push({
      name: 'position-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Position' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Position?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/positions', form);

      notify({
        type: 'success',
        message: 'Position created successfully.',
      });

      router.push({ name: 'position' });
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/positions/${id}`, form);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      router.back();
    }
  } catch (e: any) {
    notify({
      type: 'error',
      message:
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save Position data.',
    });

    console.error(e);
  } finally {
    saving.value = false;
  }
};

const handleClone = () => {
  const clonedData = {
    ...form,
    id: null,
    code: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'position-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Position',
    message: `Are you sure you want to delete Position "${form.name ?? ''}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/positions/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Position deleted successfully.',
    });

    router.push({ name: 'position' });
  } catch (error: any) {
    notify({
      type: 'error',
      message:
        error?.response?.data?.message ||
        error?.message ||
        'Failed to delete Position.',
    });
    console.error(error);
  }
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      try {
        Object.assign(form, JSON.parse(cloned));
        form.id = null;
      } catch (error) {
        console.error('Failed to parse cloned Position data', error);
      }
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});

watch(
  () => route.params.id,
  (id, previousId) => {
    if (typeof id === 'string' && id !== previousId && !isCreateMode.value) {
      fetchDetail(id);
    }
  }
);

defineExpose({
  actions: {
    edit: {
      visible: true,
      permission: 'position.position.edit',
      execute: toggleEditMode,
    },
    save: {
      visible: true,
      permission: 'position.position.edit',
      execute: handleSave,
    },
    clone: {
      visible: true,
      permission: 'position.position.clone',
      detailOnly: true,
      execute: handleClone,
    },
    delete: {
      visible: true,
      permission: 'position.position.delete',
      execute: handleDelete,
    },
  },
});
</script>
