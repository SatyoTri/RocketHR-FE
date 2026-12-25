<template>
  <div class="program-pendidikan-document">
    <!-- ==================== HALAMAN 1 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body page-one">
        <h1>PERJANJIAN PROGRAM PENDIDIKAN</h1>
        <h2>No. {{ display(f.currentLetterNo, '-') }}</h2>

        <p>
          Pada hari ini {{ display(f.hari, '-') }}, tanggal
          {{ display(f.tanggal, '-') }} bulan {{ display(f.bulan, '-') }} tahun
          {{ display(f.tahun, '-') }} ({{ display(f.completeDate, '-') }}),
          bertempat di {{ display(f.letterCity) }}, telah dibuat dan
          ditandatangani Perjanjian Program Pendidikan (selanjutnya disebut
          <strong>“Perjanjian”</strong>) oleh dan antara:
        </p>

        <!-- PIHAK PERTAMA -->
        <div class="party">
          <strong>I.</strong>
          <p>
            <strong>{{ companyNameUpper }}</strong>, suatu Perseroan Terbatas
            yang didirikan berdasarkan hukum Negara Republik Indonesia,
            berkedudukan di {{ companyAddress }}, dalam hal ini diwakili oleh
            <strong>{{ display(f.picName, '-') }}</strong> selaku
            <strong>{{ display(f.jabatan, '-') }}</strong
            >, oleh karenanya sah bertindak untuk dan atas nama
            <strong>{{ companyName }}</strong>, untuk selanjutnya disebut
            sebagai <strong>“PIHAK PERTAMA”</strong>.
          </p>
        </div>

        <!-- PIHAK KEDUA -->
        <div class="party">
          <strong>II.</strong>
          <p>
            <strong>{{ display(f.namaKaryawan, '-') }}</strong
            >, lahir di <strong>{{ display(f.ttl, '-') }}</strong
            >, jenis kelamin <strong>{{ display(f.gender, '-') }}</strong
            >, pemegang Kartu Tanda Penduduk dengan Nomor Induk Kependudukan
            <strong>{{ display(f.ktp, '-') }}</strong
            >, beralamat di <strong>{{ display(f.address, '-') }}</strong
            >, untuk selanjutnya disebut sebagai <strong>“PIHAK KEDUA”</strong>.
          </p>
        </div>

        <p>
          <strong>PIHAK PERTAMA</strong> dan <strong>PIHAK KEDUA</strong> secara
          bersama-sama selanjutnya disebut <strong>“PARA PIHAK”</strong>.
          <strong>PARA PIHAK</strong> terlebih dahulu menerangkan hal-hal
          sebagai berikut:
        </p>

        <NumberedClause number="1.">
          Bahwa <strong>PIHAK PERTAMA</strong> menyelenggarakan Program
          Pendidikan Management Trainee Angkatan
          <strong>{{ display(f.angkatan, '-') }}</strong> untuk mempersiapkan
          calon pimpinan yang kompeten dan profesional di lingkungan kerja
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          Bahwa <strong>PIHAK KEDUA</strong> telah lulus proses seleksi dan
          menyatakan kesediaannya untuk mengikuti seluruh rangkaian Program
          Pendidikan yang diselenggarakan oleh <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>

        <p>
          Berdasarkan hal-hal tersebut di atas,
          <strong>PARA PIHAK</strong> sepakat untuk mengadakan Perjanjian ini
          dengan ketentuan dan syarat-syarat sebagai berikut:
        </p>

        <!-- PASAL 1 -->
        <h3>Pasal 1<br />JANGKA WAKTU DAN PELAKSANAAN PROGRAM PENDIDIKAN</h3>
        <NumberedClause number="1.">
          <strong>PIHAK PERTAMA</strong> menerima
          <strong>PIHAK KEDUA</strong> sebagai peserta Program Pendidikan untuk
          posisi <strong>{{ display(f.jobTitles, '-') }}</strong> pada unit
          kerja <strong>{{ display(f.unitKerja, '-') }}</strong> dengan lokasi
          penempatan di <strong>{{ display(f.workLocationEmp, '-') }}</strong
          >.
        </NumberedClause>
        <NumberedClause number="2.">
          Program Pendidikan sebagaimana dimaksud pada ayat (1) dilaksanakan
          selama
          <strong
            >{{ display(f.masaPendidikan, '-') }} ({{
              display(f.inibulan, '-')
            }})</strong
          >
          bulan, terhitung sejak tanggal
          <strong>{{ display(f.startDateProgram, '-') }}</strong> sampai dengan
          tanggal <strong>{{ display(f.endDateStr, '-') }}</strong
          >.
        </NumberedClause>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="1"
        total-pages="3"
      />
    </article>

    <!-- ==================== HALAMAN 2 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <!-- PASAL 2 -->
        <h3>Pasal 2<br />UANG SAKU DAN FASILITAS</h3>
        <NumberedClause number="1.">
          Selama mengikuti Program Pendidikan,
          <strong>PIHAK KEDUA</strong> berhak memperoleh uang saku sebesar
          <strong>Rp {{ display(f.uangSakuStr, '0') }},-</strong>
          (<em>{{ display(f.uangSakuTerbilang, 'Nol') }} Rupiah</em>) per bulan
          yang dibayarkan melalui transfer ke rekening Bank Mandiri atas nama
          <strong>PIHAK KEDUA</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          <strong>PIHAK KEDUA</strong> wajib membuka rekening Bank Mandiri untuk
          keperluan pembayaran uang saku selama Program Pendidikan berlangsung.
        </NumberedClause>
        <NumberedClause number="3.">
          Pajak Penghasilan atas uang saku
          <strong>PIHAK KEDUA</strong> ditanggung oleh
          <strong>PIHAK PERTAMA</strong> sesuai ketentuan perpajakan yang
          berlaku.
        </NumberedClause>

        <!-- PASAL 3 -->
        <h3>Pasal 3<br />KEWAJIBAN DAN TATA TERTIB</h3>
        <NumberedClause number="1.">
          <strong>PIHAK KEDUA</strong> wajib mengikuti seluruh materi
          pembelajaran, evaluasi, penugasan, serta mematuhi seluruh tata tertib
          dan peraturan yang berlaku di lingkungan
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          Selama mengikuti Program Pendidikan,
          <strong>PIHAK KEDUA</strong> dilarang terikat hubungan kerja atau
          mengikuti program pendidikan/pelatihan serupa pada perusahaan atau
          instansi lain.
        </NumberedClause>
        <NumberedClause number="3.">
          <strong>PIHAK KEDUA</strong> wajib menjaga kerahasiaan seluruh data,
          dokumen, dan informasi milik <strong>PIHAK PERTAMA</strong> baik
          selama maupun setelah berakhirnya Perjanjian ini.
        </NumberedClause>

        <!-- PASAL 4 -->
        <h3>Pasal 4<br />IKATAN DINAS DAN SANKSI</h3>
        <NumberedClause number="1.">
          Setelah dinyatakan lulus Program Pendidikan dan diangkat menjadi
          Karyawan Tetap, <strong>PIHAK KEDUA</strong> wajib menjalani ikatan
          dinas pada <strong>PIHAK PERTAMA</strong> selama
          <strong>24 (Dua Puluh Empat) bulan</strong> berturut-turut.
        </NumberedClause>
        <NumberedClause number="2.">
          Apabila <strong>PIHAK KEDUA</strong> mengundurkan diri sebelum Program
          Pendidikan selesai atau diberhentikan karena pelanggaran tata
          tertib/ketidaklulusan evaluasi yang disebabkan oleh kelalaian
          <strong>PIHAK KEDUA</strong>, maka <strong>PIHAK KEDUA</strong> wajib
          mengganti biaya pendidikan sebesar
          <strong>Rp 72.000.000,- (Tujuh Puluh Dua Juta Rupiah)</strong> secara
          sekaligus kepada <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="2"
        total-pages="3"
      />
    </article>

    <!-- ==================== HALAMAN 3 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <!-- PASAL 5 -->
        <h3>Pasal 5<br />PENYELESAIAN PERSELISIHAN</h3>
        <NumberedClause number="1.">
          Segala perselisihan yang timbul sehubungan dengan pelaksanaan
          Perjanjian ini akan diselesaikan secara musyawarah untuk mufakat oleh
          <strong>PARA PIHAK</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          Apabila penyelesaian secara musyawarah tidak tercapai, maka
          <strong>PARA PIHAK</strong> sepakat untuk menyelesaikannya melalui
          Kantor Kepaniteraan Pengadilan Negeri Jakarta Pusat.
        </NumberedClause>

        <!-- PASAL 6 -->
        <h3>Pasal 6<br />PENUTUP</h3>
        <p>
          Demikian Perjanjian ini dibuat di {{ display(f.letterCity) }} pada
          tanggal {{ display(f.letterDate) }} dalam rangkap 2 (dua) bermeterai
          cukup yang masing-masing mempunyai kekuatan hukum yang sama bagi
          <strong>PARA PIHAK</strong>.
        </p>

        <p class="city-date">
          {{ display(f.letterCity) }}, {{ display(f.letterDate) }}
        </p>

        <div class="signature-grid">
          <div>
            <strong>PIHAK PERTAMA</strong>
            <strong class="signature-name">{{
              display(f.picName, '-')
            }}</strong>
            <span>{{ display(f.jabatan, '-') }}</span>
          </div>
          <div>
            <strong>PIHAK KEDUA</strong>
            <strong class="signature-name">{{
              display(f.namaKaryawan, '-')
            }}</strong>
            <span>Peserta Program Pendidikan</span>
          </div>
        </div>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="3"
        total-pages="3"
      />
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, h } from 'vue';
import rahasiaLogo from '@/assets/Rahasia.png';

