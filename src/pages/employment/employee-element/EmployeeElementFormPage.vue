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
            permission="employment.employee-element.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            :loading="saving"
            type="submit"
            form="employee-element-form"
            :permission="
              isCreateMode
                ? 'employment.employee-element.create'
                : 'employment.employee-element.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            @click="handleClone"
            permission="employment.employee-element.clone"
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
      <EmployeeElementForm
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
import type { EmployeeElement } from '@/components/employment/employee-element/employee-element';
import type { Employment } from '@/components/employment/employment';
import EmployeeElementForm from '@/components/employment/employee-element/EmployeeElementForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isEmploymentDetailMode = computed(() =>
  String(route.name).startsWith('employment-employee-element')
);
const isEmploymentLocked = computed(() => isEmploymentDetailMode.value);

const isCreateMode = computed(
  () =>
    route.name === 'employee-element-create' ||
    route.name === 'employment-employee-element-create'
);

const isEditMode = computed(
  () =>
    isCreateMode.value ||
    route.name === 'employee-element-edit' ||
    route.name === 'employment-employee-element-edit'
);

const recordId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.employeeElementId as string | undefined)
    : (route.params.id as string | undefined)
);

const employmentId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.id as string | undefined)
    : undefined
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Employee Element';
  return isEditMode.value ? 'Edit Employee Element' : 'Employee Element Detail';
});

const createEmptyForm = (): EmployeeElement => ({
  id: '',
  idBackup: undefined,
  name: undefined,
  employmentId:
    employmentId.value ||
    (route.query.employmentId as string) ||
    (history.state?.defaultEmploymentId as string) ||
    undefined,
  payrollPeriodId:
    (route.query.payrollPeriodId as string) ||
    (history.state?.defaultPayrollPeriodId as string) ||
    undefined,
  packageHeaderId: undefined,
  remark: undefined,
  processValue: undefined,
  previousValue: undefined,
  previousStartDate: undefined,
  previousEndDate: undefined,
  periodDate: undefined,
  startDate: undefined,
  endDate: undefined,
  payrollElementId: undefined,
  valueResult: undefined,
  settingId: undefined,
  isValid: false,
  isUpload: false,
  formulaCheck: false,
  extId: undefined,
  needSync: false,
  syncDate: undefined,
});

const form = reactive<EmployeeElement>(createEmptyForm());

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
    const response = await api.get<DefaultResponse<EmployeeElement>>(
      `/api/hcadmin/employee-elements/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Employee Element data.',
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
        name: 'employment-employee-element',
        params: { id: employmentId.value },
      });
    } else {
      router.back();
    }
  } else {
    router.push({
      name: isEmploymentDetailMode.value
        ? 'employment-employee-element-edit'
        : 'employee-element-edit',
      params: isEmploymentDetailMode.value
        ? { id: employmentId.value, employeeElementId: recordId.value }
        : { id: recordId.value },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Employee Element' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this employee element?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const {
      id,
      idBackup,
      createdDate,
      createdBy,
      modifiedDate,
      modifiedBy,
      uuid,
      employment,
      payrollPeriod,
      packageHeader,
      payrollElement,
      setting,
      ...payload
    } = form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/employee-elements', payload);

      notify({
        type: 'success',
        message: 'Employee element created successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-employee-element',
          params: { id: employmentId.value },
        });
      } else {
        router.back();
      }
    } else {
      const idParam = recordId.value;
      if (!idParam) throw new Error('Employee element ID is required.');

      await api.put(`/api/hcadmin/employee-elements/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-employee-element',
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
    idBackup: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: isEmploymentDetailMode.value
      ? 'employment-employee-element-create'
      : 'employee-element-create',
    ...(isEmploymentDetailMode.value
      ? { params: { id: employmentId.value } }
      : {}),
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(async () => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      Object.assign(form, JSON.parse(cloned));
      form.id = '';
      form.idBackup = undefined;
    }

    await fetchEmployment();
    return;
  }

  if (recordId.value) {
    fetchDetail(recordId.value);
  }
});
</script>
