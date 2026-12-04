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
            permission="position.mpp-detail.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="mpp-detail-form"
            :permission="
              isCreateMode
                ? 'position.mpp-detail.create'
                : 'position.mpp-detail.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode && !isCreateMode"
            color="secondary"
            size="small"
            permission="position.mpp-detail.delete"
            @click="handleDelete"
          >
            Delete
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.mpp-detail.clone"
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

    <MppDetailForm
      v-else
      :form="form"
      :is-edit-mode="isEditMode"
      :is-create-mode="isCreateMode"
      @submit="handleSave"
    />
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
import type { MppDetail } from '@/components/position/mpp/mpp-detail/mpp-detail';
import MppDetailForm from '@/components/position/mpp/mpp-detail/MppDetailForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'mpp-details-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'mpp-details-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create MPP Detail';
  return isEditMode.value ? 'Edit MPP Detail' : 'MPP Detail View';
});

const createEmptyForm = (): MppDetail => ({
  mppId: null,
  name: null,
  mppAwal: null,
  mppSwitch: null,
  mppAdditional: null,
  mpeMtf: null,
  mpeOhc: null,
  startDate: null,
  endDate: null,
  mppName: null,
});

const form = reactive<MppDetail>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<MppDetail>>(
      `/api/hcadmin/mpp-details/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data MPP Detail.',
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
      name: 'mpp-details-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create MPP Detail' : 'Save Changes',
    message: isCreateMode.value ? 'Create this MPP Detail?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      const payload = { ...form };
      delete payload.id;

      await api.post('/api/hcadmin/mpp-details', payload);

      notify({
        type: 'success',
        message: 'MPP Detail created successfully.',
      });

      router.back();
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/mpp-details/${id}`, form);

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
    id: '', // Reset ID untuk clone
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'mpp-details-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete MPP Detail',
    message: `Are you sure you want to delete MPP Detail "${form.name ?? ''}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });
  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/mpp-details/${route.params.id}`);
    notify({ type: 'success', message: 'MPP Detail deleted successfully.' });
    router.push({ name: 'mpp-details' });
  } catch (error) {
    notify({
      type: 'error',
      message: error instanceof Error ? error.message : 'Failed to delete MPP Detail.',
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

    const mppId = route.query.mppId;
    if (typeof mppId === 'string') {
      form.mppId = mppId;
      form.mppName =
        typeof route.query.mppName === 'string' ? route.query.mppName : null;
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
