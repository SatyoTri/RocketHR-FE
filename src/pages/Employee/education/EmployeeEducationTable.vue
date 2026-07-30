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
    create: goCreate,
  },
});
</script>
