<template>
  <div class="sp3-document">
    <article class="letter-page">
      <main class="letter-body page-one">
        <!-- HEADER JUDUL -->
        <h1>Surat Peringatan III</h1>
        <h2>No. : {{ display(f.currentLetterNo) }}</h2>

        <!-- IDENTITAS KARYAWAN -->
        <p class="lead-label">Diberikan kepada :</p>

        <dl class="identity-details">
          <dt>Nama</dt>
          <dd>
            <strong>{{ display(f.namaKaryawan) }}</strong>
          </dd>
          <dt>NIK</dt>
          <dd>
            <strong>{{ display(f.employeeNo) }}</strong>
          </dd>
          <dt>Jabatan</dt>
          <dd>
            <strong>{{ display(f.jabatan) }}</strong>
          </dd>
          <dt>Cabang</dt>
          <dd>
            <strong>{{ display(f.branch) }}</strong>
          </dd>
        </dl>

        <!-- URAIAN PELANGGARAN -->
        <p class="section-spacer">
          Surat Peringatan Ketiga ini diberikan kepada Saudara sehubungan
          pelanggaran yang telah Saudara lakukan sebagai berikut :
        </p>

        <div v-if="violationItems.length > 0" class="violation-list">
          <p v-for="(item, idx) in violationItems" :key="idx">
            {{ item }}
          </p>
        </div>

        <!-- DASAR PERATURAN PERUSAHAAN -->
        <p class="section-spacer">
          Adapun Dasar dari pemberian surat peringatan tersebut adalah :
        </p>

        <ol
          v-if="f.compDisplay && regulationDescriptions.length > 0"
          class="regulation-list"
        >
          <li v-for="(desc, idx) in regulationDescriptions" :key="idx">
            {{ desc }}
          </li>
        </ol>

        <p class="section-spacer">
          Kami mengharapkan pengertian dan perbaikan kinerja dan/atau perilaku
          Saudara agar mematuhi Peraturan Perusahaan dan tidak terjadi
          pelanggaran di kemudian hari, mengingat apabila Saudara melakukan
          kembali pelanggaran tersebut atau melakukan pelanggaran lain, maka
          kami akan mengambil tindakan dan pembinaan selanjutnya berupa
          pengakhiran hubungan kerja sesuai dengan ketentuan Peraturan
          Perusahaan dan Ketentuan Perundang-undangan yang berlaku.
        </p>

        <p class="section-spacer">
          Surat Peringatan ini berlaku selama
          <strong
            >{{ display(f.longDueDate) }} ({{ display(f.period) }})
            bulan</strong
          >
          terhitung mulai tanggal
          <strong>{{ display(f.startDate) }}</strong> sampai dengan tanggal
          <strong>{{ display(f.endDate) }}</strong
          >.
        </p>

        <p class="city-date">
          <strong
            >{{ display(f.letterCity, '..........') }},
            {{ display(f.letterDate, '...............') }}</strong
          >
        </p>

        <!-- DUA KOLOM TANDA TANGAN (KIRI: PIC SP III, KANAN: ATASAN LANGSUNG) -->
        <div class="signature-dual">
          <div class="signature-col">
            <strong class="signature-name">{{
              display(f.picname1, '....................')
            }}</strong>
            <span>{{ display(f.jabatan1) }}</span>
          </div>
          <div class="signature-col">
            <strong class="signature-name">{{
              display(f.picname2, '....................')
            }}</strong>
            <span>{{ display(f.jabatan2) }}</span>
          </div>
        </div>
      </main>

      <!-- FOOTER -->
      <footer class="letter-footer">
        <span class="printed-by">Printed by HC EAZY</span>
      </footer>
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  fields: Record<string, any>;
}>();

const f = computed(() => props.fields || {});

const violationItems = computed<string[]>(() => {
  if (Array.isArray(f.value.pasalListArr) && f.value.pasalListArr.length > 0) {
    return f.value.pasalListArr.filter(
      (item: string) => item && item.trim() !== ''
    );
  }
  return [
    f.value.pasal0,
    f.value.pasal1,
    f.value.pasal2,
    f.value.pasal3,
    f.value.pasal4,
  ].filter(
    (item): item is string => typeof item === 'string' && item.trim() !== ''
  );
});

