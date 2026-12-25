<template>
  <div class="addendum-pkwt-document">
    <!-- HALAMAN 1: IDENTITAS PARA PIHAK & DASAR PERJANJIAN -->
    <article class="letter-page">
      <main class="letter-body">
        <header class="doc-header">
          <h1>
            ADDENDUM {{ display(f.addendumRoman, 'I') }} PERJANJIAN KERJA WAKTU
            TERTENTU
          </h1>
          <p class="doc-number">No. : {{ display(f.currentLetterNo) }}</p>
        </header>

        <p class="opening-paragraph">
          <strong
            >ADDENDUM {{ display(f.addendumRoman, 'I') }} PERJANJIAN KERJA WAKTU
            TERTENTU</strong
          >
          {{ display(f.currentLetterNo) }} (untuk selanjutnya disebut
          <strong>”ADDENDUM {{ display(f.addendumRoman, 'I') }}”</strong>) ini
          dibuat dan ditandatangani di
          {{ display(f.letterCity, '..........') }} pada tanggal
          {{ display(f.letterDate, '...............') }} oleh dan antara :
        </p>

        <!-- PARA PIHAK (I. PERUSAHAAN, II. KARYAWAN) -->
        <ol class="roman-party-list">
          <li>
            <p class="justify-text">
              <strong>{{ companyNameUpper }},</strong> suatu Perseroan Terbatas
              yang didirikan berdasarkan hukum Negara Republik Indonesia,
              berkedudukan di {{ companyAddress }} (selanjutnya disebut
              <strong>”Perusahaan”</strong>), dalam hal ini diwakili oleh :
            </p>

            <dl class="party-meta">
              <dt>Nama</dt>
              <dd>{{ display(f.picttd) }}</dd>
              <dt>Jabatan</dt>
              <dd>{{ display(f.jabatanttd) }}</dd>
            </dl>

            <p class="justify-text">
              Berdasarkan surat kuasa dari Direktur Utama Perusahaan Nomor
              {{ display(f.letternofs, '............') }} pertanggal
              {{ display(f.lettertgl, '............') }} oleh karena itu berhak
              bertindak untuk dan atas nama Perusahaan, untuk selanjutnya
              disebut <strong>”PIHAK PERTAMA”</strong>.
            </p>
          </li>

          <li>
            <dl class="party-meta employee-party-meta">
              <dt>Nama Karyawan</dt>
              <dd>{{ display(f.nama) }}</dd>
              <dt>Jenis Kelamin</dt>
              <dd>{{ display(f.jenisKelamin) }}</dd>
              <dt>Tanggal Lahir</dt>
              <dd>{{ display(f.tglLahir) }}</dd>
              <dt>Alamat</dt>
              <dd>{{ display(f.address, '') }}</dd>
              <dt>No. Induk Kependudukan</dt>
              <dd>{{ display(f.NIK || f.nik) }}</dd>
            </dl>
            <p class="party-role">
              Selanjutnya disebut <strong>PIHAK KEDUA.</strong>
            </p>
          </li>
        </ol>

        <p class="para-pihak-intro">
          PIHAK PERTAMA dan PIHAK KEDUA untuk selanjutnya secara bersama-sama
          disebut sebagai <strong>PARA PIHAK</strong>
        </p>

        <p class="recital-lead">
          PARA PIHAK menerangkan beberapa hal sebagai berikut :
        </p>

        <ol class="recital-list">
          <li>
            PARA PIHAK telah menandatangani Perjanjian Kerja Waktu Tertentu pada
            tanggal <strong>{{ display(f.effectiveDate) }}</strong> (untuk
            selanjutnya disebut ”Perjanjian”)
          </li>
          <li>
            <template v-if="isAddendum">
              PIHAK PERTAMA bermaksud menyesuaikan Jangka Waktu Perjanjian Kerja
              Waktu Tertentu PIHAK KEDUA. dan menambahkan ketentuan berkaitan
              dengan pembayaran Tunjangan Hari Raya.
            </template>
            <template v-else>
              PIHAK PERTAMA bermaksud menyesuaikan Struktur Penempatan PIHAK
              KEDUA. dan menambahkan ketentuan berkaitan dengan pembayaran
              Tunjangan Hari Raya.
            </template>
          </li>
        </ol>

        <p class="agreement-bridge">
          Oleh sebab itu, PARA PIHAK setuju dan sepakat untuk menandatangani
          Addendum {{ display(f.addendumRoman, 'I') }} ini dengan syarat dan
          ketentuan sebagai berikut :
        </p>
      </main>

      <footer class="kkwt-footer">
        <div class="footer-box-wrapper">
          <table class="footer-box-table">
            <tbody>
              <tr>
                <td class="footer-info-cell">
                  KKWTNo. : {{ display(f.currentLetterNo) }}<br />
                  Hal. 1 dari {{ totalPages }}
                </td>
                <td class="footer-initial-cell">&nbsp;</td>
              </tr>
            </tbody>
          </table>
          <div class="footer-meta-row">
            <strong>RAHASIA</strong>
            <span class="footer-branch">{{ display(f.branch, '') }}</span>
            <span>Printed by HC EAZY</span>
          </div>
        </div>
      </footer>
    </article>

    <!-- HALAMAN 2: PASAL PERUBAHAN & TANDA TANGAN PARA PIHAK -->
    <article class="letter-page">
      <main class="letter-body page-2-body">
        <!-- BLOK ADDENDUM (JANGKA WAKTU) -->
        <template v-if="isAddendum">
          <p class="pasal-sub-heading">Pasal 1</p>
          <p class="clause-intro">
            Mengubah ketentuan dalam Pasal 1 Perjanjian, sehingga menjadi
            berbunyi :
          </p>

          <div class="pasal-title">
            <strong>Pasal 1</strong><br />
            <strong>JANGKA WAKTU PERJANJIAN</strong>
          </div>

          <ol class="pasal-numbered">
            <li>
              <strong>PIHAK PERTAMA</strong> setuju untuk mempekerjakan
              <strong>PIHAK KEDUA</strong> dan
              <strong>PIHAK KEDUA</strong> setuju untuk dipekerjakan oleh
              <strong>PIHAK PERTAMA</strong> berdasarkan
              <strong>PERJANJIAN</strong> ini untuk jangka waktu selama
              {{ display(f.contractPeriod) }} ({{ display(f.periodStr) }}) Bulan
              terhitung mulai tanggal
              <strong>{{ display(f.startDateStr) }}</strong> sampai dengan
              <strong>{{ display(f.endOfPeriod) }}</strong>
            </li>
          </ol>

          <p class="pasal-sub-heading">Pasal 2</p>
          <p class="clause-intro">
            Menambah ketentuan ayat 10 pada Pasal 6 Perjanjian, sehingga menjadi
            berbunyi :
          </p>

          <div class="pasal-title">
            <strong>Pasal 6</strong><br />
            <strong>PENGUPAHAN</strong>
          </div>

          <p class="ayat-10">
            10. <strong>PIHAK PERTAMA</strong> akan melakukan pembayaran THR
            (Tunjangan Hari Raya) sebanyak 1x (satu kali) dimana pembayaran akan
            dilaksanakan menjelang hari raya Idul Fitri pada tahun berjalan.
          </p>
        </template>

        <!-- BLOK ROTASI (PENEMPATAN) -->
        <template v-else>
          <p class="clause-intro">
            Mengubah ketentuan dalam Pasal 2 Perjanjian, sehingga menjadi
            berbunyi :
          </p>

          <div class="pasal-title">
            <strong>Pasal 2</strong><br />
            <strong>PENEMPATAN</strong>
          </div>

          <p class="justify-text">
            Terhitung mulai tanggal
            <strong>{{ display(f.startDateStr) }}</strong
            >, <strong>PIHAK KEDUA</strong> setuju untuk ditempatkan sebagai
            <strong>{{ display(f.position_level || f.position) }}</strong>
            dengan Job Grade <strong>{{ display(f.grade) }}</strong> pada unit
            kerja <strong>{{ display(f.organization) }}</strong> dan
            berkedudukan di Kantor Cabang
            <strong>{{ display(f.branch) }}</strong>
          </p>

          <p class="clause-intro">
            Menambah ketentuan ayat 10 pada Pasal 6 Perjanjian, sehingga menjadi
            berbunyi :
          </p>

          <p class="ayat-10">
            10. <strong>PIHAK PERTAMA</strong> akan melakukan pembayaran THR
            (Tunjangan Hari Raya) sebanyak 1x (satu kali) dimana pembayaran akan
            dilaksanakan menjelang hari raya Idul Fitri pada tahun berjalan.
          </p>
        </template>

        <!-- RINCIAN TUNJANGAN (BILA ADA) -->
        <table v-if="tunjanganRows.length > 0" class="allowance-table">
          <thead>
            <tr>
              <th>Komponen Tunjangan</th>
              <th>Nominal (Rp)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, idx) in tunjanganRows" :key="idx">
              <td>{{ item.elementName }}</td>
              <td class="text-right">{{ formatCurrency(item.values) }}</td>
            </tr>
          </tbody>
        </table>

        <!-- PENUTUP ADDENDUM -->
        <p class="justify-text closing-clause">
          Addendum {{ display(f.addendumRoman, 'I') }} ini merupakan satu
          kesatuan dan bagian yang tidak terpisahkan dengan Perjanjian dan
          Perubahannya. Syarat-syarat dan ketentuan dalam Perjanjian dan
          Perubahannya sepanjang tidak diubah dengan Addendum I ini, akan tetap
          berlaku dan dipertahankan serta mengikat bagi Para Pihak.
        </p>

        <p class="justify-text closing-clause">
          Addendum {{ display(f.addendumRoman, 'I') }} ini dibuat dalam rangkap
          2 (dua), masing-masing mempunyai kekuatan hukum yang sama, setelah
          ditandatangani oleh <strong>PARA PIHAK</strong> di atas meterai
          secukupnya.
        </p>

        <p class="signature-place-date">
          {{ display(f.letterCity, '..........') }},
          {{ display(f.letterDate, '...............') }}
        </p>

        <!-- TANDA TANGAN PIHAK PERTAMA & PIHAK KEDUA -->
        <div class="party-signatures">
          <div class="party-sig-col">
            <span class="party-sig-header">PIHAK PERTAMA</span>
            <strong class="party-sig-name">{{ display(f.picttd) }}</strong>
            <em class="party-sig-title">{{ display(f.jabatanttd) }}</em>
          </div>
          <div class="party-sig-col">
            <span class="party-sig-header">PIHAK KEDUA</span>
            <strong class="party-sig-name no-underline">{{
              display(f.nama)
            }}</strong>
          </div>
        </div>
      </main>

      <footer class="kkwt-footer">
        <div class="footer-box-wrapper">
          <table class="footer-box-table">
            <tbody>
              <tr>
                <td class="footer-info-cell">
                  KKWTNo. : {{ display(f.currentLetterNo) }}<br />
                  Hal. 2 dari {{ totalPages }}
                </td>
                <td class="footer-initial-cell">&nbsp;</td>
              </tr>
            </tbody>
          </table>
          <div class="footer-meta-row">
            <strong>RAHASIA</strong>
            <span class="footer-branch">{{ display(f.branch, '') }}</span>
            <span>Printed by HC EAZY</span>
          </div>
        </div>
      </footer>
    </article>

    <!-- HALAMAN 3: LAMPIRAN RIWAYAT PERJANJIAN / MUTASI SEBELUMNYA -->
    <article class="letter-page">
      <main class="letter-body attachment-body">
        <div class="attachment-header">
          <strong>LAMPIRAN</strong><br />
          <strong
            >ADDENDUM {{ display(f.addendumRoman, 'I') }} PERJANJIAN KERJA WAKTU
            TERTENTU No. {{ display(f.currentLetterNo) }}</strong
          >
        </div>

        <ol v-if="previousItems.length > 0" class="attachment-list">
          <li v-for="(item, idx) in previousItems" :key="item.id || idx">
            <template v-if="item.actionType === 'Extend Contract Employee'">
              Perjanjian Kerja Waktu Tertentu No.
            </template>
            <template v-else-if="item.actionType === 'Mutation Employee'">
              Mutasi Karyawan No.
            </template>
            <template v-else> Perjanjian Kerja Waktu Tertentu No. </template>
            <strong>{{ display(item.letterNo) }}</strong
            ><br />
            Tanggal <strong>{{ display(item.startDateDisplay, '') }}</strong>
          </li>
        </ol>
      </main>

      <footer class="kkwt-footer">
        <div class="footer-box-wrapper">
          <table class="footer-box-table">
            <tbody>
              <tr>
                <td class="footer-info-cell">
                  KKWTNo. : {{ display(f.currentLetterNo) }}<br />
                  Hal. 3 dari {{ totalPages }}
                </td>
                <td class="footer-initial-cell">&nbsp;</td>
              </tr>
            </tbody>
          </table>
          <div class="footer-meta-row">
            <strong>RAHASIA</strong>
            <span class="footer-branch">{{ display(f.branch, '') }}</span>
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
const { companyNameUpper, companyAddress } = useLetterCompanyInfo(f);

