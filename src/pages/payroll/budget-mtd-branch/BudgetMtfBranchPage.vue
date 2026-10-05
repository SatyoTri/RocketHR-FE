<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Budget MTD Branch List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Budget MTD Branch..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="payroll.budget-mtd-branch.create"
          >
            Add Budget MTD Branch
          </Button>
        </div>
      </div>
    </div>

    <BudgetMtdBranchTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';

import BudgetMtdBranchTable from '@/components/payroll/budget-mtd-branch/BudgetMtdBranchTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'budget-mtd-branch-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<typeof BudgetMtdBranchTable> | null>(
  null
);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
