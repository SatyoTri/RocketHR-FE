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
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import EmployeePayrollTable from '@/components/employment/employee-payroll/EmployeePayrollTable.vue';

const route = useRoute();
const router = useRouter();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const tableComponentRef = ref<InstanceType<
  typeof EmployeePayrollTable
> | null>(null);

const goCreate = () =>
  router.push({
    name: 'employment-employee-payroll-create',
    params: { id: employmentId.value },
  });

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employment.employee-payroll.create',
      execute: goCreate,
    },
  },
});
</script>
