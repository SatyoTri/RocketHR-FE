<template>
  <section>
    <TrainingTable
      ref="tablecomponentRef"
      :search-keyword="searchKeyword"
      :employee-id="employeeId"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import TrainingTable from '@/components/employee/training/TrainingTable.vue';

const router = useRouter();
const route = useRoute();

const employeeId = route.params.id as string;
const goCreate = () => {
  router.push({
    name: 'employee-training-create',
    params: {
      id: employeeId,
    },
  });
};

const searchKeyword = ref('');

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employee.training.create',
      execute: goCreate,
    },
  },
});
</script>
