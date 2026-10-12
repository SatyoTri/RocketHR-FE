<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Employee List</h5>
    </div>

    <div class="level mb-4">
      <div class="level-left">
        <div class="level-item">
          <span class="is-size-7 has-text-grey">
            Filtered by All Accounts &bull; Updated a few seconds ago
          </span>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item">
          <SearchInput v-model="searchKeyword" @search="triggerTableSearch" />
        </div>

        <div class="level-item">
          <Button size="small" icon-left="fas fa-filter" @click="openFilter">
            Filter
          </Button>
        </div>

        <div class="level-item">
          <Button
            size="small"
            icon-left="fas fa-sync-alt"
            @click="triggerTableSearch"
          />
        </div>

        <div class="level-item">
          <Button color="secondary" size="small" @click="goCreate">
            Add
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
