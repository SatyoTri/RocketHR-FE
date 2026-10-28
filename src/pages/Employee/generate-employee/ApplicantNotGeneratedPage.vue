<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Applicants</h5>
    </div>

    <div class="level mb-4">
      <div class="level-left"></div>
      <div class="level-right">
        <div class="level-item">
          <SearchInput v-model="searchKeyword" @search="refreshApplicants" />
        </div>
        <div class="level-item">
          <Button
            size="small"
            :icon-left-component="Refresh"
            aria-label="Refresh applicants"
            @click="refreshApplicants"
          >
            Refresh
          </Button>
        </div>
      </div>
    </div>

    <ApplicantNotGeneratedTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from '@/components/~global/Button.vue';
import ApplicantNotGeneratedTable from '@/components/employee/generate-employee/ApplicantNotGeneratedTable.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import { Refresh } from '@iconoir/vue';

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<
  typeof ApplicantNotGeneratedTable
> | null>(null);

const refreshApplicants = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
