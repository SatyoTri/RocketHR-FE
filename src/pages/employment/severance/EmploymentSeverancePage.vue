<template>
  <section>
    <SeveranceTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import SeveranceTable from '@/components/employment/severance/SeveranceTable.vue';

const route = useRoute();
const router = useRouter();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const tableComponentRef = ref<InstanceType<typeof SeveranceTable> | null>(null);

const goCreate = () =>
  router.push({
    name: 'employment-severance-create',
    params: { id: employmentId.value },
  });

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employment.severance.create',
      execute: goCreate,
    },
  },
});
</script>
