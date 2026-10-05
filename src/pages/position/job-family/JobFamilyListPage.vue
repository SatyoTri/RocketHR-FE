<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Job Family List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Job Family..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="position.job-family.create"
          >
            Add Job Family
          </Button>
        </div>
      </div>
    </div>

    <JobFamilyTable ref="tableComponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import JobFamilyTable from '@/components/position/job-family/JobFamilyTable.vue';
import SearchInput from '@/components/~global/SearchInput.vue';

defineProps<{
  jobTitleGroupId: string;
}>();

const router = useRouter();
const goCreate = () => router.push({ name: 'job-family-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<typeof JobFamilyTable> | null>(null);
const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