const isAddendum = computed<boolean>(() => {
  if (typeof f.value.isAddendumItem === 'boolean') {
    return f.value.isAddendumItem;
  }
  return true;
});

const tunjanganRows = computed<any[]>(() => {
  const list = f.value.wrapperList || f.value.tunjanganList;
  return Array.isArray(list) ? list : [];
});

const previousItems = computed<any[]>(() => {
  const list = f.value.previousAssignments;
  return Array.isArray(list) ? list : [];
});

const totalPages = 3;

function formatCurrency(val: unknown): string {
  if (val === null || val === undefined || val === '' || val === '-')
    return '-';
  const num = Number(String(val).replace(/[^0-9.-]/g, ''));
  if (Number.isNaN(num)) return String(val);
  return num.toLocaleString('id-ID');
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

.addendum-pkwt-document {
  color: #111;
  font-family: Calibri, Candara, Segoe, 'Segoe UI', Optima, Arial, sans-serif;
  font-size: 11.5pt;
  line-height: 1.35;
}

.letter-page {
  position: relative;
  box-sizing: border-box;
  width: 210mm;
  min-height: 297mm;
  margin: 0 auto 20px;
  padding: 14mm 18mm 28mm;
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

.page-2-body,
.attachment-body {
  padding-top: 16mm;
}

.doc-header {
  text-align: center;
  margin-bottom: 5mm;
}

.doc-header h1 {
  margin: 0 0 1mm;
  font-size: 12.5pt;
  font-weight: 700;
  color: #111;
}

.doc-header .doc-number {
  margin: 0;
  font-size: 11.5pt;
  font-weight: 700;
}

.opening-paragraph,
.justify-text {
  margin: 0 0 3mm;
  text-align: justify;
}

.roman-party-list {
  margin: 2mm 0 3mm;
  padding-left: 7mm;
  list-style-type: upper-roman;
}

.roman-party-list > li {
  margin-bottom: 3mm;
  padding-left: 2mm;
}

.party-meta {
  display: grid;
  grid-template-columns: 44mm 1fr;
  margin: 2mm 0 3mm;
}

.employee-party-meta {
  margin-bottom: 2mm;
}

.party-meta dt,
.party-meta dd {
  margin: 0.6mm 0;
}

.party-meta dd::before {
  content: ': ';
}

.party-role {
  margin: 1mm 0 0;
}

.para-pihak-intro {
  margin: 3mm 0 3mm 6mm;
}

.recital-lead {
  margin: 0 0 2mm 6mm;
}

.recital-list {
  margin: 0 0 4mm 10mm;
  padding-left: 6mm;
}

.recital-list li {
  margin-bottom: 2mm;
  padding-left: 1.5mm;
  text-align: justify;
}

.agreement-bridge {
  margin: 3mm 0 0;
  text-align: justify;
}

.pasal-sub-heading {
  margin: 2mm 0 2mm;
  text-align: center;
}

.clause-intro {
  margin: 1.5mm 0 2.5mm;
  text-align: left;
}

.pasal-title {
  margin: 2mm 0 3mm;
  text-align: center;
}

.pasal-numbered {
  margin: 0 0 3mm;
  padding-left: 6mm;
}

.pasal-numbered li {
  padding-left: 1.5mm;
  text-align: justify;
}

.ayat-10 {
  margin: 2mm 0 3mm;
  padding-left: 6mm;
  text-indent: -6mm;
  text-align: justify;
}

.allowance-table {
  width: 75%;
  margin: 3mm auto 4mm;
  border-collapse: collapse;
  font-size: 10pt;
}

.allowance-table th,
.allowance-table td {
  border: 1px solid #000;
  padding: 1.3mm 2.5mm;
}

.allowance-table th {
  background-color: #000 !important;
  color: #fff !important;
  font-weight: 700;
  text-align: center;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.text-right {
  text-align: right;
}

.closing-clause {
  margin-top: 3mm;
}

.signature-place-date {
  margin: 5mm 0 6mm;
  text-align: center;
}

.party-signatures {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 3mm;
  text-align: center;
}

.party-sig-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 30mm;
}

.party-sig-name {
  margin-top: auto;
  text-decoration: underline;
}

.party-sig-name.no-underline {
  text-decoration: none;
}

.party-sig-title {
  margin-top: 0.5mm;
}

.attachment-header {
  margin-bottom: 8mm;
  line-height: 1.4;
}

.attachment-list {
  margin: 0 0 0 8mm;
  padding-left: 6mm;
  font-size: 11pt;
}

.attachment-list li {
  margin-bottom: 3mm;
  padding-left: 1.5mm;
}

.kkwt-footer {
  position: absolute;
  right: 18mm;
  bottom: 10mm;
  left: 18mm;
  display: flex;
  justify-content: flex-end;
}

.footer-box-wrapper {
  width: 100%;
}

.footer-box-table {
  width: 76mm;
  margin-left: auto;
  border-collapse: collapse;
  font-size: 8.5pt;
}

.footer-box-table td {
  border: 1px solid #000;
  padding: 1.2mm 2mm;
}

.footer-info-cell {
  width: 76%;
  line-height: 1.25;
}

.footer-initial-cell {
  width: 24%;
}

.footer-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1.2mm;
  font-size: 8.5pt;
}

.footer-branch {
  font-size: 7pt;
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

  .addendum-pkwt-document {
    background: #fff !important;
  }

  .letter-page {
    position: relative;
    width: 210mm;
    height: 290mm;
    min-height: 290mm;
    margin: 0 !important;
    padding: 14mm 18mm 28mm;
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