const props = defineProps<{
  fields: Record<string, any>;
}>();

import { useLetterCompanyInfo } from '@/composables/useLetterCompanyInfo';

const f = computed(() => props.fields || {});
const { companyName, companyNameUpper, companyAddress } =
  useLetterCompanyInfo(f);

function display(val: unknown, fallback = '...............'): string {
  if (val === null || val === undefined || val === '' || val === 'null')
    return fallback;
  return String(val);
}

const NumberedClause = defineComponent({
  props: {
    number: { type: String, required: true },
  },
  setup(componentProps, { slots }) {
    return () =>
      h('div', { class: 'numbered-clause' }, [
        h('span', { class: 'clause-marker' }, componentProps.number),
        h('div', { class: 'clause-content' }, slots.default?.()),
      ]);
  },
});

const LetterPageFooter = defineComponent({
  props: {
    letterNumber: { type: String, required: true },
    page: { type: String, required: true },
    totalPages: { type: String, required: true },
  },
  setup(componentProps) {
    return () =>
      h('footer', { class: 'letter-footer' }, [
        h('div', { class: 'page-number' }, [
          h(
            'span',
            `Perjanjian Program Pendidikan : ${componentProps.letterNumber}`
          ),
          h(
            'span',
            `Hal. ${componentProps.page} dari ${componentProps.totalPages}`
          ),
        ]),
        h('span', { class: 'printed-by' }, 'Printed by HC EAZY'),
      ]);
  },
});
</script>

