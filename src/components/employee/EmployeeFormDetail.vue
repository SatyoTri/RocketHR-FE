<template>
  <section>
    <EmployeeFormPersonalInfo :form="form" :isEditMode="isEditMode" />
    <EmployeeFormContactInfo :form="form" :isEditMode="isEditMode" />
    <EmployeeFormDocumentInfo :form="form" :isEditMode="isEditMode" />
  </section>
</template>

<script setup lang="ts">
import EmployeeFormPersonalInfo from './employee-detail/EmployeeFormPersonalInfo.vue';
import EmployeeFormContactInfo from './employee-detail/EmployeeFormContactInfo.vue';
import EmployeeFormDocumentInfo from './employee-detail/EmployeeFormDocumentInfo.vue';
import { useRoute } from 'vue-router';
import { Employee } from './Employee';

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const route = useRoute();
</script>
