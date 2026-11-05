<template>
  <section>
    <InterfaceTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import InterfaceTable from '@/components/employment/interface/InterfaceTable.vue';

const route = useRoute();
const router = useRouter();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const tableComponentRef = ref<InstanceType<typeof InterfaceTable> | null>(null);

const goCreate = () =>
  router.push({
    name: 'employment-interface-create',
    params: { id: employmentId.value },
  });

defineExpose({
  actions: {
    create: {
      visible: true,
      permission: 'employment.interface.create',
      execute: goCreate,
    },
  },
});
</script>
