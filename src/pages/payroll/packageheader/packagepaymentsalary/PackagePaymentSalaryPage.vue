<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Package Payment Salary List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Package Payment Salary..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="payroll.package-payment-salary.create"
          >
            Add Package Payment Salary
          </Button>
        </div>
      </div>
    </div>

    <PackagePaymentSalaryTable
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

import PackagePaymentSalaryTable from '@/components/payroll/package-header/package-payment-salary/PackagePaymentSalaryTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'package-payment-salary-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<
  typeof PackagePaymentSalaryTable
> | null>(null);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
