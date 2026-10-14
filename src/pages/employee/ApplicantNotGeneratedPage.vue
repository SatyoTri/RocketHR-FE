<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Applicants Awaiting Generation</h5>
    </div>

    <div class="level mb-4">
      <div class="level-left"></div>
      <div class="level-right">
        <div class="level-item">
          <Button
            size="small"
            icon-left="fas fa-sync-alt"
            aria-label="Refresh applicants"
            @click="refreshApplicants"
          >
            Refresh
          </Button>
        </div>
      </div>
    </div>

    <ApplicantNotGeneratedTable ref="tableComponentRef" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ApplicantNotGeneratedTable from '@/components/employee/ApplicantNotGeneratedTable.vue';
import Button from '@/components/~global/Button.vue';

const tableComponentRef = ref<InstanceType<
  typeof ApplicantNotGeneratedTable
> | null>(null);

const refreshApplicants = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
