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
            v-if="keycloakSyncFailed"
            color="warning"
            size="small"
            icon-left="fas fa-rotate-right"
            :loading="retryingKeycloak"
            permission="employee.employee-list.create"
            @click="handleRetryKeycloak"
          >
            Retry Create Keycloak
          </Button>
          <Button
            v-else-if="!isAlreadyGenerated"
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

    <div
      v-if="keycloakSyncFailed"
      class="notification is-warning is-light mb-4"
    >
      <p class="has-text-weight-semibold mb-1">
        Employee
        {{ generatedEmployeeNo ? `(${generatedEmployeeNo})` : '' }} berhasil
        digenerate, namun gagal membuat akun di Keycloak.
      </p>
      <p v-if="keycloakErrorMessage" class="is-size-7 mb-0">
        {{ keycloakErrorMessage }}
      </p>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

    <div v-else>
      <BaseTabs
        :tabs="applicantTabs"
        :active-tab="activeTab"
        @change="handleTabChange"
      />

      <div v-show="activeTab === 'generate-employee'">
        <ApplicantDetailForm
          :form="form"
          :is-edit-mode="isEditMode"
          :is-create-mode="isCreateMode"
          :is-locked="isAlreadyGenerated || keycloakSyncFailed"
          @submit="handleGenerateEmployee"
        />
      </div>

      <ApplicantPersonalInfoTab
        v-if="activeTab === 'personal-info'"
        :applicant="form.applicant"
      />

      <ApplicantIrcAddressTab
        v-if="activeTab === 'irc-address'"
        :items="ircAddresses"
        :loading="loadingTab === 'irc-address'"
        :syncing="syncingAddresses"
        :can-sync-to-employee="isAlreadyGenerated"
        @refresh="refreshIrcAddresses"
        @sync="handleSyncAddresses"
      />

      <ApplicantIrcEducationTab
        v-if="activeTab === 'irc-education'"
        :items="ircEducations"
        :loading="loadingTab === 'irc-education'"
        @refresh="refreshIrcEducations"
      />

      <ApplicantIrcFamilyTab
        v-if="activeTab === 'irc-family'"
        :items="ircFamilies"
        :loading="loadingTab === 'irc-family'"
        @refresh="refreshIrcFamilies"
      />

      <ApplicantIrcWorkExperienceTab
        v-if="activeTab === 'irc-work-experience'"
        :items="ircWorkExperiences"
        :loading="loadingTab === 'irc-work-experience'"
        @refresh="refreshIrcWorkExperiences"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import BaseTabs from '@/components/~global/BaseTabs.vue';
import type { TabItem } from '@/config/detail-tabs/types';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

import type { DefaultResponse } from '@/types/response';
import type {
  IrcApplicantAddress,
  IrcApplicantEducation,
  IrcApplicantFamily,
  IrcApplicantWorkingExperience,
} from '@/components/employee/generate-employee/ApplicantNotGenerated';
import type {
  ApplicantDetail,
  GenerateEmployeeRequest,
  GenerateEmployeeResponse,
  KeycloakSyncResponse,
} from '@/components/employee/generate-employee/applicant-detail/applicant';
import ApplicantDetailForm from '@/components/employee/generate-employee/applicant-detail/ApplicantDetailForm.vue';
import ApplicantPersonalInfoTab from '@/components/employee/generate-employee/applicant-detail/ApplicantPersonalInfoTab.vue';
import ApplicantIrcAddressTab from '@/components/employee/generate-employee/applicant-detail/ApplicantIrcAddressTab.vue';
import ApplicantIrcEducationTab from '@/components/employee/generate-employee/applicant-detail/ApplicantIrcEducationTab.vue';
import ApplicantIrcFamilyTab from '@/components/employee/generate-employee/applicant-detail/ApplicantIrcFamilyTab.vue';
import ApplicantIrcWorkExperienceTab from '@/components/employee/generate-employee/applicant-detail/ApplicantIrcWorkExperienceTab.vue';
import { Company } from '@/components/position/company/company';
import { ApiResponse, PageDto } from '@/types/pagination/pagination';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const generating = ref(false);
const retryingKeycloak = ref(false);
const syncingAddresses = ref(false);
const loadingTab = ref<string | null>(null);
const activeTab = ref<string>('generate-employee');
const generatedEmployeeId = ref<string | null>(null);
const generatedEmployeeNo = ref<string | null>(null);
const keycloakSyncFailed = ref(false);
const keycloakErrorMessage = ref<string | null>(null);

