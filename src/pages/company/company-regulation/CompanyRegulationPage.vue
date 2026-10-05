<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Company Regulation List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Company Regulation..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="company.company-regulation.create"
          >
            Add Company Regulation
          </Button>
        </div>
      </div>
    </div>

    <CompanyRegulationTable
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

import CompanyRegulationTable from '@/components/company/company-regulation/CompanyRegulationTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'company-regulation-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<
  typeof CompanyRegulationTable
> | null>(null);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
