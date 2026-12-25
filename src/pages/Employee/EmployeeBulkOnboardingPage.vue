<template>
  <section class="space-y-5">
    <!-- Header -->
    <PageHeader
      title="Bulk Onboarding (Migrasi Karyawan)"
      subtitle="Unggah Excel (.xlsx) atau CSV untuk membuat Personal, Employment, Assignment, Payroll/Bank, dan Akun ESS secara massal dengan validasi staging."
    >
      <template #actions>
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-file-excel"
          @click="downloadTemplate('xlsx')"
        >
          Template .xlsx
        </Button>
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-file-csv"
          @click="downloadTemplate('csv')"
        >
          Template .csv
        </Button>
      </template>
    </PageHeader>

    <!-- Main Tabs: Workspace vs History -->
    <BaseTabs
      :tabs="bulkTabs"
      :active-tab="activeTab"
      @change="handleTabChange"
    />

    <!-- WORKSPACE TAB -->
    <template v-if="activeTab === 'workspace'">
      <StepIndicator
        :steps="BULK_ONBOARDING_STEPS"
        :current-step="step"
        :columns="3"
      />

      <AlertBanner
        v-if="errorMessage"
        variant="danger"
        :message="errorMessage"
        dismissible
        @dismiss="errorMessage = ''"
      />

      <BulkOnboardingUploadStep
        v-if="step === 1"
        ref="uploadStepRef"
        v-model="selectedFile"
        :uploading="uploading"
        @upload="handleUpload"
      />

      <BulkOnboardingStagingStep
        v-else-if="step === 2 && currentJob"
        v-model:default-ess-password="defaultEssPassword"
        :job="currentJob"
        :committing="committing"
        @edit-row="openEditRow"
        @reset="resetWorkspace"
        @commit="handleCommit"
      />

      <BulkOnboardingSummaryStep
        v-else-if="step === 3 && currentJob"
        :job="currentJob"
        @reset="resetWorkspace"
        @open-list="router.push('/employee/list')"
        @open-profile="router.push(`/employee/${$event}`)"
      />
    </template>

    <!-- HISTORY TAB -->
    <BulkOnboardingHistoryTab
      v-else
      :jobs="jobs"
      @select-job="loadJobIntoWorkspace"
    />

    <!-- Modal: Inline Row Edit -->
    <BulkOnboardingEditRowModal
      v-model:open="showEditModal"
      v-model:row="editingRow"
      :saving="savingRow"
      @save="saveRowEdit"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { CloudUpload, Clock } from '@iconoir/vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import AlertBanner from '@/components/~global/AlertBanner.vue';
import BaseTabs from '@/components/~global/BaseTabs.vue';
import Button from '@/components/~global/Button.vue';
import PageHeader from '@/components/~global/PageHeader.vue';
import StepIndicator from '@/components/~global/StepIndicator.vue';
import BulkOnboardingEditRowModal from '@/components/employee/bulk-onboarding/BulkOnboardingEditRowModal.vue';
import BulkOnboardingHistoryTab from '@/components/employee/bulk-onboarding/BulkOnboardingHistoryTab.vue';
import BulkOnboardingStagingStep from '@/components/employee/bulk-onboarding/BulkOnboardingStagingStep.vue';
import BulkOnboardingSummaryStep from '@/components/employee/bulk-onboarding/BulkOnboardingSummaryStep.vue';
import BulkOnboardingUploadStep from '@/components/employee/bulk-onboarding/BulkOnboardingUploadStep.vue';
import {
  BULK_ONBOARDING_STEPS,
  DEFAULT_ESS_PASSWORD,
  type BulkJob,
  type BulkOnboardingTabId,
  type BulkRow,
  type BulkTemplateFormat,
} from '@/components/employee/bulk-onboarding/bulk-onboarding';
import type { TabItem } from '@/config/detail-tabs/types';
import type { DefaultResponse } from '@/types/response';

const router = useRouter();
const { notify } = useNotify();

const activeTab = ref<BulkOnboardingTabId>('workspace');
const step = ref(1);
const selectedFile = ref<File | null>(null);
const uploadStepRef = ref<InstanceType<typeof BulkOnboardingUploadStep> | null>(
  null
);
const uploading = ref(false);
const committing = ref(false);
const savingRow = ref(false);
const errorMessage = ref('');
const defaultEssPassword = ref(DEFAULT_ESS_PASSWORD);

const currentJob = ref<BulkJob | null>(null);
const jobs = ref<BulkJob[]>([]);

const showEditModal = ref(false);
const editingRow = ref<BulkRow | null>(null);

