<template>
  <section>
    <YearToDateHeaderTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import YearToDateHeaderTable from '@/components/employment/yeartodateheader/YearToDateHeaderTable.vue';

const route = useRoute();
const router = useRouter();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const tableComponentRef = ref<InstanceType<
  typeof YearToDateHeaderTable
> | null>(null);

const goCreate = () =>
  router.push({
    name: 'employment-year-to-date-header-create',
    params: { id: employmentId.value },
  });

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employment.year-to-date-header.create',
      execute: goCreate,
    },
  },
});
</script>
