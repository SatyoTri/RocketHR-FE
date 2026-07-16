<template>
  <section>
    <EmployeeFormPersonalInfo :form="form" :isEditMode="isEditMode" />
    <EmployeeFormContactInfo :form="form" :isEditMode="isEditMode" />
    <EmployeeFormDocumentInfo :form="form" :isEditMode="isEditMode" />
  </section>
</template>

<script setup lang="ts">
import type { EmployeeFormState } from './EmployeeFormTypes';
import EmployeeFormPersonalInfo from './employee-detail/EmployeeFormPersonalInfo.vue';
import EmployeeFormContactInfo from './employee-detail/EmployeeFormContactInfo.vue';
import EmployeeFormDocumentInfo from './employee-detail/EmployeeFormDocumentInfo.vue';
import { useRoute } from 'vue-router';

const props = defineProps<{
  form: EmployeeFormState;
  isEditMode: boolean;
}>();

const route = useRoute();
</script>