const bulkTabs = computed<TabItem[]>(() => [
  {
    id: 'workspace',
    label: 'Workspace Bulk Onboarding',
    iconComponent: CloudUpload,
  },
  {
    id: 'history',
    label: `Riwayat Migrasi (${jobs.value.length})`,
    iconComponent: Clock,
  },
]);

const getErrorMessage = (err: unknown, fallback: string): string => {
  if (err instanceof Error && err.message) return err.message;
  if (
    err &&
    typeof err === 'object' &&
    'message' in err &&
    typeof err.message === 'string' &&
    err.message
  ) {
    return err.message;
  }
  return fallback;
};

const handleTabChange = (tab: TabItem) => {
  if (tab.id === 'history') {
    openHistoryTab();
    return;
  }
  activeTab.value = 'workspace';
};

const downloadTemplate = async (format: BulkTemplateFormat) => {
  try {
    const blob = (await api.get(
      `/api/hcadmin/bulk-onboarding/template?format=${format}`,
      { responseType: 'blob' }
    )) as unknown as Blob;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bulk-onboarding-template.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  } catch (err: unknown) {
    notify({
      type: 'error',
      message: getErrorMessage(err, 'Gagal mengunduh template.'),
    });
  }
};

const handleUpload = async () => {
  if (!selectedFile.value) return;
  uploading.value = true;
  errorMessage.value = '';
  try {
    const fd = new FormData();
    fd.append('file', selectedFile.value);
    const res = await api.post<FormData, DefaultResponse<BulkJob>>(
      '/api/hcadmin/bulk-onboarding/upload',
      fd,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    currentJob.value = res?.data ?? null;
    step.value = 2;
    notify({
      type: 'success',
      message: 'File berhasil divalidasi di staging.',
    });
    await loadJobs();
  } catch (err: unknown) {
    errorMessage.value = getErrorMessage(
      err,
      'Gagal mengunggah dan memvalidasi file.'
    );
  } finally {
    uploading.value = false;
  }
};

const openEditRow = (row: BulkRow) => {
  editingRow.value = { ...row };
  showEditModal.value = true;
};

const saveRowEdit = async () => {
  if (!currentJob.value || !editingRow.value) return;
  savingRow.value = true;
  try {
    await api.put(
      `/api/hcadmin/bulk-onboarding/jobs/${currentJob.value.id}/rows/${editingRow.value.id}`,
      editingRow.value
    );
    showEditModal.value = false;
    await loadJobIntoWorkspace(currentJob.value.id, 2);
    notify({
      type: 'success',
      message: 'Baris berhasil diperbaiki & divalidasi ulang.',
    });
  } catch (err: unknown) {
    notify({
      type: 'error',
      message: getErrorMessage(err, 'Gagal menyimpan perbaikan baris.'),
    });
  } finally {
    savingRow.value = false;
  }
};

const handleCommit = async () => {
  if (!currentJob.value) return;
  committing.value = true;
  errorMessage.value = '';
  try {
    const res = await api.post<
      { defaultEssPassword: string },
      DefaultResponse<BulkJob>
    >(`/api/hcadmin/bulk-onboarding/jobs/${currentJob.value.id}/commit`, {
      defaultEssPassword: defaultEssPassword.value,
    });
    currentJob.value = res?.data ?? null;
    step.value = 3;
    notify({
      type: 'success',
      message: `Bulk onboarding selesai: ${currentJob.value?.committedRows ?? 0} karyawan berhasil dibuat.`,
    });
    await loadJobs();
  } catch (err: unknown) {
    errorMessage.value = getErrorMessage(
      err,
      'Gagal melakukan commit bulk onboarding.'
    );
  } finally {
    committing.value = false;
  }
};

const loadJobs = async () => {
  try {
    const res = await api.get<never, DefaultResponse<BulkJob[]>>(
      '/api/hcadmin/bulk-onboarding/jobs'
    );
    jobs.value = res?.data ?? [];
  } catch {
    // ignore background history error
  }
};

const openHistoryTab = async () => {
  activeTab.value = 'history';
  await loadJobs();
};

const loadJobIntoWorkspace = async (jobId: string, forceStep?: number) => {
  const res = await api.get<never, DefaultResponse<BulkJob>>(
    `/api/hcadmin/bulk-onboarding/jobs/${jobId}`
  );
  currentJob.value = res?.data ?? null;
  activeTab.value = 'workspace';
  step.value = forceStep ?? (currentJob.value?.status === 'COMPLETED' ? 3 : 2);
};

const resetWorkspace = () => {
  currentJob.value = null;
  selectedFile.value = null;
  uploadStepRef.value?.clearInput();
  step.value = 1;
};

onMounted(() => {
  loadJobs();
});
</script>
