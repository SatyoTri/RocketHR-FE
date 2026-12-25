<template>
  <div>
    <div
      v-if="!loading && !isCreateMode && !isEditMode && hasEmployment === false"
      class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-semantic-warning-border bg-semantic-warning-soft px-4 py-3 text-xs text-semantic-warning-ink"
    >
      <div class="flex items-center gap-2">
        <i class="fas fa-info-circle"></i>
        <span>
          Karyawan ini belum memiliki data <strong>Employment</strong> aktif (NIP, kontrak, &amp; penempatan).
        </span>
      </div>
      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
        @click="router.push('/employment/employment-list/create')"
      >
        Buat Employment Sekarang
        <i class="fas fa-arrow-right text-[10px]"></i>
      </button>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

    <!-- <EmployeeFormDetail
      ref="employeeFormDetailRef"
      v-else
      :form="form"
      @submit="handleSave"
      :isEditMode="isEditMode || isCreateMode"
    /> -->
    <EmployeeFormDetail
      v-else
      :form="form"
      @submit="handleSave"
      @photo-selected="pendingPhotoFile = $event"
      :isEditMode="isEditMode || isCreateMode"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import EmployeeFormDetail from '@/components/employee/EmployeeFormDetail.vue';
import type { Employee } from '@/components/employee/Employee';
import { api } from '@/boot/axios';
import type { DefaultResponse } from '@/types/response';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import { uploadEmployeePhoto } from '@/components/employee/uploadEmployeePhoto';

const route = useRoute();
const router = useRouter();

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const loading = ref(false);
const saving = ref(false);
const generatingCv = ref(false);
const pendingPhotoFile = ref<File | null>(null);
const hasEmployment = ref<boolean | null>(null);

const isCreateMode = computed(() => route.name === 'employee-create');
const isEditMode = computed(() => route.name === 'employee-edit');

const createEmptyForm = (): Employee => ({
  id: null,
  employeeId: null,
  name: null,
  applicantNo: null,
  birthPlace: null,
  bloodType: null,
  birthDate: null,
  familyCardNo: null,
  firstName: null,
  ktpName: null,
  fullNameTitle: null,
  gender: null,
  hireDate: null,
  lastName: null,
  maritalStatus: null,
  marriedDate: null,
  marriedPlace: null,
  middleName: null,
  mobilePhone: null,
  mobilePhone1: null,
  mobilePhone2: null,
  mobilePhone3: null,
  nationality: null,
  npwpNo: null,
  npwpDate: null,
  nircDate: null,
  nircExpirationDate: null,
  nircNo: null,
  officeMail: null,
  email: null,
  phone: null,
  phoneExt: null,
  religion: null,
  needSync: false,
  lastEducation: null,

  // Personal Info & Additional Details (Field Baru)
  initialName: null,
  nickname: null,
  salutation: null,
  educationTitle: null,
  performValue: null,
  hobby: null,
  workInterest: null,
  race: null,
  dialect: null,

  // Personal Dates (Field Baru)
  anniversaryDate: null,
  divorceDate: null,
  dplkMandiriDate: null,

  // Healthcare & Facilities (Field Baru)
  faskesTingkatSatu: null,
  faskesDokterGigi: null,
  facility: null,

  // Passport (Field Baru)
  passportId: null,
  passportNo: null,
  passportDate: null,
  passportExpiryDate: null,

  // Employment Dates (Field Baru)
  officialEndDate: null,
  prePensionDate: null,

  // Strengths & Weaknesses (Field Baru)
  strongPoint: null,
  weakPoint: null,

  // Emergency Contact
  emergencyContactName: null,
  emergencyContactRelationship: null,
  emergencyContactPhone: null,
  emergencyContactAddress: null,

  // SIM Data
  noSimA: null,
  simADate: null,
  simAExpiredDate: null,
  noSimB: null,
  simBDate: null,
  simBExpiredDate: null,
  noSimC: null,
  simCDate: null,
  simCExpiredDate: null,

  // Insurance & Others
  bpjsTkNo: null,
  bpjsKesehatanNo: null,
  dplkMandiriNo: null,
  lmsSyncDate: null,

  // User & Relations
  username: null,
  keycloakSyncDate: null,
  keycloakSynced: null,
  peerIds: [],
  photoProfile: null,
  employmentId: null,
  employmentName: null,
  fkpRequestId: null,
  fkpRequestName: null,
  educationTitle2: null,
});

const form = reactive<Employee>(createEmptyForm());

