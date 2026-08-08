<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton></BackButton>
        <div>
          <h1 class="title is-4 mb-1">Create Employee</h1>
        </div>
      </div>

      <div class="level-right">
        <Button
          color="info"
          size="small"
          icon-left="fas fa-save"
          :loading="saving"
          @click="handleSave"
        >
          Create
        </Button>
      </div>
    </div>

    <EmployeeFormDetail
      ref="employeeFormDetailRef"
      :form="form"
      :is-edit-mode="true"
    />
  </section>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import EmployeeFormDetail from '@/components/employee/EmployeeFormDetail.vue';
import type { Employee } from '@/components/employee/Employee';

import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';

const router = useRouter();

const saving = ref(false);
const employeeFormDetailRef = ref<any>(null);

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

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

  photoProfile: '',

  username: '',
});

const form = reactive<Employee>(createEmptyForm());

const handleSave = async () => {
  if (
    employeeFormDetailRef.value?.validateForm &&
    !employeeFormDetailRef.value.validateForm()
  ) {
    notify({
      type: 'danger',
      message: 'Please fill in all required fields.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Create Employee',
    message: 'Are you sure you want to create this new employee record?',
    confirmText: 'Yes, Create',
    type: 'is-success',
  });

  if (!isConfirmed) return;

  saving.value = true;

  try {
    await api.post('/api/hcadmin/employees', form);

    notify({
      type: 'success',
      message: 'Employee data created successfully!',
    });

    router.push({
      name: 'employee-list',
    });
  } catch (error) {
    const err = error as Error;
    notify({
      type: 'error',
      message: err.message || 'Failed to create new employee data.',
    });
    console.error(error);
  } finally {
    saving.value = false;
  }
};

onMounted(() => {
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
});
</script>
