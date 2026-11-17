<template>
  <section class="section letter-preview">
    <header
      class="is-flex is-align-items-center is-justify-content-space-between mb-5"
    >
      <div class="buttons">
        <button type="button" class="button" @click="router.back()">
          Kembali
        </button>
        <button
          type="button"
          class="button is-primary"
          :disabled="!preview"
          @click="printPreview"
        >
          Cetak
        </button>
      </div>
    </header>

    <div v-if="loading" class="notification is-info is-light">
      Memuat data preview...
    </div>
    <div v-else-if="errorMessage" class="notification is-danger is-light">
      {{ errorMessage }}
    </div>
    <template v-else-if="preview">
      <PkwtContractPreview
        v-if="preview.type === 'PKWT'"
        :fields="preview.fields"
      />
      <PkwttMtContractPreview
        v-else-if="preview.subType === 'PKWTT untuk MT'"
        :fields="preview.fields"
      />
      <PkwttContractPreview
        v-else-if="preview.type === 'PKWTT'"
        :fields="preview.fields"
      />
      <ProgramPendidikanPreview
        v-else-if="preview.subType === 'Perjanjian Program Pendidikan'"
        :fields="preview.fields"
      />
      <template v-else>
        <article class="box">
          <h2 class="title is-6">Informasi Surat</h2>
          <div class="columns is-multiline">
            <div
              v-for="item in letterInformation"
              :key="item.label"
              class="column is-6-tablet is-4-desktop"
            >
              <p class="has-text-grey is-size-7">{{ item.label }}</p>
              <p class="has-text-weight-medium">{{ item.value }}</p>
            </div>
          </div>
        </article>

        <article class="box">
          <h2 class="title is-6">Data Preview</h2>
          <div class="columns is-multiline">
            <div
              v-for="field in previewFields"
              :key="field.key"
              class="column is-6-tablet is-4-desktop"
            >
              <p class="has-text-grey is-size-7">{{ field.label }}</p>
              <p class="has-text-weight-medium">{{ field.value }}</p>
            </div>
          </div>
          <p v-if="previewFields.length === 0" class="has-text-grey">
            Tidak ada data preview.
          </p>
        </article>

        <article v-if="additionalInformation.length > 0" class="box">
          <h2 class="title is-6">Informasi Tambahan</h2>
          <div class="columns is-multiline">
            <div
              v-for="item in additionalInformation"
              :key="item.label"
              class="column is-6-tablet is-4-desktop"
            >
              <p class="has-text-grey is-size-7">{{ item.label }}</p>
              <p class="has-text-weight-medium">{{ item.value }}</p>
            </div>
          </div>
        </article>
      </template>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { api } from '@/boot/axios';
import PkwtContractPreview from '@/components/employment/letterform/PkwtContractPreview.vue';
import PkwttContractPreview from '@/components/employment/letterform/preview/PkwttContractPreview.vue';
import PkwttMtContractPreview from '@/components/employment/letterform/preview/PkwttMtContractPreview.vue';
import ProgramPendidikanPreview from '@/components/employment/letterform/preview/ProgramPendidikanPreview.vue';

interface FormLetterPreview {
  recordId: string;
  type: string;
  subType: string;
  fields: Record<string, unknown>;
}

interface DataResponse<T> {
  data: T;
  message: string;
  status: string;
  statusCode: number;
}

interface PreviewDisplayField {
  key: string;
  label: string;
  value: string;
}

const route = useRoute();
const router = useRouter();

const queryValue = (value: unknown): string => {
  if (Array.isArray(value)) {
    return typeof value[0] === 'string' ? value[0] : '';
  }
  return typeof value === 'string' ? value : '';
};

const type = queryValue(route.query.type);
const subType = queryValue(route.query.subType);
const recordId = queryValue(route.query.recordId);
const loading = ref(false);
const errorMessage = ref('');
const preview = ref<FormLetterPreview | null>(null);

const supplementalLabels: Record<string, string> = {
  letterCity: 'Kota Surat',
  letterDate: 'Tanggal Surat',
  letterSurat: 'Nama Surat Kuasa',
  letterNoFs: 'Nomor Surat Kuasa',
  letterTgl: 'Tanggal Surat Kuasa',
  gapok: 'Gaji Pokok',
  tSpesial: 'Tunjangan Spesialis',
  tKhusus: 'Tunjangan Khusus',
  bantuanPenugasan: 'Bantuan Penugasan',
  bantuanTempat: 'Bantuan Tempat Tinggal',
  showOnAddress: 'Tampilkan Alamat',
};