const ircAddresses = ref<IrcApplicantAddress[]>([]);
const ircEducations = ref<IrcApplicantEducation[]>([]);
const ircFamilies = ref<IrcApplicantFamily[]>([]);
const ircWorkExperiences = ref<IrcApplicantWorkingExperience[]>([]);

const applicantTabs = computed<TabItem[]>(() => [
  {
    id: 'generate-employee',
    label: 'Generate Employee',
    icon: 'fas fa-user-plus',
  },
  {
    id: 'personal-info',
    label: 'Personal Info',
    icon: 'fas fa-user',
  },
  {
    id: 'irc-address',
    label: `Address (${ircAddresses.value.length})`,
    icon: 'fas fa-location-dot',
  },
  {
    id: 'irc-education',
    label: `Education (${ircEducations.value.length})`,
    icon: 'fas fa-graduation-cap',
  },
  {
    id: 'irc-family',
    label: `Family (${ircFamilies.value.length})`,
    icon: 'fas fa-users',
  },
  {
    id: 'irc-work-experience',
    label: `Work Experience (${ircWorkExperiences.value.length})`,
    icon: 'fas fa-briefcase',
  },
]);

const handleTabChange = (tab: TabItem) => {
  activeTab.value = tab.id;
};

const isCreateMode = computed(() => route.name === 'applicant-detail-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'applicant-detail'
);

