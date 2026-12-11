<template>
  <div>
    <div v-if="!isInTabs" class="level mb-5">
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
            permission="employment.employment.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode"
            color="danger"
            light
            size="small"
            icon-left="fas fa-trash"
            data-testid="btn-delete"
            permission="employment.employment.delete"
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
            form="employment-form"
            :permission="
              isCreateMode
                ? 'employment.employment.create'
                : 'employment.employment.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            @click="handleClone"
            permission="employment.employment.clone"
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
      <EmploymentForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleSave"
      />
    </div>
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

import type { Employment } from '@/components/employment/employment';
import EmploymentForm from '@/components/employment/EmploymentForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'employment-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'employment-edit'
);

const isInTabs = computed(() =>
  route.matched.some((record) => record.name === 'employment-detail-layout')
);

const pageTitle = computed(() => {
  if (isCreateMode.value) {
    return 'Create Employment';
  }

  return isEditMode.value ? 'Edit Employment' : 'Employment Detail';
});

const createEmptyForm = (): Employment => ({
  id: '',
  createdDate: undefined,

  employeeId: null,

  effectiveDate: undefined,
  terminationDate: undefined,
  terminationNotes: undefined,

  officialEndDate: undefined,

  name: null,
  legalEntityId: undefined,

  developmentProgram: undefined,

  lengthOfService: undefined,

  employee: undefined,

  companyOs: undefined,
  employeeStatus: undefined,
  remark: undefined,

  eligibleForHire: false,

  startDateContract: undefined,
  endDateContract: undefined,
  endDateProbationDate: undefined,

  letterNo: undefined,
  resignationCode: undefined,
  reasonCode: undefined,
  severanceType: undefined,

  payThruDate: undefined,

  pageReport: undefined,
  employeeIdEstar: undefined,
});

const form = reactive<Employment>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<Employment>>(
      `/api/hcadmin/employments/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Employment data.',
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

    if (!ok) {
      return;
    }

    await fetchDetail(id);

    router.back();
  } else {
    router.push({
      name: 'employment-edit',
      params: {
        id,
      },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Employment' : 'Save Changes',

    message: isCreateMode.value ? 'Create this Employment?' : 'Save changes?',

    confirmText: isCreateMode.value ? 'Create' : 'Save',

    type: 'is-success',
  });

  if (!ok) {
    return;
  }

  saving.value = true;

  try {
    const {
      id,
      employee,
      createdDate,
      createdBy,
      modifiedDate,
      modifiedBy,

      ...payload
    } = form as any;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/employments', payload);

      notify({
        type: 'success',
        message: 'Employment created successfully.',
      });

      router.push({
        name: 'employment',
      });
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/employments/${idParam}`, payload);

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
        'Failed to save Employment data.',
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
    name: 'employment-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async (row: Employment) => {
  const isConfirmed = await confirm({
    title: 'Delete Employment',
    message: `Are you sure you want to delete this Employment record?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/employments/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Employment deleted successfully.',
    });

    router.back();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Employment',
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

        form.id = '';
      } catch (error) {
        console.error('Failed to parse cloned Employment data', error);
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
      permission: 'employment.employment.edit',
      execute: toggleEditMode,
    },
    save: {
      visible: true,
      get permission() {
        return isCreateMode.value
          ? 'employment.employment.create'
          : 'employment.employment.edit';
      },
      execute: handleSave,
    },
    clone: {
      visible: true,
      permission: 'employment.employment.clone',
      detailOnly: true,
      execute: handleClone,
    },
    delete: {
      visible: true,
      permission: 'employment.employment.delete',
      execute: handleDelete,
    },
  },
});
</script>
