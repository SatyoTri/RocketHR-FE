<template>
  <div class="columns is-multiline is-variable is-1">
    <SingleSelect
      label="Employee"
      v-model="form.employeeId"
      url="/api/hcadmin/employees"
      label-key="name"
      value-key="employeeId"
      placeholder="Type to search employees..."
      column-class="is-12"
      :searchable="true"
      :disabled="true"
      :required="false"
      :initial-label="form.fullName"
    />

    <CompactField
      label="Institution Name"
      v-model="form.institutionName"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <Dropdown
      label="Education Type"
      v-model="form.educationType"
      :options="educationTypeOptions"
      label-key="label"
      value-key="value"
      :disabled="!isEditMode"
      required
      column-class="is-6"
      :initial-label="form.educationType"
    />

    <CompactField
      label="Faculty"
      v-model="form.faculty"
      :disabled="!isEditMode"
      column-class="is-6"
    />
    <CompactField
      label="Major"
      v-model="form.major"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactField
      label="Country"
      v-model="form.country"
      :disabled="!isEditMode"
      column-class="is-4"
    />
    <CompactField
      label="State/Province"
      v-model="form.stateOrProvince"
      :disabled="!isEditMode"
      column-class="is-4"
    />
    <CompactField
      label="City"
      v-model="form.city"
      :disabled="!isEditMode"
      column-class="is-4"
    />

    <Dropdown
      label="Start Month"
      v-model="form.startMonth"
      :options="monthOptions"
      label-key="label"
      value-key="value"
      :disabled="!isEditMode"
      column-class="is-3"
      :initial-label="form.startMonth"
    />

    <Dropdown
      label="Start Year"
      v-model="form.startYear"
      :options="yearOptions"
      label-key="label"
      :disabled="!isEditMode"
      value-key="value"
    />

    <Dropdown
      label="End Month"
      v-model="form.endMonth"
      :options="monthOptions"
      label-key="label"
      value-key="value"
      :disabled="!isEditMode"
      column-class="is-3"
    />

    <Dropdown
      label="End Year"
      v-model="form.endYear"
      :options="yearOptions"
      label-key="label"
      :disabled="!isEditMode"
      value-key="value"
    />

    <CompactField
      label="GPA Scale"
      v-model="form.gpaScale"
      :disabled="!isEditMode"
      column-class="is-6"
    />
    <CompactField
      label="GPA"
      v-model="form.gpa"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Certification No"
      v-model="form.certificationNo"
      :disabled="!isEditMode"
      column-class="is-6"
    />
    <CompactField
      label="Certificate Date"
      v-model="form.certificateDate"
      type="date"
      :disabled="!isEditMode"
      column-class="is-6"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import CompactField from '@/components/~global/CompactField.vue';
import { EducationType, EducationDto } from './education';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';
import { Employee } from '../Employee';
import Dropdown from '@/components/~global/Dropdown.vue';

const props = defineProps<{
  form: EducationDto;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const route = useRoute();

const employeeIdFromUrl = computed(() => {
  return route.params.id as string;
});

const employeeName = ref('');

const getEmployeeDetail = async () => {
  if (!employeeIdFromUrl.value) return;

  try {
    const response = await api.get<DefaultResponse<Employee>>(
      `/api/hcadmin/employees/${employeeIdFromUrl.value}`
    );

    employeeName.value = response.data.name;

    props.form.employeeId = employeeIdFromUrl.value;
    props.form.fullName = response.data.name;
  } catch (error) {
    console.error('Failed get employee detail', error);
  }
};

onMounted(() => {
  if (props.isCreateMode && employeeIdFromUrl.value) {
    getEmployeeDetail();
  }
});

const educationTypeOptions = Object.values(EducationType).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

const currentYear = new Date().getFullYear();

const yearOptions = Array.from({ length: 50 }, (_, i) => {
  const year = currentYear - i;

  return {
    value: year,
    label: String(year),
  };
});

const monthOptions = [
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' },
];
</script>

<style scoped></style>
