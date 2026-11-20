<template>
  <div class="surat-resign-document">
    <article class="letter-page">
      <main class="letter-body">
        <!-- HEADER JUDUL -->
        <header class="sk-header">
          <h1>SURAT KETERANGAN</h1>
          <p class="sk-number">No. : {{ display(f.currentLetterNo) }}</p>
        </header>

        <p class="lead-text">
          Yang bertanda tangan di bawah ini menerangkan bahwa
        </p>

        <!-- DATA KARYAWAN -->
        <dl class="employee-meta">
          <dt>NIP</dt>
          <dd>{{ display(f.empNo || f.employeeNo) }}</dd>
          <dt>Nama Pegawai</dt>
          <dd>{{ display(f.empName || f.namaKaryawan) }}</dd>
          <dt>Posisi</dt>
          <dd>{{ display(f.position) }}</dd>
          <dt>Unit Kerja</dt>
          <dd>{{ display(f.workUnit) }}</dd>
        </dl>

        <!-- KETERANGAN MASA KERJA -->
        <p class="body-paragraph">
          Telah bekerja pada perusahaan kami sejak tanggal
          {{ display(f.startDateStr) }} sampai dengan tanggal
          {{ display(f.endDateStr) }}
        </p>

        <p class="body-paragraph closing-paragraph">
          Demikian surat keterangan ini untuk dapat digunakan seperlunya.
        </p>

        <!-- TEMPAT, TANGGAL & PENANDATANGAN TUNGGAL -->
        <div class="signature-block">
          <p class="issue-line">
            Dikeluarkan di {{ display(f.letterCity, '..........') }}
          </p>
          <p class="issue-line">
            Pada tanggal {{ display(f.letterDate, '...............') }}
          </p>

          <div class="signature-signee">
            <strong class="signature-name">{{
              display(f.picName1, '....................')
            }}</strong>
            <strong class="signature-title">{{ display(f.jabatan1) }}</strong>
          </div>
        </div>
      </main>

      <!-- FOOTER -->
      <footer class="sk-footer">
        <span>Printed by HC EAZY</span>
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

.surat-resign-document {
  color: #111;
  font-family: Calibri, Candara, Segoe, 'Segoe UI', Optima, Arial, sans-serif;
  font-size: 12.5pt;
  line-height: 1.45;
}

.letter-page {
  position: relative;
  box-sizing: border-box;
  width: 210mm;
  min-height: 297mm;
  margin: 0 auto 20px;
  padding: 16mm 22mm 24mm;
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
  padding-top: 42mm;
}

.sk-header {
  text-align: center;
  margin-bottom: 10mm;
}

.sk-header h1 {
  margin: 0 0 1mm;
  font-size: 17pt;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #111;
}

.sk-header .sk-number {
  margin: 0;
  font-size: 12.5pt;
  font-weight: 700;
}

.lead-text {
  margin: 0 0 6mm;
}

.employee-meta {
  display: grid;
  grid-template-columns: 36mm 1fr;
  row-gap: 2mm;
  margin: 0 0 7mm 6mm;
}

.employee-meta dt,
.employee-meta dd {
  margin: 0;
}

.employee-meta dd::before {
  content: ': ';
}

.body-paragraph {
  margin: 0 0 6mm;
  text-align: justify;
}

.closing-paragraph {
  margin-bottom: 10mm;
}

.signature-block {
  margin-top: 4mm;
}

.issue-line {
  margin: 0 0 1mm;
}

.signature-signee {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 22mm;
}

.signature-name {
  text-decoration: underline;
}

.signature-title {
  margin-top: 0.5mm;
}

.sk-footer {
  position: absolute;
  right: 22mm;
  bottom: 14mm;
  left: 22mm;
  display: flex;
  justify-content: flex-end;
  font-size: 9pt;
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

  .surat-resign-document {
    background: #fff !important;
  }

  .letter-page {
    position: relative;
    width: 210mm;
    height: 290mm;
    min-height: 290mm;
    margin: 0 !important;
    padding: 16mm 22mm 24mm;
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
