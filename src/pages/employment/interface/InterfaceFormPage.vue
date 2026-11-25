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
            permission="employment.interface.edit"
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
            permission="employment.interface.view"
            @click="handleDelete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="primary"
            size="small"
            :loading="saving"
            type="submit"
            form="interface-form"
            :permission="
              isCreateMode
                ? 'employment.interface.create'
                : 'employment.interface.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            @click="handleClone"
            permission="employment.interface.clone"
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
      <InterfaceForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        :is-employment-locked="isEmploymentLocked"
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
import type { InterfaceDTO } from '@/components/employment/interface/interface';
import type { Employment } from '@/components/employment/employment';
import InterfaceForm from '@/components/employment/interface/InterfaceForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isEmploymentDetailMode = computed(() =>
  String(route.name).startsWith('employment-interface')
);
const isEmploymentLocked = computed(() => isEmploymentDetailMode.value);

const isCreateMode = computed(
  () =>
    route.name === 'interface-create' ||
    route.name === 'employment-interface-create'
);

const isEditMode = computed(
  () =>
    isCreateMode.value ||
    route.name === 'interface-edit' ||
    route.name === 'employment-interface-edit'
);

const recordId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.interfaceId as string | undefined)
    : (route.params.id as string | undefined)
);

const employmentId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.id as string | undefined)
    : undefined
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Interface';
  return isEditMode.value ? 'Edit Interface' : 'Interface Detail';
});

const createEmptyForm = (): InterfaceDTO => ({
  id: '',
  employmentId:
    employmentId.value ||
    (route.query.employmentId as string) ||
    (history.state?.defaultEmploymentId as string) ||
    undefined,
  startDate: undefined,
  endDate: undefined,
  index1: undefined,
  index2: undefined,
  index3: undefined,
  index4: undefined,
  indexValueTotal: undefined,
  overtimeHour: undefined,
  totalOvertime: undefined,
  totalOvertimeMeal: undefined,
  totalWorkMonth: undefined,
  totalWorkMonthWorkDay: undefined,
  totalNoWorkAttend: undefined,
  totalNoWorkAttendWorkDay: undefined,
  totalNoWorkAttendBefore: undefined,
  totalNoWorkAttendWorkDayBefore: undefined,
  paymentStartDate: undefined,
  payrollName: undefined,
  extId: undefined,
  totalWorkMonthBefore: undefined,
  actualWorkAttendBefore: undefined,
  actualWorkAttend: undefined,
  payrollPeriodId: undefined,
  packageHeaderId: undefined,
  overtimeInIndex: undefined,
  overtimeOutIndex: undefined,
  overtimeIndexAdjustment: undefined,
  mealOvertimeAdjustment: undefined,
  resultSync: undefined,
});

const form = reactive<InterfaceDTO>(createEmptyForm());

const fetchEmployment = async () => {
  if (!employmentId.value) return;

  form.employmentId = employmentId.value;

  try {
    const response = await api.get<DefaultResponse<Employment>>(
      `/api/hcadmin/employments/${employmentId.value}`
    );
    form.employment = response.data;
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to load employment data.',
    });
    console.error(error);
  }
};

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<InterfaceDTO>>(
      `/api/hcadmin/interfaces/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Attendance Result data.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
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

    if (isEmploymentDetailMode.value && employmentId.value) {
      router.push({
        name: 'employment-interface',
        params: { id: employmentId.value },
      });
    } else {
      router.back();
    }
  } else {
    router.push({
      name: isEmploymentDetailMode.value
        ? 'employment-interface-edit'
        : 'interface-edit',
      params: isEmploymentDetailMode.value
        ? { id: employmentId.value, interfaceId: recordId.value }
        : { id: recordId.value },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Attendance Result' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this attendance result?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const {
      id,
      createdDate,
      createdBy,
      modifiedDate,
      modifiedBy,
      employment,
      ...payload
    } = form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/interfaces', payload);

      notify({
        type: 'success',
        message: 'Attendance result created successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-interface',
          params: { id: employmentId.value },
        });
      } else {
        router.back();
      }
    } else {
      const idParam = recordId.value;
      if (!idParam) throw new Error('Interface ID is required.');

      await api.put(`/api/hcadmin/interfaces/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-interface',
          params: { id: employmentId.value },
        });
      } else {
        router.back();
      }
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
    name: isEmploymentDetailMode.value
      ? 'employment-interface-create'
      : 'interface-create',
    ...(isEmploymentDetailMode.value
      ? { params: { id: employmentId.value } }
      : {}),
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Attendance Result',
    message: 'Are you sure you want to delete this Attendance Result record?',
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/interfaces/${recordId.value}`);

    notify({
      type: 'success',
      message: 'Attendance Result deleted successfully.',
    });

    if (isEmploymentDetailMode.value && employmentId.value) {
      router.push({
        name: 'employment-interface',
        params: { id: employmentId.value },
      });
    } else {
      router.back();
    }
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to delete Attendance Result';
    notify({
      type: 'error',
      message,
    });
    console.error(error);
  }
};

onMounted(async () => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      Object.assign(form, JSON.parse(cloned));
      form.id = '';
    }

    await fetchEmployment();
    return;
  }

  if (recordId.value) {
    fetchDetail(recordId.value);
  }
});

defineExpose({
  actions: {
    edit: {
      visible: true,
      permission: 'employment.interface.edit',
      execute: toggleEditMode,
    },
    save: {
      visible: true,
      permission: 'employment.interface.edit',
      execute: handleSave,
    },
    clone: {
      visible: true,
      permission: 'employment.interface.clone',
      detailOnly: true,
      execute: handleClone,
    },
    delete: {
      visible: true,
      permission: 'employment.interface.delete',
      execute: handleDelete,
    },
  },
});
</script>
