<template>
  <section class="section letter-preview">
    <header
      class="is-flex is-align-items-center is-justify-content-space-between mb-5"
    >
      <div class="buttons">
        <Button
          color="secondary"
          class="small"
          :disabled="!preview"
          @click="printPreview"
        >
          Cetak
        </Button>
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
      <Sp1LetterPreview
        v-else-if="
          subType === 'SP I' ||
          preview.subType === 'SP1' ||
          preview.type === 'SP1'
        "
        :fields="preview.fields"
      />
      <Sp2LetterPreview
        v-else-if="
          subType === 'SP II' ||
          preview.subType === 'SP2' ||
          preview.type === 'SP2'
        "
        :fields="preview.fields"
      />
      <Sp3LetterPreview
        v-else-if="
          subType === 'SP III' ||
          subType === 'SP Iii' ||
          preview.subType === 'SP3' ||
          preview.type === 'SP3'
        "
        :fields="preview.fields"
      />
      <SttLetterPreview
        v-else-if="
          subType === 'Surat Teguran Tertulis' ||
          subType === 'STT' ||
          preview.subType === 'STT' ||
          preview.type === 'STT'
        "
        :fields="preview.fields"
      />
      <!-- Di dalam <template> -->
      <DemosiLetterPreview
        v-else-if="
          subType === 'Demosi' ||
          subType === 'Demotion' ||
          subType === 'Demosi Karyawan' ||
          preview.subType === 'DEMOSI' ||
          preview.type === 'DEMOSI' ||
          preview.type === 'DEMOTION'
        "
        :fields="preview.fields"
      />
      <PromosiLetterPreview
        v-else-if="
          subType === 'Promosi' ||
          subType === 'Promotion' ||
          subType === 'Promosi Karyawan' ||
          preview.subType === 'PROMOSI' ||
          preview.type === 'PROMOSI' ||
          preview.type === 'PROMOTION'
        "
        :fields="preview.fields"
      />
      <!-- Di dalam <template> -->
      <MutasiTanpaPerubahanSalaryLetterPreview
        v-else-if="
          subType === 'Mutasi Tanpa Perubahan Salary' ||
          subType === 'Mutasi' ||
          subType === 'Mutation' ||
          subType === 'Mutasi Karyawan' ||
          preview.subType === 'MUTASI_TANPA_PERUBAHAN_SALARY' ||
          preview.type === 'MUTASI_TANPA_PERUBAHAN_SALARY'
        "
        :fields="preview.fields"
      />

      <!-- Di dalam <template> -->
      <RangkapPegawaiLetterPreview
        v-else-if="
          subType === 'Rangkap Pegawai' ||
          subType === 'Rangkap Jabatan' ||
          subType === 'Rangkap' ||
          subType === 'Additional Position' ||
          preview.subType === 'RANGKAP_PEGAWAI' ||
          preview.type === 'RANGKAP_PEGAWAI'
        "
        :fields="preview.fields"
      />

      <!-- Di dalam <template> -->
      <PromosiGradeLetterPreview
        v-else-if="
          subType === 'Promosi Grade' ||
          subType === 'Promosi Golongan' ||
          subType === 'Adjust Employee Grade' ||
          preview.subType === 'PROMOSI_GRADE' ||
          preview.type === 'PROMOSI_GRADE'
        "
        :fields="preview.fields"
      /><!-- Di dalam <template> -->
      <PromosiGradeLetterPreview
        v-else-if="
          subType === 'Promosi Grade' ||
          subType === 'Promosi Golongan' ||
          subType === 'Adjust Employee Grade' ||
          preview.subType === 'PROMOSI_GRADE' ||
          preview.type === 'PROMOSI_GRADE'
        "
        :fields="preview.fields"
      />

      <!-- Di dalam <template> -->
      <PengangkatanKaryawanLetterPreview
        v-else-if="
          subType === 'Pengangkatan Karyawan' ||
          subType === 'Pengangkatan' ||
          subType === 'Permanent Employee' ||
          preview.subType === 'PENGANGKATAN_KARYAWAN' ||
          preview.type === 'PENGANGKATAN_KARYAWAN'
        "
        :fields="preview.fields"
      />

      <!-- Di dalam <template> -->
      <SuratResignLetterPreview
        v-else-if="
          subType === 'Surat Resign PHK' ||
          subType === 'Surat Resign Normal' ||
          subType === 'Surat Keterangan Kerja' ||
          preview.subType === 'SURAT_RESIGN_PHK' ||
          preview.subType === 'SURAT_RESIGN_NORMAL' ||
          preview.type === 'SURAT_RESIGN_PHK' ||
          preview.type === 'SURAT_RESIGN_NORMAL'
        "
        :fields="preview.fields"
      />

      <!-- Di dalam <template> -->
      <AddendumPkwtLetterPreview
        v-else-if="
          subType === 'Addendum PKWT Dengan Perubahan Salary' ||
          subType === 'Addendum PKWT Tanpa Perubahan Salary' ||
          subType === 'Rotasi Dengan Perubahan Salary' ||
          subType === 'Rotasi Tanpa Perubahan Salary' ||
          preview.subType === 'ADDENDUM_PKWT_DENGAN_PERUBAHAN_SALARY' ||
          preview.subType === 'ADDENDUM_PKWT_TANPA_PERUBAHAN_SALARY' ||
          preview.subType === 'ROTASI_DENGAN_PERUBAHAN_SALARY' ||
          preview.subType === 'ROTASI_TANPA_PERUBAHAN_SALARY' ||
          preview.type === 'ADDENDUM_PKWT_DENGAN_PERUBAHAN_SALARY' ||
          preview.type === 'ADDENDUM_PKWT_TANPA_PERUBAHAN_SALARY' ||
          preview.type === 'ROTASI_DENGAN_PERUBAHAN_SALARY' ||
          preview.type === 'ROTASI_TANPA_PERUBAHAN_SALARY'
        "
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
import Sp1LetterPreview from '@/components/employment/letterform/preview/Sp1LetterPreview.vue';
import Sp2LetterPreview from '@/components/employment/letterform/preview/Sp2LetterPreview.vue';
import Sp3LetterPreview from '@/components/employment/letterform/preview/Sp3LetterPreview.vue';
import SttLetterPreview from '@/components/employment/letterform/preview/SttLetterPreview.vue';
import DemosiLetterPreview from '@/components/employment/letterform/preview/DemosiLetterPreview.vue';
import PromosiLetterPreview from '@/components/employment/letterform/preview/PromosiLetterPreview.vue';
import MutasiTanpaPerubahanSalaryLetterPreview from '@/components/employment/letterform/preview/MutasiTanpaPerubahanSalaryLetterPreview.vue';
import RangkapPegawaiLetterPreview from '@/components/employment/letterform/preview/RangkapPegawaiLetterPreview.vue';
import PromosiGradeLetterPreview from '@/components/employment/letterform/preview/PromosiGradeLetterPreview.vue';
import PengangkatanKaryawanLetterPreview from '@/components/employment/letterform/preview/PengangkatanKaryawanLetterPreview.vue';
import SuratResignLetterPreview from '@/components/employment/letterform/preview/SuratResignLetterPreview.vue';
import AddendumPkwtLetterPreview from '@/components/employment/letterform/preview/AddendumPkwtLetterPreview.vue';
import Button from '@/components/~global/Button.vue';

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
  letterPic: 'PIC Surat',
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
  } else if (subType === 'SP I') {
    strategyType = 'SP1';
  } else if (
    subType === 'Promosi' ||
    subType === 'Promotion' ||
    subType === 'Promosi Karyawan'
  ) {
    strategyType = 'PROMOSI';
  } else if (subType === 'Surat Teguran Tertulis' || subType === 'STT') {
    strategyType = 'STT';
  } else if (subType === 'SP II') {
    strategyType = 'SP2';
  } else if (subType === 'SP III' || subType === 'SP Iii') {
    strategyType = 'SP3';
  } else if (
    subType === 'Demosi' ||
    subType === 'Demotion' ||
    subType === 'Demosi Karyawan'
  ) {
    strategyType = 'DEMOSI';
  } else if (subType.startsWith('PKWTT')) {
    strategyType = 'PKWTT';
  } else if (subType.startsWith('PKWT')) {
    strategyType = 'PKWT';
  } else if (
    subType === 'Mutasi Tanpa Perubahan Salary' ||
    subType === 'Mutasi' ||
    subType === 'Mutation' ||
    subType === 'Mutasi Karyawan'
  ) {
    strategyType = 'MUTASI_TANPA_PERUBAHAN_SALARY';
  } else if (
    subType === 'Rangkap Pegawai' ||
    subType === 'Rangkap Jabatan' ||
    subType === 'Rangkap' ||
    subType === 'Additional Position'
  ) {
    strategyType = 'RANGKAP_PEGAWAI';
  } else if (
    subType === 'Promosi Grade' ||
    subType === 'Promosi Golongan' ||
    subType === 'Adjust Employee Grade'
  ) {
    strategyType = 'PROMOSI_GRADE';
  } else if (
    subType === 'Pengangkatan Karyawan' ||
    subType === 'Pengangkatan' ||
    subType === 'Permanent Employee'
  ) {
    strategyType = 'PENGANGKATAN_KARYAWAN';
  } else if (subType === 'Surat Resign PHK') {
    strategyType = 'SURAT_RESIGN_PHK';
  } else if (
    subType === 'Surat Resign Normal' ||
    subType === 'Surat Keterangan Kerja'
  ) {
    strategyType = 'SURAT_RESIGN_NORMAL';
  } else if (subType === 'Addendum PKWT Dengan Perubahan Salary') {
    strategyType = 'ADDENDUM_PKWT_DENGAN_PERUBAHAN_SALARY';
  } else if (subType === 'Addendum PKWT Tanpa Perubahan Salary') {
    strategyType = 'ADDENDUM_PKWT_TANPA_PERUBAHAN_SALARY';
  } else if (subType === 'Rotasi Dengan Perubahan Salary') {
    strategyType = 'ROTASI_DENGAN_PERUBAHAN_SALARY';
  } else if (subType === 'Rotasi Tanpa Perubahan Salary') {
    strategyType = 'ROTASI_TANPA_PERUBAHAN_SALARY';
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

    if (strategyType === 'SP1' || strategyType === 'SP2') {
      params.disciplineId = recordId;
    }

    const letterCity = queryValue(route.query.letterCity);
    const letterDate = queryValue(route.query.letterDate);
    const letterNoFs = queryValue(route.query.letterNoFs);
    const letterTgl = queryValue(route.query.letterTgl);
    const letterPic = queryValue(route.query.letterPic);
    const article = queryValue(route.query.article);
    const section = queryValue(route.query.section);
    const part = queryValue(route.query.part);

    if (letterCity) params.letterCity = letterCity;
    if (letterDate) params.letterDate = letterDate;
    if (letterNoFs) params.letterNoKuasa = letterNoFs;
    if (letterTgl) params.letterTglKuasa = letterTgl;
    if (letterPic) params.letterPic = letterPic;
    if (article) params.article = article;
    if (section) params.section = section;
    if (part) params.part = part;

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
