<template>
  <section>
    <AddressTable
      ref="tablecomponentRef"
      :employee-id="employeeId"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import AddressTable from '@/components/employee/address/AddressTable.vue';
import { usePermission } from '@/composables/permission';

const router = useRouter();
const route = useRoute();

const employeeId = route.params.id as string;

const goCreate = () => {
  router.push({
    name: 'employee-address-create',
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
      permission: 'employee.address.create',
      execute: goCreate,
    },
  },
});
</script>
