<template>
  <section>
    <EmployeeElementTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import EmployeeElementTable from '@/components/employment/employee-element/EmployeeElementTable.vue';

const route = useRoute();
const router = useRouter();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const tableComponentRef = ref<InstanceType<
  typeof EmployeeElementTable
> | null>(null);

const goCreate = () =>
  router.push({
    name: 'employment-employee-element-create',
    params: { id: employmentId.value },
  });

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employment.employee-element.create',
      execute: goCreate,
    },
  },
});
</script>