const fetchEmployeeDetail = async (employeeId: string) => {
  loading.value = true;
  pendingPhotoFile.value = null;

  try {
    const response = await api.get<DefaultResponse<Employee>>(
      `/api/hcadmin/employees/${employeeId}`
    );

    Object.assign(form, {
      ...response.data,
    });
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to load employee details.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const employeeId = route.params.id as string;

  if (isEditMode.value) {
    const confirmed = await confirm({
      title: 'Discard Changes?',
      message:
        'Are you sure you want to cancel? Any unsaved changes will be lost.',
      confirmText: 'Yes, Discard',
      cancelText: 'No, Keep Editing',
      type: 'is-danger',
    });

    if (!confirmed) return;

    await fetchEmployeeDetail(employeeId);

    router.push({
      name: 'employee-detail',
      params: {
        id: employeeId,
      },
    });
  } else {
    router.push({
      name: 'employee-edit',
      params: {
        id: employeeId,
      },
    });
  }
};

const triggerSubmit = () => {
  const formEl = document.getElementById('employee-form') as HTMLFormElement;
  if (formEl) {
    formEl.requestSubmit();
  } else {
    console.error("Form with id 'employee-form' not found");
  }
};

const handleSave = async () => {
  const confirmed = await confirm({
    title: isCreateMode.value ? 'Create Employee' : 'Save Changes',
    message: isCreateMode.value
      ? 'Are you sure you want to create this new employee record?'
      : 'Are you sure you want to save these changes?',
    confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
    type: 'is-success',
  });

  if (!confirmed) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      const response = await api.post<DefaultResponse<Employee>>(
        '/api/hcadmin/employees',
        form
      );
      const createdId = response?.data?.id || response?.data?.employeeId;

      if (pendingPhotoFile.value && createdId) {
        await uploadEmployeePhoto(createdId, pendingPhotoFile.value);
        pendingPhotoFile.value = null;
      }

      notify({
        type: 'success',
        message: 'Employee data created successfully!',
      });

      router.push({ name: 'employee-list' });
    } else {
      const employeeId = route.params.id as string;

      // Hanya menyimpan data form utama (tanpa upload foto)
      await api.put(`/api/hcadmin/employees/${employeeId}`, form);

      notify({
        type: 'success',
        message: 'Changes saved successfully!',
      });

      router.push({
        name: 'employee-detail',
        params: { id: employeeId },
      });
    }
  } catch (error) {
    console.error('Failed to save employee:', error);
    notify({
      type: 'error',
      message: 'Failed to save employee data.',
    });
  } finally {
    saving.value = false;
  }
};

const handleClone = async () => {
  const clonedData = {
    ...form,
    employeeId: '',
    applicantNo: '',
    username: '',
  };

  notify({
    type: 'info',
    message: 'Opening creation form with copied data...',
  });

  router.push({
    name: 'employee-create',
    state: { clonedData: JSON.stringify(clonedData) },
  });
};

const handleDelete = async (row: Employee) => {
  const isConfirmed = await confirm({
    title: 'Delete Employeee Record',
    message: `Are you sure you want to delete this employee record?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/employees/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Data employee berhasil dihapus.',
    });
    router.back();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Gagal menghapus data employee.',
    });
    console.error(error);
  }
};

const generateCv = async () => {
  const employeeId = form.employeeId || form.id;

  if (!employeeId) {
    notify({
      type: 'error',
      message: 'Unable to generate a CV without an employee ID.',
    });
    return;
  }

  generatingCv.value = true;

  try {
    const pdf = await api.get<Blob>(
      `/api/hcadmin/employees/${encodeURIComponent(employeeId)}/cv`,
      { responseType: 'blob' }
    );
    const url = URL.createObjectURL(pdf);
    const link = document.createElement('a');
    const safeId = employeeId.replace(/[^A-Za-z0-9_-]/g, '_');

    link.href = url;
    link.download = `employee-cv-${safeId || 'employee'}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    notify({
      type: 'success',
      message: 'Employee CV downloaded successfully.',
    });
  } catch (error) {
    console.error('Failed to generate employee CV:', error);
    notify({
      type: 'error',
      message: 'Failed to generate employee CV. Please try again.',
    });
  } finally {
    generatingCv.value = false;
  }
};

defineExpose({
  actions: {
    edit: {
      visible: true,
      permission: 'employee.employee-list.edit',
      execute: toggleEditMode,
    },
    delete: {
      visible: true,
      permission: 'employee.employee-list.delete',
      execute: handleDelete,
    },
    save: {
      visible: true,
      get permission() {
        return isCreateMode.value
          ? 'employee.employee-list.create'
          : 'employee.employee-list.edit';
      },
      execute: triggerSubmit,
    },
    clone: {
      visible: true,
      permission: 'employee.employee-list.clone',
      execute: handleClone,
    },

    customActions: [
      {
        id: 'generate-cv',
        label: 'Generate CV',
        color: 'secondary',
        iconLeft: 'fas fa-file-pdf',
        visible: true,
        permission: 'employee.employee-list.view',
        detailOnly: true,
        get loading() {
          return generatingCv.value;
        },
        execute: generateCv,
      },
    ],
  },
});

onMounted(() => {
  if (isCreateMode.value) {
    const routerState = history.state as { clonedData?: string };

    if (routerState && routerState.clonedData) {
      try {
        const parsedCloneData = JSON.parse(routerState.clonedData);
        Object.assign(form, parsedCloneData);
      } catch (error) {
        console.error('Failed to parse cloned data:', error);
        Object.assign(form, createEmptyForm());
      }
    } else {
      Object.assign(form, createEmptyForm());
    }

    return;
  }

  const employeeId = route.params.id as string;

  if (employeeId) {
    fetchEmployeeDetail(employeeId);
    checkEmploymentExists(employeeId);
  }
});

const checkEmploymentExists = async (employeeId: string) => {
  try {
    const res = await api.get<any, DefaultResponse<{ totalElements?: number }>>(
      `/api/hcadmin/employments/employee/${employeeId}?page=0&size=1`
    );
    hasEmployment.value = (res?.data?.totalElements ?? 0) > 0;
  } catch {
    hasEmployment.value = null;
  }
};
</script>
