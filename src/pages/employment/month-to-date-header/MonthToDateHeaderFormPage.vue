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
            permission="employment.month-to-date-header.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            :loading="saving"
            type="submit"
            form="month-to-date-header-form"
            :permission="
              isCreateMode
                ? 'employment.month-to-date-header.create'
                : 'employment.month-to-date-header.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            @click="handleClone"
            permission="employment.month-to-date-header.clone"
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
      <MonthToDateHeaderForm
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
import type { MonthToDateHeader } from '@/components/employment/month-to-date-header/month-to-date-header';
import type { Employment } from '@/components/employment/employment';
import MonthToDateHeaderForm from '@/components/employment/month-to-date-header/MonthToDateHeaderForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isEmploymentDetailMode = computed(() =>
  String(route.name).startsWith('employment-month-to-date-header')
);
const isEmploymentLocked = computed(() => isEmploymentDetailMode.value);

const isCreateMode = computed(
  () =>
    route.name === 'month-to-date-header-create' ||
    route.name === 'employment-month-to-date-header-create'
);

const isEditMode = computed(
  () =>
    isCreateMode.value ||
    route.name === 'month-to-date-header-edit' ||
    route.name === 'employment-month-to-date-header-edit'
);

const recordId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.monthToDateHeaderId as string | undefined)
    : (route.params.id as string | undefined)
);

const employmentId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.id as string | undefined)
    : undefined
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Month To Date Header';
  return isEditMode.value
    ? 'Edit Month To Date Header'
    : 'Month To Date Header Detail';
});

const createEmptyForm = (): MonthToDateHeader => ({
  id: '',
  employmentIdBackup: undefined,
  positionIdBackup: undefined,
  organizationIdBackup: undefined,
  locationIdBackup: undefined,
  companyOfficeIdBackup: undefined,
  accountName: undefined,
  bankAccount: undefined,
  processType: undefined,
  paymentStartDate: undefined,
  taxAllowance: undefined,
  taxGross: undefined,
  totalAllowance: undefined,
  totalDeduction: undefined,
  takeHomePay: undefined,
  taxStatus: undefined,
  extId: undefined,
  syncDate: undefined,
  employmentId:
    employmentId.value ||
    (route.query.employmentId as string) ||
    (history.state?.defaultEmploymentId as string) ||
    undefined,
  positionId: undefined,
  companyOfficeId: undefined,
  organizationId: undefined,
  locationId: undefined,
  companyId: undefined,
  employeeId: undefined,
  payrollPeriodId:
    (route.query.payrollPeriodId as string) ||
    (history.state?.defaultPayrollPeriodId as string) ||
    undefined,
  packageHeaderId: undefined,
  homeBaseId: undefined,
  jobTitleId: undefined,
  positionLevelId: undefined,
  gradeId: undefined,
  taxLocationId: undefined,
  loanId: undefined,
  costCenterId: undefined,
  bankId: undefined,
  name: undefined,
  employeeStatus: undefined,
  maritalStatus: undefined,
  taxType: undefined,
  terminateProcess: false,
  periodDate: undefined,
  periodDateInMonth: undefined,
  remark: undefined,
  workLocationName: undefined,
  companyOfficeName: undefined,
  organizationName: undefined,
  homeBaseName: undefined,
  jobTitleName: undefined,
  positionName: undefined,
  positionLevelName: undefined,
  gradeName: undefined,
  taxLocationName: undefined,
  loanName: undefined,
  costCenterName: undefined,
  taxFileNo: undefined,
  bankTransferType: undefined,
  bankLocation: undefined,
  bankCode: undefined,
  bankCity: undefined,
  phBrutoSpt: undefined,
  ytdTaxAllowance: undefined,
  taxAllowanceExEmployee: undefined,
  ytdAgentPkp: undefined,
  agentPkp: undefined,
  ytdTaxGross: undefined,
  taxPenalty: undefined,
  totalTax: undefined,
  taxSaving: undefined,
  totalAllowanceReport: undefined,
  totalDeductionReport: undefined,
  takeHomePayReport: undefined,
  totalAllowancePayslip: undefined,
  totalDeductionPayslip: undefined,
  takeHomePayPayslip: undefined,
  ptkp: undefined,
  otherPtkp: undefined,
  ytdOtherPtkp: undefined,
  nettBjbt: undefined,
  grossBjbt: undefined,
  percentageBjbt: undefined,
  reggrossIncome: undefined,
  irreggrossIncome: undefined,
  regnetIncome: undefined,
  irregnetIncome: undefined,
  ytdReggrossIncome: undefined,
  ytdIrreggrossIncome: undefined,
  ytdRegnetIncome: undefined,
  ytdIrregnetIncome: undefined,
  taxMonthlyReggross: undefined,
  taxMonthlyIrreggross: undefined,
  taxMonthlyRegnet: undefined,
  taxMonthlyIrregnet: undefined,
  ytdTaxReggross: undefined,
  ytdTaxIrreggross: undefined,
  ytdTaxRegnet: undefined,
  ytdTaxIrregnet: undefined,
  reggrossIncomeYearly: undefined,
  regnetIncomeYearly: undefined,
  regnetIncome12: undefined,
  ytdNetIncome: undefined,
  monthLeft: undefined,
  taxMonthlyReggrossLog: undefined,
  taxMonthlyIrreggrossLog: undefined,
  taxMonthlyRegnetLog: undefined,
  taxMonthlyIrregnetLog: undefined,
  taxMonthlyReggrossAdjust: undefined,
  taxMonthlyIrreggrossAdjust: undefined,
  taxMonthlyRegnetAdjust: undefined,
  taxMonthlyIrregnetAdjust: undefined,
});

const form = reactive<MonthToDateHeader>(createEmptyForm());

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
    const response = await api.get<DefaultResponse<MonthToDateHeader>>(
      `/api/hcadmin/month-to-date-headers/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Month To Date Header data.',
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
        name: 'employment-month-to-date-header',
        params: { id: employmentId.value },
      });
    } else {
      router.back();
    }
  } else {
    router.push({
      name: isEmploymentDetailMode.value
        ? 'employment-month-to-date-header-edit'
        : 'month-to-date-header-edit',
      params: isEmploymentDetailMode.value
        ? { id: employmentId.value, monthToDateHeaderId: recordId.value }
        : { id: recordId.value },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Month To Date Header' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this month to date header?'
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
      companyOffice,
      organization,
      location,
      company,
      payrollPeriod,
      packageHeader,
      homeBase,
      jobTitle,
      grade,
      bank,
      ...payload
    } = form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/month-to-date-headers', payload);

      notify({
        type: 'success',
        message: 'Month to date header created successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-month-to-date-header',
          params: { id: employmentId.value },
        });
      } else {
        router.back();
      }
    } else {
      const idParam = recordId.value;
      if (!idParam) throw new Error('Month to date header ID is required.');

      await api.put(`/api/hcadmin/month-to-date-headers/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-month-to-date-header',
          params: { id: employmentId.value },
        });
      } else {
        router.back();
      }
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
    idBackup: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: isEmploymentDetailMode.value
      ? 'employment-month-to-date-header-create'
      : 'month-to-date-header-create',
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
