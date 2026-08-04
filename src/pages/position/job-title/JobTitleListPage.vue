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
        <div class="level-item">
          <Button
            color="link"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
          >
            Add Job Title
          </Button>
        </div>
      </div>
    </div>

    <JobTitleTable ref="tableComponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import JobTitleTable from '@/components/position/job-title/JobTitleTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'job-title-create' });

const searchKeyword = ref('');
</script>
