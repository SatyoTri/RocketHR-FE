<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton />
        <div>
          <h1 class="title is-4 mb-1">Applicant Detail</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            color="secondary"
            size="small"
            type="submit"
            form="applicant-detail-form"
            icon-left="fas fa-user-plus"
            :loading="generating"
            permission="employee.employee-list.create"
          >
            Generate Employee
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
      <ApplicantDetailForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleGenerateEmployee"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

import type { DefaultResponse } from '@/types/response';
import type {
  ApplicantDetail,
  GenerateEmployeeRequest,
  GenerateEmployeeResponse,
} from '@/components/employee/generate-employee/applicant-detail/applicant';
import ApplicantDetailForm from '@/components/employee/generate-employee/applicant-detail/ApplicantDetailForm.vue';
import { Company } from '@/components/position/company/company';
import { ApiResponse, PageDto } from '@/types/pagination/pagination';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const generating = ref(false);

const isCreateMode = computed(() => route.name === 'applicant-detail-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'applicant-detail'
);

const createEmptyForm = (): ApplicantDetail => ({
  id: undefined,
  idBackup: undefined,
  fkpRequestIdBackup: undefined,
  applicantIdBackup: undefined,
  sequenceNo: undefined,
  transactionStatus: undefined,
  offeringLetterNo: undefined,
  transactionDate: undefined,
  hireDate: undefined,
  remark: undefined,
  extId: undefined,
  uuid: undefined,
  syncDate: undefined,
  needSync: false,
  resultSync: undefined,

  applicantId: undefined,
  fkpRequestId: undefined,

  createdBy: undefined,
  createdDate: undefined,
  modifiedBy: undefined,
  modifiedDate: undefined,

  applicant: undefined,
  fkpRequest: undefined,
  npwp: undefined,
  directSpvId: undefined,
  directSpvName: undefined,
  workLocationId: undefined,
  homeBaseLocationId: undefined,
  employeeStatus: '',
  effectiveDate: undefined,
  bankAccountNo: undefined,
  salary: undefined,
  remarkSalary: undefined,
  companyId: undefined,
  positionId: undefined,
  attendanceGroupId: undefined,
  indirectSpvId: undefined,
  companyOfficeId: undefined,
  gradeId: undefined,
  recruitmentPlacement: undefined,
  bankAccountName: undefined,
  taxstatus: undefined,
  startDateContract: undefined,
  endDateContract: undefined,
  endDateProbationDate: undefined,
  officialEndDate: undefined,
  companyOsId: undefined,

  workLocation: undefined,
  homeBaseLocation: undefined,
  position: undefined,
  AttendanceGroup: undefined,
  IndirectSpv: undefined,
  CompanyOffice: undefined,
  grade: undefined,
  Company: undefined,
});

const form = reactive<ApplicantDetail>(createEmptyForm());
const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<ApplicantDetail>>(
      `/api/hcadmin/irc-applicants/${id}`
    );

    Object.assign(form, response.data);
    form.npwp = response.data.applicant?.npwp ?? null;
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load IRC Applicant detail.',
    });
  } finally {
    loading.value = false;
  }
};

const autoSelectCompany = async () => {
  if (form.companyId) return;

  try {
    const response = await api.get<ApiResponse<Company>>(
      '/api/hcadmin/companies',
      {
        params: {
          page: 0,
          size: 10,
        },
      }
    );

    const companyPage: PageDto<Company> = response.data;
    const companies = companyPage.content;

    if (companyPage.totalElements === 1 && companies[0]?.id != null) {
      form.companyId = companies[0].id;
      form.Company = companies[0];
    }
  } catch (error) {
    console.error('Failed to load companies:', error);
  }
};

const handleGenerateEmployee = async () => {
  const ok = await confirm({
    title: 'Generate Employee',
    message:
      'Are you sure you want to generate an employee from this applicant?',
    confirmText: 'Generate',
    cancelText: 'Cancel',
    type: 'is-success',
  });

  if (!ok) return;

  generating.value = true;

  try {
    const id = route.params.id;
    if (typeof id !== 'string' || !id) {
      throw new Error('Applicant ID is missing.');
    }

    const request: GenerateEmployeeRequest = {
      npwp: form.npwp ?? form.applicant?.npwp ?? undefined,
      employeeStatus: form.employeeStatus,
      effectiveDate: form.effectiveDate,
      startDateContract: form.startDateContract,
      endDateContract: form.endDateContract,
      endDateProbationDate: form.endDateProbationDate,
      officialEndDate: form.officialEndDate,
      companyOsId: form.companyOsId,
      offeringLetterNo: form.offeringLetterNo,
      remark: form.remark,
      directSpvId: form.directSpvId,
      directSpvName: form.directSpvName,
      workLocationId: form.workLocationId,
      homeBaseLocationId: form.homeBaseLocationId,
      bankAccountNo: form.bankAccountNo,
      salary: form.salary,
      remarkSalary: form.remarkSalary,
      companyId: form.companyId,
      attendanceGroupId: form.attendanceGroupId,
      indirectSpvId: form.indirectSpvId,
      companyOfficeId: form.companyOfficeId,
      gradeId: form.gradeId,
      recruitmentPlacement: form.recruitmentPlacement,
      bankAccountName: form.bankAccountName,
      taxstatus: form.taxstatus,
    };
    const response = await api.post<DefaultResponse<GenerateEmployeeResponse>>(
      `/api/hcadmin/irc-applicants/${id}/generate`,
      request
    );

    notify({
      type: 'success',
      message: `Employee ${response.data.employeeNo} generated successfully.`,
    });

    router.push({
      name: 'employee-applicants-not-generated',
    });
  } catch (error) {
    notify({
      type: 'error',
      message:
        error &&
        typeof error === 'object' &&
        'message' in error &&
        typeof error.message === 'string'
          ? error.message
          : 'Failed to generate employee.',
    });
  } finally {
    generating.value = false;
  }
};

onMounted(async () => {
  const id = route.params.id as string;

  if (id) {
    await fetchDetail(id);
  }

  if (!form.companyId) {
    await autoSelectCompany();
  }
});
</script>
