<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Work Experience List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>
        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="employee.work-experience.create"
          >
            Add Work Experience
          </Button>
        </div>
      </div>
    </div>

    <WorkExperienceTable
      ref="tablecomponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import WorkExperienceTable from '@/components/employee/workexperience/WorkExperienceTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'work-experience-create' });

const searchKeyword = ref('');
</script>
