<template>
  <section>
    <CertificationTable
      ref="tablecomponentRef"
      :employee-id="employeeId"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import CertificationTable from '@/components/employee/certification/CertificationTable.vue';

const router = useRouter();
const route = useRoute();

const employeeId = route.params.id as string;
const goCreate = () => {
  router.push({
    name: 'employee-certification-create',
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
      permission: 'employee.certification.create',
      execute: goCreate,
    },
  },
});
</script>
