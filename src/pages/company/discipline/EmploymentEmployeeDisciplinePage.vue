<template>
  <section>
    <EmployeeDisciplineTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import EmployeeDisciplineTable from '@/components/company/discipline/EmployeeDisciplineTable.vue';

const route = useRoute();
const router = useRouter();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const tableComponentRef = ref<InstanceType<
  typeof EmployeeDisciplineTable
> | null>(null);

const goCreate = () =>
  router.push({
    name: 'employment-employee-discipline-create',
    params: { id: employmentId.value },
  });

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'company.employee-discipline.create',
      execute: goCreate,
    },
  },
});
</script>
