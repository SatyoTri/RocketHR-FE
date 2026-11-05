<template>
  <section>
    <MonthToDateHeaderTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import MonthToDateHeaderTable from '@/components/employment/month-to-date-header/MonthToDateHeaderTable.vue';

const route = useRoute();
const router = useRouter();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const tableComponentRef = ref<InstanceType<
  typeof MonthToDateHeaderTable
> | null>(null);

const goCreate = () =>
  router.push({
    name: 'employment-month-to-date-header-create',
    params: { id: employmentId.value },
  });

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employment.month-to-date-header.create',
      execute: goCreate,
    },
  },
});
</script>
