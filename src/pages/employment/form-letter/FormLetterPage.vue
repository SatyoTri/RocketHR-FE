<template>
  <section class="section">
    <FormSuratFilter :is-loading="loading" @search="onSearchData" />

    <div class="mt-5">
      <LetterResultTable
        ref="resultTableRef"
        :search-params="searchParams"
        api-endpoint="/api/hcadmin/letters/search"
        @select="handleSelectLetter"
        @loading-change="handleLoadingChange"
      />
    </div>

    <!-- Data yang dipilih untuk proses selanjutnya -->
    <div v-if="selectedLetter" class="mt-4">
      <div class="notification is-info is-light">
        <p class="has-text-weight-semibold">Selected Employee</p>
        <p>
          {{ selectedLetter.employeeNo }} -
          {{ selectedLetter.employeeName }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import FormSuratFilter, {
  type FormSuratFilterState,
} from '@/components/employment/letterform/FormSuratFilter.vue';

import LetterResultTable, {
  type LetterResultDTO,
} from '@/components/employment/letterform/LetterResultTable.vue';

const loading = ref(false);

const searchParams = ref<FormSuratFilterState | null>(null);

const selectedLetter = ref<LetterResultDTO | null>(null);

const resultTableRef = ref<{
  refreshTable: () => void;
} | null>(null);

/**
 * Dipanggil ketika user menekan tombol Show Data
 * pada FormSuratFilter.
 */
const onSearchData = (filterPayload: FormSuratFilterState) => {
  selectedLetter.value = null;

  searchParams.value = {
    ...filterPayload,
  };
};

/**
 * Menangkap perubahan loading dari LetterResultTable.
 */
const handleLoadingChange = (value: boolean) => {
  loading.value = value;
};

/**
 * Menangkap data employee yang dipilih dari tabel.
 */
const handleSelectLetter = (row: LetterResultDTO) => {
  selectedLetter.value = row;

  console.log('Selected letter:', row);
};
</script>
