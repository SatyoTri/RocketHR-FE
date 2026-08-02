<template>
  <section>
    <FamilyTable ref="tablecomponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import FamilyTable from '@/components/employee/family/FamilyTable.vue';

const router = useRouter();
const route = useRoute();

const goCreate = () => {
  router.push({
    name: 'family-create',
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