const letterInformation = computed<PreviewDisplayField[]>(() => [
  {
    key: 'type',
    label: 'Tipe Surat',
    value: preview.value?.type || type || '-',
  },
  {
    key: 'subType',
    label: 'Sub Tipe',
    value: preview.value?.subType || subType || '-',
  },
  {
    key: 'recordId',
    label: 'Nomor Record',
    value: preview.value?.recordId || recordId || '-',
  },
]);

const previewFields = computed<PreviewDisplayField[]>(() =>
  Object.entries(preview.value?.fields ?? {}).map(([key, value]) => ({
    key,
    label: formatLabel(key),
    value: formatValue(key, value),
  }))
);

const additionalInformation = computed<PreviewDisplayField[]>(() =>
  Object.entries(route.query)
    .filter(
      ([key, value]) =>
        !['type', 'subType', 'recordId', 'filterBy'].includes(key) &&
        value !== null
    )
    .map(([key, value]) => ({
      key,
      label: supplementalLabels[key] || formatLabel(key),
      value: formatValue(key, queryValue(value)),
    }))
);

function formatLabel(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/^./, (character) => character.toUpperCase());
}

function formatValue(key: string, value: unknown): string {
  if (value === null || value === undefined || value === '') {
    return '-';
  }

  if (typeof value === 'boolean') {
    return value ? 'Ya' : 'Tidak';
  }

  if (
    (key.toLowerCase().includes('date') || key === 'endPeriod') &&
    (typeof value === 'string' || typeof value === 'number')
  ) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }).format(date);
    }
  }

  return String(value);
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    return error.message;
  }
  return 'Gagal memuat data preview surat.';
}

async function loadPreview(): Promise<void> {
  if (!type || !subType || !recordId) {
    errorMessage.value = 'Tipe, sub tipe, dan record ID wajib tersedia.';
    return;
  }

  let strategyType = '';
  if (subType === 'PKWTT untuk MT') {
    strategyType = 'PKWTT_MT';
  } else if (subType === 'Perjanjian Program Pendidikan') {
    strategyType = 'PROGRAM_PENDIDIKAN';
  } else if (subType.startsWith('PKWTT')) {
    strategyType = 'PKWTT';
  } else if (subType.startsWith('PKWT')) {
    strategyType = 'PKWT';
  }
  if (!strategyType) {
    errorMessage.value = `Preview strategy untuk ${subType} belum tersedia.`;
    return;
  }

  loading.value = true;
  errorMessage.value = '';
  try {
    const params: Record<string, string> = {
      type: strategyType,
      subType,
      assignmentId: recordId,
    };
    const letterCity = queryValue(route.query.letterCity);
    const letterDate = queryValue(route.query.letterDate);
    const letterNoFs = queryValue(route.query.letterNoFs);
    const letterTgl = queryValue(route.query.letterTgl);
    if (letterCity) params.letterCity = letterCity;
    if (letterDate) params.letterDate = letterDate;
    if (letterNoFs) params.letterNoKuasa = letterNoFs;
    if (letterTgl) params.letterTglKuasa = letterTgl;

    const response = await api.get<DataResponse<FormLetterPreview>>(
      '/api/hcadmin/letters/preview',
      { params }
    );
    preview.value = response.data;
  } catch (error) {
    console.error('Failed to load form letter preview', error);
    errorMessage.value = getErrorMessage(error);
  } finally {
    loading.value = false;
  }
}

function printPreview(): void {
  window.print();
}

onMounted(loadPreview);
</script>

<style scoped>
@media print {
  :global(body *) {
    visibility: hidden !important;
  }

  .letter-preview,
  .letter-preview :deep(*) {
    visibility: visible !important;
  }

  .letter-preview {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    padding: 0;
  }

  .letter-preview > header {
    display: none;
  }

  .buttons {
    display: none;
  }

  .box {
    break-inside: avoid;
    box-shadow: none;
  }
}
</style>
