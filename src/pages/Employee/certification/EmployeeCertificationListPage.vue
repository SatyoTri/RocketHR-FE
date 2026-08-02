<template>
  <section>
    <CertificationTable
      ref="tablecomponentRef"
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

const goCreate = () => {
  router.push({
    name: 'certification-create',
    query: {
      employeeId: route.params.id as string,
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
