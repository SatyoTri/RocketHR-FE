<template>
  <section class="section">
    <FormSuratFilter :is-loading="loading" @search="onSearchData" />

    <div class="mt-5">
      <LetterResultTable
        ref="resultTableRef"
        :search-params="searchParams"
        api-endpoint="/api/hcadmin/letters/search"
        @preview="handlePreviewLetter"
        @loading-change="handleLoadingChange"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import FormSuratFilter, {
  type FormSuratFilterState,
} from '@/components/employment/letterform/FormSuratFilter.vue';

import LetterResultTable from '@/components/employment/letterform/LetterResultTable.vue';
import type { LetterOtherInfoPayload } from '@/components/employment/letterform/LetterOtherInfoModal.vue';

const router = useRouter();
const loading = ref(false);
const searchParams = ref<FormSuratFilterState | null>(null);

const resultTableRef = ref<{
  refreshTable: () => void;
} | null>(null);

/**
 * Dipanggil ketika user menekan tombol Show Data
 * pada FormSuratFilter.
 */
const onSearchData = (filterPayload: FormSuratFilterState) => {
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
 * Menangkap hasil submit form Other Information & Payroll dari modal
 * lalu membuka halaman preview surat di tab baru (sesuai target="_blank" di Visualforce).
 */
const handlePreviewLetter = (payload: LetterOtherInfoPayload) => {
  if (!searchParams.value) return;

  const query: Record<string, string> = {
    recordId: payload.row.id,
    type: searchParams.value.type,
    subType: searchParams.value.subType,
    filterBy: searchParams.value.filterBy,
    letterCity: payload.letterCity,
    letterDate: payload.letterDate,
  };

  if (searchParams.value.showOnAddress !== undefined) {
    query.showOnAddress = String(searchParams.value.showOnAddress);
  }

  if (payload.letterSurat) query.letterSurat = payload.letterSurat;
  if (payload.letterNoFs) query.letterNoFs = payload.letterNoFs;
  if (payload.letterTgl) query.letterTgl = payload.letterTgl;

  if (payload.gapok) query.gapok = payload.gapok;
  if (payload.tSpesial) query.tSpesial = payload.tSpesial;
  if (payload.tKhusus) query.tKhusus = payload.tKhusus;
  if (payload.bantuanPenugasan) {
    query.bantuanPenugasan = payload.bantuanPenugasan;
  }
  if (payload.bantuanTempat) query.bantuanTempat = payload.bantuanTempat;

  // Sesuaikan route name / path dengan halaman preview surat Anda
  const routeData = router.resolve({
    name: 'letter-form-preview',
    query,
  });

  window.open(routeData.href, '_blank');
};
</script>
