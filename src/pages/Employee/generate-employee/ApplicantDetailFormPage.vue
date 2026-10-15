<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton />
        <div>
          <h1 class="title is-4 mb-1">IRC Applicant Detail</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            color="success"
            size="small"
            icon-left="fas fa-user-plus"
            :loading="generating"
            @click="handleGenerateEmployee"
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
import IrcApplicantForm from '@/components/employee/irc-applicant/IrcApplicantForm.vue'; // Component form/view yang sudah dibuat
import { ApplicantDetail } from '@/components/employee/generate-employee/applicant-detail/applicant';
import ApplicantDetailForm from '@/components/employee/generate-employee/applicant-detail/ApplicantDetailForm.vue';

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
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load IRC Applicant detail.',
    });
  } finally {
    loading.value = false;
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
    const id = route.params.id as string;

    await api.post(`/api/hcadmin/irc-applicants/${id}/generate-employee`);

    notify({
      type: 'success',
      message: 'Employee generated successfully.',
    });

    router.push({
      name: 'irc-applicant-list',
    });
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to generate employee.',
    });

    console.error(e);
  } finally {
    generating.value = false;
  }
};

onMounted(() => {
  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
