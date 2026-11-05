<template>
  <section>
    <AssignmentTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import AssignmentTable from '@/components/employment/assignment/AssignmentTable.vue';
const router = useRouter();
const route = useRoute();

const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);

const goCreate = () =>
  router.push({
    name: 'employment-assignment-create',
    params: { id: employmentId.value },
  });

const tableComponentRef = ref<InstanceType<typeof AssignmentTable> | null>(
  null
);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employment.assignment.create',
      execute: goCreate,
    },
  },
});
</script>
