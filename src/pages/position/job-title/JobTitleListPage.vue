<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Job Title List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>
        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Job Title..."
          />
        </div>
        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="position.job-title.create"
          >
            Add Job Title
          </Button>
        </div>
      </div>
    </div>

    <JobTitleTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :job-title-group-id="jobTitleGroupId"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import JobTitleTable from '@/components/position/job-title/JobTitleTable.vue';
import SearchInput from '@/components/~global/SearchInput.vue';

defineProps<{
  jobTitleGroupId: string;
}>();

const router = useRouter();
const goCreate = () => router.push({ name: 'job-title-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<typeof JobTitleTable> | null>(null);
const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
