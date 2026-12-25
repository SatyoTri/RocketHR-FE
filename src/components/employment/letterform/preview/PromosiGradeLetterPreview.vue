<template>
  <div class="promosi-grade-document">
    <article class="letter-page">
      <main class="letter-body">
        <!-- HEADER JUDUL -->
        <header class="sk-header">
          <h1><u>SURAT KEPUTUSAN</u></h1>
          <p class="sk-number">No. : {{ display(f.currentLetterNo) }}</p>
          <p class="sk-subject">Tentang : Promosi Grade</p>
        </header>

        <p class="company-lead">
          <strong>Manajemen {{ companyName }},</strong>
        </p>

        <!-- KONSIDERAN (MENIMBANG & MENGINGAT) -->
        <table class="clause-layout-table">
          <tbody>
            <tr>
              <td class="clause-label">Menimbang</td>
              <td class="clause-colon">:</td>
              <td class="clause-body">
                <ol class="clause-list">
                  <li>
                    Perlunya tata laksana Kepangkatan ( Job Grade ) yang
                    menciptakan suasana yang kompetitif dan kondusif bagi
                    pengembangan Perusahaan dan Organisasi di masa mendatang.
                  </li>
                  <li>
                    Adanya kesetaraan internal untuk seluruh jabatan yang ada di
                    dalam {{ companyName }} yang dihubungkan dengan
                    sistem penggolongan.
                  </li>
                </ol>
              </td>
            </tr>
            <tr>
              <td class="clause-label">Mengingat</td>
              <td class="clause-colon">:</td>
              <td class="clause-body">
                <ol class="clause-list">
                  <li v-for="(item, idx) in reminders" :key="idx">
                    {{ item }}
                  </li>
                </ol>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- MEMUTUSKAN -->
        <h2 class="decree-title">MEMUTUSKAN</h2>

        <!-- MENETAPKAN -->
        <table class="clause-layout-table">
          <tbody>
            <tr>
              <td class="clause-label">Menetapkan</td>
              <td class="clause-colon">:</td>
              <td class="clause-body">
                <ol class="clause-list">
                  <li>
                    <p class="decree-lead">
                      Terhitung mulai tanggal
                      <strong>{{ display(f.startDateStr) }}</strong> menetapkan
                      job Grade sebagai berikut:
                    </p>

                    <dl class="employee-meta">
                      <dt>NIP</dt>
                      <dd>
                        <strong>{{ display(f.employeeNo) }}</strong>
                      </dd>
                      <dt>Nama Pegawai</dt>
                      <dd>
                        <strong>{{ display(f.namaKaryawan) }}</strong>
                      </dd>
                    </dl>

                    <!-- TABEL PERBANDINGAN LAMA VS BARU (4 BARIS) -->
                    <table class="comparison-table">
                      <thead>
                        <tr>
                          <th class="col-label-empty">&nbsp;</th>
                          <th class="col-value">Lama</th>
                          <th class="col-value">Baru</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="row in comparisonRows" :key="row.label">
                          <td>{{ row.label }}</td>
                          <td
                            :class="{
                              highlight: isDifferent(row.oldVal, row.newVal),
                            }"
                          >
                            {{ display(row.oldVal, '') }}
                          </td>
                          <td
                            :class="{
                              highlight: isDifferent(row.oldVal, row.newVal),
                            }"
                          >
                            {{ display(row.newVal, '') }}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </li>
                  <li class="mt-clause">
                    Apabila dikemudian hari terdapat kekeliruan dalam keputusan
                    ini, akan diadakan perbaikan sebagaimana mestinya.
                  </li>
                  <li>
                    Dokumen asli dari Surat Keputusan ini disampaikan kepada
                    Karyawan yang bersangkutan untuk bisa ditindaklanjuti dan
                    dilaksanakan sebagaimana peraturan yang berlaku.
                  </li>
                </ol>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- TEMPAT & TANGGAL DITETAPKAN -->
        <dl class="decree-date-meta">
          <dt>Ditetapkan di</dt>
          <dd>{{ display(f.letterCity, '..........') }}</dd>
          <dt>Pada tanggal</dt>
          <dd>{{ display(f.letterDate, '...............') }}</dd>
        </dl>

        <!-- DUA KOLOM TANDA TANGAN -->
        <div class="signature-dual">
          <div class="signature-col">
            <strong class="signature-name">{{
              display(f.picName1, '....................')
            }}</strong>
            <span>{{ display(f.jabatan1) }}</span>
          </div>
          <div class="signature-col">
            <strong class="signature-name">{{
              display(f.picName2, '....................')
            }}</strong>
            <span>{{ display(f.jabatan2) }}</span>
          </div>
        </div>
      </main>

      <!-- FOOTER SK (RAHASIA KIRI, KOTAK SK KANAN) -->
      <footer class="sk-footer">
        <div class="footer-secret">RAHASIA</div>
        <div class="footer-box">
          SK No. {{ display(f.currentLetterNo) }}<br />
          Perihal : Promosi Grade; Hal. 1 dari 1
        </div>
      </footer>
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  fields: Record<string, any>;
}>();

