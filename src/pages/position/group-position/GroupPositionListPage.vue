<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Group Location List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Cost Center..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="position.group-location.create"
          >
            Add Group Location
          </Button>
        </div>
      </div>
    </div>

    <GroupLocationTable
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
import CostCenterTable from '@/components/position/cost-center/CostCenterTable.vue';
import GroupLocationTable from '@/components/position/group-location/GroupLocationTable.vue';

defineProps<{
  jobTitleGroupId: string;
}>();

const router = useRouter();
const goCreate = () => router.push({ name: 'group-location-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<typeof CostCenterTable> | null>(
  null
);
const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
