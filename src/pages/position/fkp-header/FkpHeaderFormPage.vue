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
            permission="position.fkp-header.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="fkp-header-form"
            :permission="
              isCreateMode
                ? 'position.fkp-header.create'
                : 'position.fkp-header.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode && !isCreateMode"
            color="secondary"
            size="small"
            permission="position.fkp-header.delete"
            @click="handleDelete"
          >
            Delete
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.fkp-header.clone"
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
      <FkpHeaderForm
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
import type { FkpHeader } from '@/components/position/fkp-header/fkp-header';
import FkpHeaderForm from '@/components/position/fkp-header/FkpHeaderForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'fkp-header-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'fkp-header-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create FKP Header';
  return isEditMode.value ? 'Edit FKP Header' : 'FKP Header Detail';
});

const createEmptyForm = (): FkpHeader => ({
  id: '',
  type: undefined,
  requestNo: undefined,
  requestDate: undefined,
  remark: undefined,
  nbrNeed: undefined,
  fulfillDate: undefined,
  closedDate: undefined,
  closedByKarirpad: false,
  jobdescr: undefined,
  minAge: undefined,
  maxAge: undefined,
  genderId: undefined,
  experience: undefined,
  skill: undefined,
  status: undefined,
  slaTargetDays: undefined,
  mppFinal: undefined,
  mpeFinal: undefined,
  mppAvailable: undefined,
  positionId: undefined,
  requestEmploymentId: undefined,
  totalMppNow: undefined,
  totalExistingNow: undefined,
});

const form = reactive<FkpHeader>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<FkpHeader>>(
      `/api/hcadmin/fkp-headers/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load FKP Header data.',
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
      name: 'fkp-header-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create FKP Header' : 'Save Changes',
    message: isCreateMode.value ? 'Create this FKP Header?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const payload = { ...form };
    delete payload.id;
    delete payload.createdDate;
    delete payload.createdBy;
    delete payload.modifiedDate;
    delete payload.modifiedBy;
    delete payload.requestEmployment;
    delete payload.position;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/fkp-headers', payload);

      notify({
        type: 'success',
        message: 'FKP Header created successfully.',
      });

      router.back();
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/fkp-headers/${idParam}`, payload);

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
    id: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'fkp-header-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete FKP Header',
    message: `Are you sure you want to delete FKP Header "${form.requestNo ?? ''}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });
  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/fkp-headers/${route.params.id}`);
    notify({ type: 'success', message: 'FKP Header deleted successfully.' });
    router.push({ name: 'fkp-header' });
  } catch (error) {
    notify({
      type: 'error',
      message: error instanceof Error ? error.message : 'Failed to delete FKP Header.',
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
