<template>
  <section>
    <EducationTable ref="tablecomponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import EducationTable from '@/components/employee/education/EducationTable.vue';

const router = useRouter();
const route = useRoute();

const tablecomponentRef = ref<InstanceType<typeof EducationTable> | null>(null);

const goCreate = () => {
  router.push({
    name: 'education-employee-create',
    params: {
      id: route.params.id,
    },
  });
};

const searchKeyword = ref('');

const triggerBulkDelete = () => {
  tablecomponentRef.value?.handleBulkDelete();
};

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employee.education.create',
      execute: goCreate,
    },
    delete: {
      visible: true,
      permission: 'employee.education.delete',
      execute: triggerBulkDelete,
    },
  },
});
</script>
