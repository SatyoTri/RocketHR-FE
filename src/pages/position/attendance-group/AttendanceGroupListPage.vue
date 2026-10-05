<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Attendance Group List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Attendance Group..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="position.attendance-group.create"
          >
            Add Attendance Group
          </Button>
        </div>
      </div>
    </div>

    <AttendanceGroupTable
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
import AttendanceGroupTable from '@/components/position/attendance-group/AttendanceGroupTable.vue';

defineProps<{
  jobTitleGroupId?: string;
}>();

const router = useRouter();
const goCreate = () => router.push({ name: 'attendance-group-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<typeof AttendanceGroupTable> | null>(
  null
);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