const isAlreadyGenerated = computed(() =>
  Boolean(form.applicant?.isGenerate || generatedEmployeeId.value)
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
    ircAddresses.value = response.data.applicant?.addresses ?? [];
    ircEducations.value = response.data.applicant?.educations ?? [];
    ircFamilies.value = response.data.applicant?.families ?? [];
    ircWorkExperiences.value =
      response.data.applicant?.workingExperiences ?? [];

    if (response.data.applicant?.isGenerate) {
      generatedEmployeeId.value = response.data.generatedEmployeeId ?? null;
      generatedEmployeeNo.value = response.data.generatedEmployeeNo ?? null;
      if (response.data.keycloakSynced === false) {
        keycloakSyncFailed.value = true;
        keycloakErrorMessage.value =
          'Akun Keycloak belum terbuat. Klik tombol Retry Create Keycloak untuk mencoba kembali.';
      }
    }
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

    generatedEmployeeId.value = response.data.employeeId;
    generatedEmployeeNo.value = response.data.employeeNo;
    if (form.applicant) {
      form.applicant.isGenerate = true;
    }

    if (response.data.keycloakSynced) {
      keycloakSyncFailed.value = false;
      keycloakErrorMessage.value = null;

      notify({
        type: 'success',
        message: `Employee ${response.data.employeeNo} generated and created in Keycloak successfully.`,
      });

      router.push({
        name: 'employee-applicants-not-generated',
      });
    } else {
      keycloakSyncFailed.value = true;
      keycloakErrorMessage.value =
        response.data.keycloakMessage ||
        'Failed to create user in Keycloak. Please click Retry Create Keycloak.';

      notify({
        type: 'warning',
        message: `Employee ${response.data.employeeNo} generated, but Keycloak user creation failed. Please click Retry Create Keycloak.`,
      });
    }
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

const handleRetryKeycloak = async () => {
  retryingKeycloak.value = true;

  try {
    const applicantId = route.params.id;
    const endpoint = generatedEmployeeId.value
      ? `/api/hcadmin/employees/${generatedEmployeeId.value}/retry-keycloak`
      : `/api/hcadmin/irc-applicants/${applicantId}/retry-keycloak`;

    const response = await api.post<DefaultResponse<KeycloakSyncResponse>>(
      endpoint
    );

    if (response.data.keycloakSynced) {
      keycloakSyncFailed.value = false;
      keycloakErrorMessage.value = null;

      notify({
        type: 'success',
        message: `Keycloak user ${
          response.data.username || generatedEmployeeNo.value || ''
        } created successfully.`,
      });

      router.push({
        name: 'employee-applicants-not-generated',
      });
    } else {
      keycloakSyncFailed.value = true;
      keycloakErrorMessage.value =
        response.data.message || 'Failed to create user in Keycloak.';

      notify({
        type: 'error',
        message: keycloakErrorMessage.value,
      });
    }
  } catch (error) {
    const message =
      error &&
      typeof error === 'object' &&
      'message' in error &&
      typeof error.message === 'string'
        ? error.message
        : 'Failed to retry Keycloak user creation.';

    keycloakErrorMessage.value = message;
    notify({
      type: 'error',
      message,
    });
  } finally {
    retryingKeycloak.value = false;
  }
};

const refreshIrcAddresses = async () => {
  const id = route.params.id as string;
  if (!id) return;
  loadingTab.value = 'irc-address';
  try {
    const response = await api.get<DefaultResponse<IrcApplicantAddress[]>>(
      `/api/hcadmin/irc-applicants/${id}/addresses`
    );
    ircAddresses.value = response.data ?? [];
  } catch {
    notify({ type: 'error', message: 'Failed to refresh IRC addresses.' });
  } finally {
    loadingTab.value = null;
  }
};

const refreshIrcEducations = async () => {
  const id = route.params.id as string;
  if (!id) return;
  loadingTab.value = 'irc-education';
  try {
    const response = await api.get<DefaultResponse<IrcApplicantEducation[]>>(
      `/api/hcadmin/irc-applicants/${id}/educations`
    );
    ircEducations.value = response.data ?? [];
  } catch {
    notify({ type: 'error', message: 'Failed to refresh IRC educations.' });
  } finally {
    loadingTab.value = null;
  }
};

const refreshIrcFamilies = async () => {
  const id = route.params.id as string;
  if (!id) return;
  loadingTab.value = 'irc-family';
  try {
    const response = await api.get<DefaultResponse<IrcApplicantFamily[]>>(
      `/api/hcadmin/irc-applicants/${id}/families`
    );
    ircFamilies.value = response.data ?? [];
  } catch {
    notify({ type: 'error', message: 'Failed to refresh IRC families.' });
  } finally {
    loadingTab.value = null;
  }
};

const refreshIrcWorkExperiences = async () => {
  const id = route.params.id as string;
  if (!id) return;
  loadingTab.value = 'irc-work-experience';
  try {
    const response = await api.get<
      DefaultResponse<IrcApplicantWorkingExperience[]>
    >(`/api/hcadmin/irc-applicants/${id}/working-experiences`);
    ircWorkExperiences.value = response.data ?? [];
  } catch {
    notify({
      type: 'error',
      message: 'Failed to refresh IRC work experiences.',
    });
  } finally {
    loadingTab.value = null;
  }
};

const handleSyncAddresses = async () => {
  const id = route.params.id as string;
  if (!id) return;
  syncingAddresses.value = true;
  try {
    await api.post(`/api/hcadmin/irc-applicants/${id}/sync-addresses`);
    notify({
      type: 'success',
      message: 'Applicant addresses synchronized to employee successfully.',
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
          : 'Failed to synchronize applicant addresses.',
    });
  } finally {
    syncingAddresses.value = false;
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
