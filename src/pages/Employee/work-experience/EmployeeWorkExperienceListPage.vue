<template>
  <section>
    <WorkExperienceTable
      ref="tablecomponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import WorkExperienceTable from '@/components/employee/workexperience/WorkExperienceTable.vue';

const router = useRouter();
const route = useRoute();

const goCreate = () => {
  router.push({
    name: 'employee-work-experience-create',
    params: {
      employeeId: route.params.id as string,
    },
  });
};

const searchKeyword = ref('');

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employee.address.create',
      execute: goCreate,
    },
  },
});
</script>
