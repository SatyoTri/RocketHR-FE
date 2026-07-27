<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Education List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>
        <div class="level-item">
          <Button
            color="link"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
          >
            Add Education
          </Button>
        </div>
      </div>
    </div>

    <!-- <RoleTable ref="tableComponentRef" :search-keyword="searchKeyword" /> -->
    <EducationTable ref="tablecomponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import EducationTable from '@/components/employee/education/EducationTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'employee-education-create' });

const searchKeyword = ref('');
// const tableComponentRef = ref<InstanceType<typeof EmployeeTable> | null>(null);

// const triggerTableSearch = () => {
//   tableComponentRef.value?.refreshTable();
// };
</script>
