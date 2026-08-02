<template>
  <EducationForm
    :form="form"
    :is-edit-mode="isEditMode"
    :is-create-mode="isCreateMode"
    :employee-select-disabled="true"
  />
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import EducationForm from '@/components/employee/education/EducationForm.vue';
import { api } from '@/boot/axios';
import type { DefaultResponse } from '@/types/response';
import type { Employee } from '../Employee';
import type { EducationDto } from './education';

const props = defineProps<{
  form: EducationDto;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const route = useRoute();

const employeeIdFromUrl = computed(() => route.params.id as string);

const getEmployeeDetail = async () => {
  if (!employeeIdFromUrl.value) {
    return;
  }

  try {
    const response = await api.get<DefaultResponse<Employee>>(
      `/api/hcadmin/employees/${employeeIdFromUrl.value}`
    );

    props.form.employeeId = employeeIdFromUrl.value;
    props.form.fullName = response.data.name;
  } catch (error) {
    console.error('Failed get employee detail', error);
  }
};

onMounted(() => {
  if (props.isCreateMode && employeeIdFromUrl.value) {
    void getEmployeeDetail();
  }
});
</script>