<style scoped>
@page {
  size: A4 portrait;
  margin: 0;
}

.program-pendidikan-document {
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

.letter-header {
  height: 18mm;
}

.letter-header img {
  display: block;
  width: 50mm;
  height: auto;
}

.letter-body {
  padding-top: 16mm;
}

.letter-body.page-one {
  padding-top: 32mm;
}

.letter-body p {
  margin: 0 0 3mm;
  text-align: justify;
}

.letter-body h1,
.letter-body h2,
.letter-body h3 {
  margin: 0;
  color: #111;
  font-family: inherit;
  font-weight: 700;
  text-align: center;
}

.letter-body h1 {
  margin-bottom: 2mm;
  font-size: 13pt;
}

.letter-body h2 {
  margin-bottom: 8mm;
  font-size: 12pt;
}

.letter-body h3 {
  margin: 5mm 0 3mm;
  font-size: 10pt;
  line-height: 1.25;
}

.party {
  display: grid;
  grid-template-columns: 7mm 1fr;
  gap: 2mm;
  margin: 3mm 0;
  text-align: justify;
}

.party > strong {
  text-align: center;
}

.party p {
  margin-bottom: 2mm;
}

.letter-body :deep(.numbered-clause) {
  display: grid;
  grid-template-columns: 8mm 1fr;
  gap: 1mm;
  margin: 0 0 2.5mm;
  text-align: justify;
}

.letter-body :deep(.clause-marker) {
  white-space: nowrap;
}

.letter-body :deep(.clause-content) {
  min-width: 0;
}

.city-date {
  margin-top: 4mm !important;
}

.signature-grid {
  display: grid;
  grid-template-columns: 1fr 0.6fr;
  gap: 20mm;
  margin: 10mm 5mm 0;
}

.signature-grid > div {
  display: flex;
  min-height: 36mm;
  flex-direction: column;
  align-items: flex-start;
}

.signature-name {
  margin-top: auto;
  text-decoration: underline;
}

:deep(.letter-footer) {
  position: absolute;
  right: 15mm;
  bottom: 8mm;
  left: 15mm;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  font-size: 8.5pt;
}

:deep(.page-number) {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5mm;
  min-width: 55mm;
  padding: 1mm 2mm;
  border: 1px solid #111;
  line-height: 1.2;
}

:deep(.printed-by) {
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

  .program-pendidikan-document {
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
