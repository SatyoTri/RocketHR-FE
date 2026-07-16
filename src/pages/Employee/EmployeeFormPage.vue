<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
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
          color="success"
          size="small"
          icon-left="fas fa-save"
          :loading="saving"
          @click="handleSave"
        >
          {{ isCreateMode ? 'Create' : 'Save' }}
        </Button>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">Memuat data...</button>
    </div>

    <EmployeeTabs
      v-else
      :form="form"
      :isEditMode="isEditMode"
      :isCreateMode="isCreateMode"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import EmployeeTabs from '@/components/employee/EmployeeTabs.vue';
import Button from '@/components/~global/Button.vue';
import type { EmployeeFormState } from '@/components/employee/EmployeeFormTypes';
import type { Employee } from '@/components/employee/Employee';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';

const route = useRoute();
const router = useRouter();
const loading = ref(false);
const saving = ref(false);
// const isEditMode = ref(false);
const isEditMode = computed(() => {
  return isCreateMode.value || route.path.endsWith('/edit');
});

const isCreateMode = computed(() => route.name === 'employee-create');
const pageTitle = computed(() =>
  isCreateMode.value ? 'Create Employee' : 'Employee Detail'
);

const createEmptyForm = (): EmployeeFormState => ({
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
});

const form = reactive<EmployeeFormState>(createEmptyForm());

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
  } catch (error) {
    console.error('Gagal memuat detail karyawan', error);
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = () => {
  if (route.path.endsWith('/edit')) {
    router.push(`/employee/${route.params.id}`);
  } else {
    router.push(`/employee/${route.params.id}/edit`);
  }
};

const handleSave = async () => {
  saving.value = true;
  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/employees', form);
      router.push({ name: 'employee-list' });
    } else {
      const employeeId = route.params.id as string;
      await api.put(`/api/hcadmin/employees/${employeeId}`, form);

      router.push(`/employee/${employeeId}`);
    }
  } catch (error) {
    console.error('Gagal menyimpan data karyawan', error);
  } finally {
    saving.value = false;
  }
};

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
