<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Employee List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px">
          <ApiDropdown
            v-model="filterDepartmentId"
            url="/api/hcadmin/departments"
            label-key="name"
            value-key="id"
            placeholder="Semua Departemen"
            :searchable="true"
            @change="triggerTableSearch"
          />
        </div>

        <div class="level-item mr-3">
          <EmployeeSearch
            v-model="searchKeyword"
            @search="triggerTableSearch"
          />
        </div>
        <div class="level-item">
          <Button
            color="link"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
          >
            Add Employee
          </Button>
        </div>
      </div>
    </div>

    <EmployeeTable ref="tableComponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import EmployeeTable from '@/components/employee/EmployeeTable.vue';
import EmployeeSearch from '@/components/employee/EmployeeSearch.vue';
import Button from '@/components/~global/Button.vue';
import ApiDropdown from '@/components/~global/ApiDropdown.vue';

const filterDepartmentId = ref<number | null>(null);

const router = useRouter();
const goCreate = () => router.push({ name: 'employee-create' });

const searchKeyword = ref('');
const tableComponentRef = ref<InstanceType<typeof EmployeeTable> | null>(null);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
