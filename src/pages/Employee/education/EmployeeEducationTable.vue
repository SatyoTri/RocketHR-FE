<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Education</h1>
        </div>
      </div>
    </div>

    <EmployeeEducationTable
      ref="tablecomponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import EmployeeEducationTable from '@/components/employee/education/EmployeeEducationTable.vue';
import { useRoute } from 'vue-router';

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
