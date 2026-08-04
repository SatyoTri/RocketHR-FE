<template>
  <section>
    <EmployeeEducationTable
      ref="tablecomponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import EmployeeEducationTable from '@/components/employee/education/EmployeeEducationTable.vue';
import { usePermission } from '@/composables/permission';

const router = useRouter();
const route = useRoute();

const goCreate = () => {
  router.push({
    name: 'education-employee-create',
    params: {
      id: route.params.id,
    },
  });
};

const searchKeyword = ref('');

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employee.education.create',
      execute: goCreate,
    },
  },
});
</script>