import { useLetterCompanyInfo } from '@/composables/useLetterCompanyInfo';

const f = computed(() => props.fields || {});
const { companyName } = useLetterCompanyInfo(f);

const reminders = computed<string[]>(() =>
  [f.value.SKReminder, f.value.SKReminder2].map((val) =>
    val === null || val === undefined || val === 'null' ? '' : String(val)
  )
);

const comparisonRows = computed(() => [
  {
    label: 'Posisi',
    oldVal: f.value.previousPosition,
    newVal: f.value.newPosition,
  },
  {
    label: 'Unit Kerja',
    oldVal: f.value.previousWorkUnit,
    newVal: f.value.newWorkUnit,
  },
  {
    label: 'Divisi / Region',
    oldVal: f.value.previousDivisionRegion,
    newVal: f.value.newDivisionRegion,
  },
  {
    label: 'Job Grade',
    oldVal: f.value.previousJobGrade,
    newVal: f.value.newJobGrade,
  },
]);

function isDifferent(oldVal: unknown, newVal: unknown): boolean {
  const a =
    oldVal === null || oldVal === undefined || oldVal === 'null'
      ? ''
      : String(oldVal).trim();
  const b =
    newVal === null || newVal === undefined || newVal === 'null'
      ? ''
      : String(newVal).trim();
  return a !== b;
}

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

.promosi-grade-document {
  color: #111;
  font-family: Calibri, Candara, Segoe, 'Segoe UI', Optima, Arial, sans-serif;
  font-size: 10.5pt;
  line-height: 1.3;
}

.letter-page {
  position: relative;
  box-sizing: border-box;
  width: 210mm;
  min-height: 297mm;
  margin: 0 auto 20px;
  padding: 14mm 16mm 26mm;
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

.letter-body {
  padding-top: 26mm;
}

.sk-header {
  text-align: center;
  margin-bottom: 5mm;
}

.sk-header h1 {
  margin: 0 0 1mm;
  font-size: 15pt;
  font-weight: 700;
  color: #111;
}

.sk-header .sk-number,
.sk-header .sk-subject {
  margin: 0;
  font-size: 11pt;
  font-weight: 700;
}

.company-lead {
  margin: 4mm 0 3mm;
}

.clause-layout-table {
  width: 100%;
  border-collapse: collapse;
}

.clause-layout-table td {
  vertical-align: top;
  padding-bottom: 2mm;
}

.clause-label {
  width: 24mm;
  white-space: nowrap;
}

.clause-colon {
  width: 5mm;
  text-align: center;
}

.clause-body {
  text-align: justify;
}

.clause-list {
  margin: 0;
  padding-left: 5mm;
}

.clause-list li {
  margin-bottom: 1.5mm;
  padding-left: 1.5mm;
}

.mt-clause {
  margin-top: 3.5mm;
}

.decree-title {
  margin: 4mm 0 3mm;
  font-size: 11.5pt;
  font-weight: 700;
  text-align: center;
  color: #111;
}

.decree-lead {
  margin: 0 0 1.5mm;
}

.employee-meta {
  display: grid;
  grid-template-columns: 32mm 1fr;
  margin: 1mm 0 3mm;
}

.employee-meta dt,
.employee-meta dd {
  margin: 0.5mm 0;
}

.employee-meta dd::before {
  content: ': ';
}

.comparison-table {
  width: 100%;
  margin: 2mm 0 1mm;
  border-collapse: collapse;
  font-size: 10pt;
}

.comparison-table th.col-label-empty {
  width: 33%;
  border: none !important;
  background: transparent !important;
}

.comparison-table th.col-value {
  width: 33.5%;
  border: 1px solid #000;
  background-color: #000 !important;
  color: #fff !important;
  font-weight: 700;
  text-align: center;
  padding: 1.4mm 2mm;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.comparison-table td {
  border: 1px solid #000;
  padding: 1.4mm 2.5mm;
  text-align: left;
}

.highlight {
  font-weight: 700;
  font-style: italic;
}

.decree-date-meta {
  display: grid;
  grid-template-columns: 28mm 1fr;
  margin: 5mm 0 2mm;
}

.decree-date-meta dt,
.decree-date-meta dd {
  margin: 0.5mm 0;
}

.decree-date-meta dd::before {
  content: ': ';
}

.signature-dual {
  display: grid;
  grid-template-columns: 45% 55%;
  margin-top: 5mm;
}

.signature-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 24mm;
}

.signature-name {
  margin-top: auto;
  text-decoration: underline;
}

.sk-footer {
  position: absolute;
  right: 16mm;
  bottom: 10mm;
  left: 16mm;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.footer-secret {
  font-size: 13pt;
  font-weight: 700;
  letter-spacing: 2px;
}

.footer-box {
  border: 1px solid #000;
  padding: 1.5mm 10mm 1.5mm 2.5mm;
  font-size: 8.5pt;
  line-height: 1.3;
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

  .promosi-grade-document {
    background: #fff !important;
  }

  .letter-page {
    position: relative;
    width: 210mm;
    height: 290mm;
    min-height: 290mm;
    margin: 0 !important;
    padding: 14mm 16mm 26mm;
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
