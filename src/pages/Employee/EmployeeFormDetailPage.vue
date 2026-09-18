<template>
  <div>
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

const route = useRoute();
const router = useRouter();

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const loading = ref(false);
const saving = ref(false);
// const employeeFormDetailRef = ref<any>(null);

const isCreateMode = computed(() => route.name === 'employee-create');
const isEditMode = computed(() => route.name === 'employee-edit');

const createEmptyForm = (): Employee => ({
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

  gender: 'Male',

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

  emergencyContactName: null,
  emergencyContactRelationship: null,
  emergencyContactPhone: null,
  emergencyContactAddress: null,

  noSimA: null,
  simADate: null,
  simAExpiredDate: null,

  noSimB: null,
  simBDate: null,
  simBExpiredDate: null,

  noSimC: null,
  simCDate: null,
  simCExpiredDate: null,

  bpjsTkNo: null,
  bpjsKesehatanNo: null,

  dplkMandiriNo: null,

  lmsSyncDate: null,

  peerIds: [],

  photoProfile: null,

  username: null,
});

const form = reactive<Employee>(createEmptyForm());

const formatDate = (timestamp: number | null) => {
  if (!timestamp) return null;

  const d = new Date(timestamp);

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(d.getDate()).padStart(2, '0')}`;
};

const fetchEmployeeDetail = async (employeeId: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<Employee>>(
      `/api/hcadmin/employees/${employeeId}`
    );

    Object.assign(form, {
      ...response.data,
      birthDate: formatDate(response.data.birthDate),
      hireDate: formatDate(response.data.hireDate),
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
    // requestSubmit() akan menjalankan validasi HTML5.
    // Jika ada error (misal required kosong), proses berhenti & input merah.
    // Jika valid, dia akan otomatis memicu event @submit.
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
      await api.post('/api/hcadmin/employees', form);

      notify({
        type: 'success',
        message: 'Employee data created successfully!',
      });

      router.push({
        name: 'employee-list',
      });
    } else {
      const employeeId = route.params.id as string;

      await api.put(`/api/hcadmin/employees/${employeeId}`, form);

      notify({
        type: 'success',
        message: 'Changes saved successfully!',
      });

      router.push({
        name: 'employee-detail',
        params: {
          id: employeeId,
        },
      });
    }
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

defineExpose({
  actions: {
    edit: {
      visible: true,
      permission: 'employee.employee-list.edit',
      execute: toggleEditMode,
    },
    save: {
      visible: true,
      execute: triggerSubmit,
    },
    clone: {
      visible: true,
      permission: 'employee.employee-list.clone',
      execute: handleClone,
    },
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
  }
});
</script>
