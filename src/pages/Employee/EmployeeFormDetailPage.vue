<template>
  <EmployeeFormDetail :form="form" :isEditMode="isEditMode" />
</template>

<script setup lang="ts">
import EmployeeFormDetail from '@/components/employee/EmployeeFormDetail.vue';
import type { Employee } from '@/components/employee/Employee';

defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();
</script>
