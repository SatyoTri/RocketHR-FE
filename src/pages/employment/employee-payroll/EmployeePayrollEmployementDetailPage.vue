<template>
  <section>
    <EmployeePayrollTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import EmployeePayrollTable from '@/components/employment/employee-payroll/EmployeePayrollTable.vue';
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);

const tableComponentRef = ref<InstanceType<typeof EmployeePayrollTable> | null>(
  null
);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
