<template>
  <section>
    <EmployeeFormPersonalInfo :form="form" :isEditMode="isEditMode" />
    <EmployeeFormContactInfo :form="form" :isEditMode="isEditMode" />
    <EmployeeFormDocumentInfo :form="form" :isEditMode="isEditMode" />
  </section>
</template>

<script setup lang="ts">
import type { EmployeeFormState } from './EmployeeFormTypes';
import EmployeeFormPersonalInfo from './EmployeeFormPersonalInfo.vue';
import EmployeeFormContactInfo from './EmployeeFormContactInfo.vue';
import EmployeeFormDocumentInfo from './EmployeeFormDocumentInfo.vue';

const props = defineProps<{
  form: EmployeeFormState;
  isEditMode: boolean;
}>();
</script>
