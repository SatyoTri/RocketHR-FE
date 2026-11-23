<template>
  <section class="section">
    <FormSuratFilter :is-loading="loading" @search="onSearchData" />

    <div class="mt-5">
      <div class="level mb-4">
        <div class="level-left">
          <div class="level-item">
            <span class="is-size-7 has-text-grey">
              {{ filterSummary }} &bull; {{ updatedLabel }}
            </span>
          </div>
        </div>

        <div class="level-right">
          <div class="level-item">
            <SearchInput
              v-model="searchKeyword"
              placeholder="Search Letter..."
              @search="triggerTableSearch"
            />
          </div>

          <div class="level-item">
            <Button
              size="small"
              :icon-left-component="Refresh"
              :disabled="!searchParams || loading"
              @click="triggerTableSearch"
            />
          </div>
        </div>
      </div>

      <LetterResultTable
        ref="resultTableRef"
        :search-params="searchParams"
        :search-keyword="appliedSearchKeyword"
        api-endpoint="/api/hcadmin/letters/search"
        @preview="handlePreviewLetter"
        @loading-change="handleLoadingChange"
        @refreshed="handleTableRefreshed"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Refresh } from '@iconoir/vue';

import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import FormSuratFilter, {
  type FormSuratFilterState,
} from '@/components/employment/letterform/FormSuratFilter.vue';
import LetterResultTable from '@/components/employment/letterform/LetterResultTable.vue';
import type { LetterOtherInfoPayload } from '@/components/employment/letterform/LetterOtherInfoModal.vue';

const router = useRouter();
const loading = ref(false);
const searchParams = ref<FormSuratFilterState | null>(null);

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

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
 * Trigger pencarian keyword atau refresh tabel hasil surat.
 */
const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  resultTableRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const activeFilters = [
    ...(searchParams.value?.type ? [`Type: ${searchParams.value.type}`] : []),
    ...(searchParams.value?.subType
      ? [`Sub Type: ${searchParams.value.subType}`]
      : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'No filter applied yet';
});

const updatedLabel = computed(() => {
  if (lastRefreshedAt.value === null) return 'Not updated yet';

  const seconds = Math.max(
    0,
    Math.floor((currentTime.value - lastRefreshedAt.value) / 1000)
  );

  if (seconds < 5) return 'Updated just now';
  if (seconds < 60) return `Updated ${seconds} seconds ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60)
    return `Updated ${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24)
    return `Updated ${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;

  const days = Math.floor(hours / 24);
  return `Updated ${days} ${days === 1 ? 'day' : 'days'} ago`;
});

/**
 * Menangkap perubahan loading dari LetterResultTable.
 */
const handleLoadingChange = (value: boolean) => {
  loading.value = value;
  if (!value && searchParams.value) {
    lastRefreshedAt.value = Date.now();
    currentTime.value = Date.now();
  }
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
  currentTime.value = Date.now();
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

onMounted(() => {
  relativeTimeTimer = setInterval(() => {
    currentTime.value = Date.now();
  }, 1000);
});

onBeforeUnmount(() => {
  if (relativeTimeTimer) clearInterval(relativeTimeTimer);
});
</script>
