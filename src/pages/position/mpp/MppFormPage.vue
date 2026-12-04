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
            permission="position.mpp.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="mpp-form"
            :permission="
              isCreateMode ? 'position.mpp.create' : 'position.mpp.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode && !isCreateMode"
            color="secondary"
            size="small"
            permission="position.mpp.delete"
            @click="handleDelete"
          >
            Delete
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.mpp.clone"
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
      <MppForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleSave"
      />

      <template v-if="!isEditMode && form.id">
        <CollabsibleSection title="MPP Detail" :default-open="true">
          <template #header-actions>
            <Button
              color="secondary"
              size="small"
              permission="position.mpp-detail.create"
              @click="goCreateMppDetail"
            >
              Add MPP Detail
            </Button>
          </template>
          <MppDetailTable :search-keyword="''" :mpp-id="form.id" />
        </CollabsibleSection>

        <CollabsibleSection
          title="MPP Transaction (Position Group Code Origin)"
          :default-open="false"
        >
          <template #header-actions>
            <Button
              color="secondary"
              size="small"
              permission="position.mpp-transaction.create"
              @click="goCreateMppTransaction('origin')"
            >
              Add MPP Transaction
            </Button>
          </template>
          <MppTransactionTable :search-keyword="''" :mpp-origin-id="form.id" />
        </CollabsibleSection>

        <CollabsibleSection
          title="MPP Transaction (Position Group Code Destination)"
          :default-open="false"
        >
          <template #header-actions>
            <Button
              color="secondary"
              size="small"
              permission="position.mpp-transaction.create"
              @click="goCreateMppTransaction('destination')"
            >
              Add MPP Transaction
            </Button>
          </template>
          <MppTransactionTable
            :search-keyword="''"
            :mpp-destination-id="form.id"
          />
        </CollabsibleSection>
      </template>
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

import type { MPP } from '@/components/position/mpp/mpp';
import MppForm from '@/components/position/mpp/MppForm.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import MppDetailTable from '@/components/position/mpp/mpp-detail/MppDetailTable.vue';
import MppTransactionTable from '@/components/position/mpp/mpp-transaction/MppTransactionTable.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'mpp-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'mpp-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create MPP';
  return isEditMode.value ? 'Edit MPP' : 'MPP Master Detail';
});

const createEmptyForm = (): MPP => ({
  name: null,
  companyOfficeId: null,
  picPositionId: null,
  positionGroupId: null,
  type: null,
  startDate: null,
  endDate: null,
});

const form = reactive<MPP>(createEmptyForm());

const goCreateMppDetail = () => {
  router.push({
    name: 'mpp-details-create',
    query: {
      mppId: form.id,
      mppName: form.name ?? '',
    },
  });
};

const goCreateMppTransaction = (direction: 'origin' | 'destination') => {
  const isOrigin = direction === 'origin';
  router.push({
    name: 'mpp-transaction-create',
    query: isOrigin
      ? { mppIdSource: form.id, mppNameSource: form.name ?? '' }
      : { mppIdDest: form.id, mppNameDest: form.name ?? '' },
  });
};

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<MPP>>(
      `/api/hcadmin/mpps/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data MPP.',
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
      name: 'mpp-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create MPP' : 'Save Changes',
    message: isCreateMode.value ? 'Create this MPP?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      const payload = { ...form };
      delete payload.id;

      await api.post('/api/hcadmin/mpps', payload);

      notify({
        type: 'success',
        message: 'MPP created successfully.',
      });

      router.back();
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/mpps/${id}`, form);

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
    name: 'mpp-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete MPP',
    message: `Are you sure you want to delete MPP "${form.name ?? ''}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });
  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/mpps/${route.params.id}`);
    notify({ type: 'success', message: 'MPP deleted successfully.' });
    router.push({ name: 'mpp' });
  } catch (error) {
    notify({
      type: 'error',
      message: error instanceof Error ? error.message : 'Failed to delete MPP.',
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

    const positionGroupId = route.query.positionGroupId;
    if (typeof positionGroupId === 'string') {
      const positionGroupName = route.query.positionGroupName;
      form.positionGroupId = positionGroupId;
      form.positionGroup = {
        id: positionGroupId,
        name: typeof positionGroupName === 'string' ? positionGroupName : null,
        code: null,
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
