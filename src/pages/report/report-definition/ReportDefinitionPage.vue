<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <p class="subtitle is-6 has-text-grey">Report Data</p>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item">
          <Button
            color="link"
            size="small"
            icon-left="fas fa-sync-alt"
            @click="triggerTableSearch"
          >
            Refresh Data
          </Button>
        </div>
      </div>
    </div>

    <ReportDefinitionTable
      ref="tableComponentRef"
      :definition-id="definitionId"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import ReportDefinitionTable from '@/components/report/report-definition/ReportDefinitionTable.vue';

const router = useRouter();
const route = useRoute();

const searchKeyword = ref('');

const definitionId = computed<string>(() => {
  return (route.params.id as string) || '';
});

const tableComponentRef = ref<InstanceType<
  typeof ReportDefinitionTable
> | null>(null);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};

const goBack = () => {
  router.back();
};
</script>
