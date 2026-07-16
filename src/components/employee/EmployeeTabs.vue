<template>
  <section>
    <div class="tabs is-boxed mb-5">
      <ul>
        <li
          v-for="tab in visibleTabs"
          :key="tab.id"
          :class="{ 'is-active': activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <a>{{ tab.label }}</a>
        </li>
      </ul>
    </div>

    <EmployeeFormDetail
      v-if="activeTab === 'detail'"
      :form="form"
      :isEditMode="isEditMode"
    />

    <!-- <EmployeeHistory v-if="activeTab === 'history'" :employeeId="form.employeeId" /> -->
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import EmployeeFormDetail from './EmployeeFormDetail.vue';
import type { EmployeeFormState } from './EmployeeFormTypes';

const props = defineProps<{
  form: EmployeeFormState;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const allTabs = [
  { id: 'detail', label: 'Detail' },
  { id: 'history', label: 'History' },
  { id: 'attendance', label: 'Employment' },
];

// Gunakan computed untuk memfilter tab secara dinamis
const visibleTabs = computed(() => {
  // Jika sedang mode Create, hanya kembalikan tab 'Detail'
  if (props.isCreateMode) {
    return allTabs.filter((tab) => tab.id === 'detail');
  }
  // Jika mode Edit/Detail, kembalikan semua tab
  return allTabs;
});

const activeTab = ref('detail');
</script>
