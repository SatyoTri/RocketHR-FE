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
            permission="company.employee-discipline.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            :loading="saving"
            type="submit"
            form="employee-discipline-form"
            :permission="
              isCreateMode
                ? 'company.employee-discipline.create'
                : 'company.employee-discipline.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            @click="handleClone"
            permission="company.employee-discipline.clone"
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
      <EmployeeDisciplineForm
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
import type { EmployeeDiscipline } from '@/components/company/discipline/discipline';
import type { Employment } from '@/components/employment/employment';
import EmployeeDisciplineForm from '@/components/company/discipline/EmployeeDisciplineForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isEmploymentDetailMode = computed(() =>
  String(route.name).startsWith('employment-employee-discipline')
);
const isEmploymentLocked = computed(() => isEmploymentDetailMode.value);

const isCreateMode = computed(
  () =>
    route.name === 'employee-discipline-create' ||
    route.name === 'employment-employee-discipline-create'
);

const isEditMode = computed(
  () =>
    isCreateMode.value ||
    route.name === 'employee-discipline-edit' ||
    route.name === 'employment-employee-discipline-edit'
);

const recordId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.employeeDisciplineId as string | undefined)
    : (route.params.id as string | undefined)
);

const employmentId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.id as string | undefined)
    : undefined
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Employee Discipline';
  return isEditMode.value
    ? 'Edit Employee Discipline'
    : 'Employee Discipline Detail';
});

const createEmptyForm = (): EmployeeDiscipline => ({
  id: '',
  idBackup: undefined,
  employmentIdBackup: undefined,
  disciplineIdBackup: undefined,
  inputDate: undefined,
  startDate: undefined,
  endDate: undefined,
  violationType: undefined,
  syncDate: undefined,
  extId: undefined,
  employmentIdRequestorBackup: undefined,
  companyRegulationType1Backup: undefined,
  companyRegulationType2Backup: undefined,
  companyRegulationType3Backup: undefined,
  companyRegulationType4Backup: undefined,
  companyRegulationType5Backup: undefined,
  letterNo: undefined,
  validationDate: undefined,
  validateBy: undefined,
  isDeleted: false,
  companyRegulationType3: undefined,
  employmentId:
    employmentId.value ||
    (route.query.employmentId as string) ||
    (history.state?.defaultEmploymentId as string) ||
    undefined,
  companyRegulationType2: undefined,
  companyRegulationType1: undefined,
  companyRegulationType5: undefined,
  companyRegulationType4: undefined,
  employmentIdRequestor: undefined,
  isActive: false,
  disciplineCategory: undefined,
  disciplineId:
    (route.query.disciplineId as string) ||
    (history.state?.defaultDisciplineId as string) ||
    undefined,
});

const form = reactive<EmployeeDiscipline>(createEmptyForm());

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
    const response = await api.get<DefaultResponse<EmployeeDiscipline>>(
      `/api/hcadmin/employee-disciplines/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Employee Discipline data.',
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
        name: 'employment-discipline',
        params: { id: employmentId.value },
      });
    } else {
      router.back();
    }
  } else {
    router.push({
      name: isEmploymentDetailMode.value
        ? 'employment-employee-discipline-edit'
        : 'employee-discipline-edit',
      params: isEmploymentDetailMode.value
        ? { id: employmentId.value, employeeDisciplineId: recordId.value }
        : { id: recordId.value },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Employee Discipline' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this employee discipline record?'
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
      letterNo,
      createdDate,
      createdBy,
      modifiedDate,
      modifiedBy,
      uuid,
      employment,
      employmentRequestor,
      discipline,
      ...payload
    } = form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/employee-disciplines', payload);

      notify({
        type: 'success',
        message: 'Employee discipline created successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-discipline',
          params: { id: employmentId.value },
        });
      } else {
        router.back();
      }
    } else {
      const idParam = recordId.value;
      if (!idParam) throw new Error('Employee discipline ID is required.');

      await api.put(`/api/hcadmin/employee-disciplines/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-discipline',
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
    letterNo: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: isEmploymentDetailMode.value
      ? 'employment-employee-discipline-create'
      : 'employee-discipline-create',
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
      form.letterNo = undefined;
    }

    await fetchEmployment();
    return;
  }

  if (recordId.value) {
    fetchDetail(recordId.value);
  }
});
</script>
