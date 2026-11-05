<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Interface</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Interface..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="employment.interface.create"
          >
            Add Attendance Result
          </Button>
        </div>
      </div>
    </div>

    <InterfaceTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';

import InterfaceTable from '@/components/employment/interface/InterfaceTable.vue';

const router = useRouter();
const route = useRoute();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const isEmploymentDetail = computed(() => route.name === 'employment-interface');
const goCreate = () =>
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-interface-create'
      : 'interface-create',
    ...(isEmploymentDetail.value ? { params: { id: employmentId.value } } : {}),
  });

const tableComponentRef = ref<InstanceType<typeof InterfaceTable> | null>(null);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
