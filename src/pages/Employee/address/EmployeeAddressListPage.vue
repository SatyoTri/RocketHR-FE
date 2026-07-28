<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Education</h1>
        </div>
      </div>
    </div>

    <EmployeeAddress ref="tablecomponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';
import EmployeeAddress from '@/components/employee/address/EmployeeAddress.vue';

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
