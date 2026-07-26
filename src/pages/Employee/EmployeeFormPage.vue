<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton></BackButton>
        <div>
          <h1 class="title is-4 mb-1">{{ pageTitle }}</h1>
        </div>
      </div>

      <div class="level-right">
        <Button
          v-if="!isCreateMode"
          color="link"
          size="small"
          icon-left="fas fa-edit"
          @click="toggleEditMode"
        >
          {{ isEditMode ? 'Cancel' : 'Edit' }}
        </Button>
        <Button
          color="info"
          size="small"
          icon-left="fas fa-save"
          :loading="saving"
          @click="handleSave"
        >
          {{ isCreateMode ? 'Create' : 'Save' }}
        </Button>
        <Button
          color="success"
          size="small"
          icon-left="fas fa-save"
          :loading="saving"
          @click="handleSave"
        >
          Clone
        </Button>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">Memuat data...</button>
    </div>

    <BaseTabs
      v-if="!isCreateMode"
      :tabs="visibleTabs"
      :active-tab="currentTab"
      @change="changeTab"
    />

    <template v-if="isCreateMode">
      <EmployeeFormDetail :form="form" :isEditMode="true" />
    </template>

    <RouterView v-else :form="form" :isEditMode="isEditMode" />
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { RouterView, useRoute, useRouter } from 'vue-router';
import BaseTabs, { TabItem } from '@/components/~global/BaseTabs.vue';
import Button from '@/components/~global/Button.vue';
import type { Employee } from '@/components/employee/Employee';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';

import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import BackButton from '@/components/~global/BackButton.vue';
import EmployeeFormDetail from '@/components/employee/EmployeeFormDetail.vue';

const route = useRoute();
const router = useRouter();
const loading = ref(false);
const saving = ref(false);

const { confirm } = useConfirmDialog();

const { notify } = useNotify();

const isEditMode = computed(() => {
  return isCreateMode.value || route.name === 'employee-edit';
});

const isCreateMode = computed(() => route.name === 'employee-create');
const pageTitle = computed(() =>
  isCreateMode.value ? 'Create Employee' : 'Employee Detail'
);

const createEmptyForm = (): Employee => ({
  employeeId: '',
  name: '',
  applicantNo: '',
  birthPlace: '',
  bloodType: '',
  birthDate: null,
  familyCardNo: '',
  firstName: null,
  ktpName: '',
  fullNameTitle: '',
  gender: 'Male',
  hireDate: null,
  lastName: null,
  maritalStatus: '',
  marriedDate: null,
  marriedPlace: null,
  middleName: null,
  mobilePhone: '',
  mobilePhone1: '',
  mobilePhone2: null,
  mobilePhone3: null,
  nationality: '',
  npwpNo: null,
  npwpDate: null,
  nircDate: null,
  nircExpirationDate: null,
  nircNo: null,
  officeMail: null,
  email: '',
  phone: null,
  phoneExt: null,
  religion: '',
  needSync: false,
  lastEducation: '',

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
  peerIds: [],
  photoProfile: '',
  username: '',
});

const form = reactive<Employee>(createEmptyForm());

const formatDate = (timestamp: number | null) => {
  if (!timestamp) return null;
  return new Date(timestamp).toISOString().split('T')[0];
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
    // const result = response;
  } catch (error) {
    notify({
      type: 'error',
      message: 'Gagal memuat detail karyawan. Silakan coba lagi.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const employeeId = route.params.id as string;

  if (isEditMode.value) {
    const isConfirmed = await confirm({
      title: 'Discard Changes?',
      message:
        'Are you sure you want to cancel? Any unsaved changes will be lost.',
      confirmText: 'Yes, Discard',
      cancelText: 'No, Keep Editing',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    fetchEmployeeDetail(employeeId);
    router.push({ name: 'employee-detail', params: { id: employeeId } });
  } else {
    router.push({ name: 'employee-edit', params: { id: employeeId } });
  }
};

const handleSave = async () => {
  const isConfirmed = await confirm({
    title: isCreateMode.value ? 'Create Employee' : 'Save Changes',
    message: isCreateMode.value
      ? 'Are you sure you want to create this new employee record?'
      : 'Are you sure you want to save these changes?',
    confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
    type: 'is-success',
  });

  if (!isConfirmed) return;

  saving.value = true;
  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/employees', form);
      notify({ type: 'success', message: 'Data karyawan berhasil dibuat!' });
      router.push({ name: 'employee-list' });
    } else {
      const employeeId = route.params.id as string;
      await api.put(`/api/hcadmin/employees/${employeeId}`, form);
      notify({ type: 'success', message: 'Perubahan berhasil disimpan!' });
      router.push(`/employee/${employeeId}`);
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Gagal menyimpan data karyawan. Periksa kembali input Anda.',
    });
    console.error('Gagal menyimpan data karyawan', error);
  } finally {
    saving.value = false;
  }
};

const allTabs = [
  {
    id: 'detail',
    label: 'Detail',
    route: 'employee-detail',
  },
  {
    id: 'history',
    label: 'History',
    route: 'employee-history',
  },
  {
    id: 'employment',
    label: 'Employment',
    route: 'employee-employment',
  },
];

const currentTab = computed(() => {
  switch (route.name) {
    case 'employee-history':
      return 'history';

    case 'employee-employment':
      return 'employment';

    default:
      return 'detail';
  }
});

const changeTab = (tab: TabItem) => {
  router.push({ name: tab.route, params: { id: route.params.id } });
};

const visibleTabs = computed(() => {
  if (isCreateMode.value || isEditMode.value) {
    return allTabs.filter((tab) => tab.id === 'detail');
  }

  return allTabs;
});

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());
    return;
  }

  const employeeId = route.params.id as string | undefined;
  if (employeeId) {
    fetchEmployeeDetail(employeeId);
  }
});
</script>
