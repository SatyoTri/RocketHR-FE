<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Year To Date Detail List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search YTD Detail..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="employment.year-to-date-detail.create"
          >
            Add Year To Date Detail
          </Button>
        </div>
      </div>
    </div>

    <YearToDateDetailTable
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

import YearToDateDetailTable from '@/components/employment/yeartodateheader/yeartodatedetail/YearToDateDetailTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'year-to-date-detail-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<
  typeof YearToDateDetailTable
> | null>(null);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