const regulationDescriptions = computed<string[]>(() => {
  const names: string[] = Array.isArray(f.value.compRegNameList)
    ? f.value.compRegNameList
    : [];
  const contentMap: Record<string, string> = f.value.contentMap || {};
  return names
    .map((key) => contentMap[key])
    .filter(
      (desc): desc is string => typeof desc === 'string' && desc.trim() !== ''
    );
});

function display(val: unknown, fallback = '-'): string {
  if (val === null || val === undefined || val === '' || val === 'null')
    return fallback;
  return String(val);
}
</script>

<style scoped>
@page {
  size: A4 portrait;
  margin: 0;
}

.sp3-document {
  color: #111;
  font-family: 'Times New Roman', Times, serif;
  font-size: 10pt;
  line-height: 1.15;
}

.letter-page {
  position: relative;
  box-sizing: border-box;
  width: 210mm;
  min-height: 297mm;
  margin: 0 auto 20px;
  padding: 12mm 15mm 15mm;
  overflow: visible;
  background: #fff;
  box-shadow: 0 2px 12px rgb(0 0 0 / 18%);
  page-break-after: always;
  break-after: page;
}

.letter-page:last-child {
  page-break-after: auto;
  break-after: auto;
}

.letter-body.page-one {
  padding-top: 46mm;
}

.letter-body p {
  margin: 0 0 3mm;
  text-align: justify;
}

.letter-body h1,
.letter-body h2 {
  margin: 0;
  color: #111;
  font-family: inherit;
  font-weight: 700;
  text-align: center;
}

.letter-body h1 {
  margin-bottom: 2mm;
  font-size: 14pt;
}

.letter-body h2 {
  margin-bottom: 8mm;
  font-size: 11pt;
}

.lead-label {
  margin-bottom: 3mm !important;
}

.identity-details {
  display: grid;
  grid-template-columns: 36mm 1fr;
  margin: 0 0 4mm 4mm;
}

.identity-details dt {
  font-weight: 700;
  letter-spacing: 0.5px;
  margin: 0.8mm 0;
}

.identity-details dd {
  margin: 0.8mm 0;
}

.identity-details dd::before {
  content: ': ';
  font-weight: 700;
}

.section-spacer {
  margin-top: 4mm !important;
}

.violation-list {
  margin: 2mm 0 3mm 6mm;
}

.violation-list p {
  margin: 0 0 1.5mm;
  text-align: justify;
  word-wrap: break-word;
}

.regulation-list {
  margin: 2mm 0 3mm 6mm;
  padding-left: 5mm;
  text-align: justify;
}

.regulation-list li {
  padding: 0.8mm 0 0.8mm 1.5mm;
}

.city-date {
  margin-top: 6mm !important;
}

.signature-dual {
  display: grid;
  grid-template-columns: 45% 55%;
  margin-top: 4mm;
}

.signature-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 34mm;
}

.signature-name {
  margin-top: auto;
  text-decoration: underline;
}

.letter-footer {
  position: absolute;
  right: 15mm;
  bottom: 8mm;
  left: 15mm;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
}

.printed-by {
  font-size: 8pt;
}

@media screen and (max-width: 800px) {
  .letter-page {
    margin-left: 0;
    margin-right: 0;
  }
}

@media print {
  :global(html),
  :global(body) {
    margin: 0 !important;
    padding: 0 !important;
    background: #fff !important;
  }

  .sp3-document {
    background: #fff !important;
  }

  .letter-page {
    position: relative;
    width: 210mm;
    height: 290mm;
    min-height: 290mm;
    margin: 0 !important;
    padding: 12mm 15mm 15mm;
    overflow: hidden;
    background: #fff !important;
    box-shadow: none !important;
    page-break-after: always;
    break-after: page;
  }

  .letter-page:last-child {
    page-break-after: auto;
    break-after: auto;
  }
}
</style>
