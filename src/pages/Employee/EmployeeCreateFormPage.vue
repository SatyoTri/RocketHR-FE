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
          color="secondary"
          size="small"
          :loading="saving"
          type="submit"
          form="employee-form"
          permission="employee.employee-list.create"
        >
          Create
        </Button>
      </div>
    </div>

    <EmployeeFormDetail
      ref="employeeFormDetailRef"
      @submit="handleSave"
      @photo-selected="pendingPhotoFile = $event"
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
import type { DefaultResponse } from '@/types/response';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import { uploadEmployeePhoto } from '@/components/employee/uploadEmployeePhoto';

const router = useRouter();

const saving = ref(false);
const employeeFormDetailRef = ref<any>(null);
const pendingPhotoFile = ref<File | null>(null);

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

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
  peerIds: [],
  photoProfile: null,
  employmentId: null,
  employmentName: null,
  fkpRequestId: null,
  fkpRequestName: null,
  educationTitle2: null,
});

const form = reactive<Employee>(createEmptyForm());

const handleSave = async () => {
  const isConfirmed = await confirm({
    title: 'Create Employee',
    message: 'Are you sure you want to create this new employee record?',
    confirmText: 'Yes, Create',
    type: 'is-success',
  });

  if (!isConfirmed) return;

  saving.value = true;

  let createdEmployee: Employee | null = null;

  try {
    const response = await api.post<DefaultResponse<Employee>>(
      '/api/hcadmin/employees',
      form
    );
    createdEmployee = response?.data ?? (response as unknown as Employee);

    if (pendingPhotoFile.value) {
      const createdId = createdEmployee?.id || createdEmployee?.employeeId;
      if (!createdId) {
        notify({
          type: 'error',
          message:
            'Employee created, but the profile photo could not be uploaded because the employee ID was not returned.',
        });
        router.push({ name: 'employee-list' });
        return;
      }

      await uploadEmployeePhoto(createdId, pendingPhotoFile.value);
      pendingPhotoFile.value = null;
    }

    notify({
      type: 'success',
      message: 'Employee data created successfully!',
    });

    router.push({
      name: 'employee-list',
    });
  } catch (error) {
    console.error(error);
    if (createdEmployee) {
      notify({
        type: 'error',
        message:
          'Employee created, but the profile photo could not be uploaded. You can upload it from the employee edit page.',
      });
      if (createdEmployee.id) {
        router.push({
          name: 'employee-detail',
          params: { id: createdEmployee.id },
        });
      } else {
        router.push({ name: 'employee-list' });
      }
    } else {
      const err = error as Error;
      notify({
        type: 'error',
        message: err.message || 'Failed to create new employee data.',
      });
    }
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
