<template>
  <div class="rangkap-document">
    <article class="letter-page">
      <main class="letter-body">
        <!-- HEADER JUDUL -->
        <header class="sk-header">
          <h1><u>SURAT KEPUTUSAN</u></h1>
          <p class="sk-company">{{ companyNameUpper }}</p>
          <p class="sk-number">No. : {{ display(f.currentLetterNo) }}</p>
          <p class="sk-subject">Tentang : Rangkap Jabatan Karyawan</p>
        </header>

        <!-- MENIMBANG -->
        <section class="sk-section">
          <p class="section-label">Menimbang :</p>
          <ol class="numbered-list">
            <li>
              Rekomendasi dan persetujuan dari atasan terkait untuk penugasan
              karyawan.
            </li>
            <li>
              Kebutuhan pemenuhan karyawan untuk pengembangan organisasi yang
              telah sesuai dengan Man Power Planning
              {{
                display(
                  f.thnrangkap,
                  display(f.yearNow, String(new Date().getFullYear()))
                )
              }}.
            </li>
          </ol>
        </section>

        <!-- MENGINGAT (4 POIN) -->
        <section class="sk-section">
          <p class="section-label">Mengingat :</p>
          <ol class="numbered-list">
            <li v-for="(item, idx) in reminders" :key="idx">
              {{ item }}
            </li>
          </ol>
        </section>

        <!-- MEMUTUSKAN -->
        <h2 class="decree-title">MEMUTUSKAN</h2>

        <!-- MENETAPKAN -->
        <section class="sk-section">
          <p class="section-label">Menetapkan :</p>

          <div class="decree-item">
            <span class="decree-num">1.</span>
            <div class="decree-content">
              <p>Penugasan kepada Pegawai di bawah ini :</p>

              <dl class="employee-meta">
                <dt>a. NIP</dt>
                <dd>
                  <strong>{{ display(f.employeeNo) }}</strong>
                </dd>
                <dt>b. Nama Pegawai</dt>
                <dd>
                  <strong>{{ display(f.namaKaryawan) }}</strong>
                </dd>
              </dl>
            </div>
          </div>

          <div class="decree-item">
            <span class="decree-num">2.</span>
            <div class="decree-content">
              <p>
                Terhitung mulai tanggal
                <strong>{{ display(f.startDateStr) }}</strong> merangkap tugas
                sebagai
                <strong class="capitalize">{{ display(f.newPosition) }}</strong>
                cabang
                <strong class="capitalize">{{ display(f.newWorkUnit) }}</strong
                >, dengan penugasan ini maka karyawan tersebut diatas
                bertanggung jawab terhadap fungsi tugas tersebut.
              </p>
            </div>
          </div>

          <div class="decree-item">
            <span class="decree-num">3.</span>
            <div class="decree-content">
              <p>
                Apabila di kemudian hari ternyata terdapat kesalahan di dalam
                Surat Keputusan ini, maka akan dilakukan perubahan sebagaimana
                mestinya.
              </p>
            </div>
          </div>
        </section>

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

      <!-- FOOTER SK -->
      <footer class="sk-footer">
        <div class="footer-box-wrapper">
          <table class="footer-box-table">
            <tbody>
              <tr>
                <td class="footer-info-cell">
                  SK No. {{ display(f.currentLetterNo) }}<br />
                  Perihal : Rangkap Karyawan; Page 1 of 1
                </td>
                <td class="footer-initial-cell">&nbsp;</td>
              </tr>
            </tbody>
          </table>
          <div class="footer-meta-row">
            <strong>RAHASIA</strong>
            <span>Printed by HC EAZY</span>
          </div>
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
const { companyNameUpper } = useLetterCompanyInfo(f);

const reminders = computed<string[]>(() =>
  [
    f.value.SKReminder,
    f.value.SKReminder2,
    f.value.SKReminder3,
    f.value.SKReminder4,
  ].map((val) =>
    val === null || val === undefined || val === 'null' ? '' : String(val)
  )
);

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

.rangkap-document {
  color: #111;
  font-family: Calibri, Candara, Segoe, 'Segoe UI', Optima, Arial, sans-serif;
  font-size: 9pt;
  line-height: 1.3;
}

.letter-page {
  position: relative;
  box-sizing: border-box;
  width: 210mm;
  min-height: 297mm;
  margin: 0 auto 20px;
  padding: 12mm 15mm 24mm;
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
  padding-top: 24mm;
}

.sk-header {
  text-align: center;
  margin-bottom: 5mm;
}

.sk-header h1 {
  margin: 0 0 1mm;
  font-size: 14pt;
  font-weight: 700;
  color: #111;
}

.sk-header .sk-company {
  margin: 0 0 1mm;
  font-size: 14pt;
  font-weight: 700;
  color: #111;
}

.sk-header .sk-number,
.sk-header .sk-subject {
  margin: 0;
  font-size: 9.5pt;
  font-weight: 700;
}

.sk-section {
  margin-top: 3mm;
}

.section-label {
  margin: 0 0 1.2mm;
}

.numbered-list {
  margin: 0 0 2.5mm 4mm;
  padding-left: 5mm;
}

.numbered-list li {
  margin-bottom: 1.2mm;
  padding-left: 2mm;
  text-align: justify;
}

.decree-title {
  margin: 4mm 0 2.5mm;
  font-size: 11pt;
  font-weight: 700;
  text-align: center;
  color: #111;
}

.decree-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 2.5mm;
}

.decree-num {
  flex: 0 0 7mm;
  padding-left: 2mm;
}

.decree-content {
  flex: 1;
}

.decree-content p {
  margin: 0 0 1.5mm;
  text-align: justify;
}

.capitalize {
  text-transform: capitalize;
}

.employee-meta {
  display: grid;
  grid-template-columns: 34mm 1fr;
  margin: 1mm 0 2mm;
}

.employee-meta dt,
.employee-meta dd {
  margin: 0.5mm 0;
}

.employee-meta dd::before {
  content: ': ';
}

.decree-date-meta {
  display: grid;
  grid-template-columns: 28mm 1fr;
  margin: 4mm 0 2.5mm;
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
  grid-template-columns: 50% 50%;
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
  right: 15mm;
  bottom: 8mm;
  left: 15mm;
  display: flex;
  justify-content: flex-end;
}

.footer-box-wrapper {
  width: 85mm;
}

.footer-box-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 8pt;
}

.footer-box-table td {
  border: 1px solid #000;
  padding: 1.2mm 2mm;
}

.footer-info-cell {
  width: 78%;
  line-height: 1.25;
}

.footer-initial-cell {
  width: 22%;
}

.footer-meta-row {
  display: flex;
  justify-content: space-between;
  margin-top: 1mm;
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

  .rangkap-document {
    background: #fff !important;
  }

  .letter-page {
    position: relative;
    width: 210mm;
    height: 290mm;
    min-height: 290mm;
    margin: 0 !important;
    padding: 12mm 15mm 24mm;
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
