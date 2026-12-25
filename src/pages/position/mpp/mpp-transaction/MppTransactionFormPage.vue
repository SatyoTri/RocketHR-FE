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
            permission="position.mpp-transaction.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="mpp-transaction-form"
            :permission="
              isCreateMode
                ? 'position.mpp-transaction.create'
                : 'position.mpp-transaction.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode && !isCreateMode"
            color="secondary"
            size="small"
            permission="position.mpp-transaction.delete"
            @click="handleDelete"
          >
            Delete
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.mpp-transaction.clone"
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
      <MppTransactionForm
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
import type { MppTransaction } from '@/components/position/mpp/mpp-transaction/mpp-transaction';
import MppTransactionForm from '@/components/position/mpp/mpp-transaction/MppTransactionForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'mpp-transaction-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'mpp-transaction-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create MPP Transaction';
  return isEditMode.value ? 'Edit MPP Transaction' : 'MPP Transaction Detail';
});

const createEmptyForm = (): MppTransaction => ({
  id: '',
  name: undefined,
  requestNo: undefined,
  requestType: undefined,
  requestDate: undefined,
  remark: undefined,
  requestEmploymentId: undefined,
  effectiveDate: undefined,
  mppIdDest:
    (route.query.mppIdDest as string) ||
    (route.query.mppDestinationId as string) ||
    (history.state?.defaultMppIdDest as string) ||
    (history.state?.defaultMppDestinationId as string) ||
    undefined,
  mppAwal: undefined,
  mppSwitch: undefined,
  mppAdditional: undefined,
  mppFinal: undefined,
  mpeFinal: undefined,
  startDate: undefined,
  endDate: undefined,
  mppIdSource:
    (route.query.mppIdSource as string) ||
    (route.query.mppOriginId as string) ||
    (history.state?.defaultMppIdSource as string) ||
    (history.state?.defaultMppOriginId as string) ||
    undefined,
  mppAwalSource: undefined,
  mppSwitchSource: undefined,
  mppAdditionalSource: undefined,
  mppFinalSource: undefined,
  mpeFinalSource: undefined,
  mppAddChanges: undefined,
  startDateSource: undefined,
  endDateSource: undefined,
  extId: undefined,
  needSync: true,
});

const form = reactive<MppTransaction>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<MppTransaction>>(
      `/api/hcadmin/mpp-transactions/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load MPP Transaction data.',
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
      name: 'mpp-transaction-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create MPP Transaction' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this MPP Transaction?'
      : 'Save changes?',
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
    delete payload.uuid;
    delete payload.syncDate;
    delete payload.mppDest;
    delete payload.mppSource;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/mpp-transactions', payload);

      notify({
        type: 'success',
        message: 'MPP Transaction created successfully.',
      });

      router.push({ name: 'mpp-transaction' });
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/mpp-transactions/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      router.back();
    }
  } catch (e: any) {
    notify({
      type: 'error',
      message: e?.message || 'Failed to save data.',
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
    requestNo: undefined,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'mpp-transaction-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete MPP Transaction',
    message: `Are you sure you want to delete MPP Transaction "${form.name ?? ''}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });
  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/mpp-transactions/${route.params.id}`);
    notify({ type: 'success', message: 'MPP Transaction deleted successfully.' });
    router.push({ name: 'mpp-transaction' });
  } catch (error) {
    notify({
      type: 'error',
      message: error instanceof Error
        ? error.message
        : 'Failed to delete MPP Transaction.',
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

    const mppIdDest = route.query.mppIdDest;
    if (typeof mppIdDest === 'string') {
      form.mppDest = {
        id: mppIdDest,
        name:
          typeof route.query.mppNameDest === 'string'
            ? route.query.mppNameDest
            : null,
        companyOfficeId: null,
        picPositionId: null,
        positionGroupId: null,
        type: null,
      };
    }

    const mppIdSource = route.query.mppIdSource;
    if (typeof mppIdSource === 'string') {
      form.mppSource = {
        id: mppIdSource,
        name:
          typeof route.query.mppNameSource === 'string'
            ? route.query.mppNameSource
            : null,
        companyOfficeId: null,
        picPositionId: null,
        positionGroupId: null,
        type: null,
      };
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
