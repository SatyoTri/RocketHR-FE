<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Employee List</h1>
        </div>
      </div>

      <div class="level-right">
        <!-- Pencarian -->
        <div class="level-item">
          <SearchInput v-model="searchKeyword" @search="triggerTableSearch" />
        </div>

        <!-- Tombol Filter -->
        <div class="level-item">
          <Button size="small" icon-left="fas fa-filter" @click="openFilter">
            Filter
          </Button>
        </div>

        <!-- Tombol Refresh -->
        <div class="level-item">
          <Button
            size="small"
            icon-left="fas fa-sync-alt"
            @click="triggerTableSearch"
          />
        </div>

        <!-- Tombol Add Employee -->
        <div class="level-item">
          <Button
            color="secondary"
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
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'employee-create' });

const searchKeyword = ref('');
const tableComponentRef = ref<InstanceType<typeof EmployeeTable> | null>(null);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};

// Fungsi placeholder untuk trigger filter
const openFilter = () => {
  console.log('Open filter menu/modal');
};
</script>
