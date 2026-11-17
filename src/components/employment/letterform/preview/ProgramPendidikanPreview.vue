<script setup lang="ts">
import { computed } from 'vue';
import rahasiaLogo from '@/assets/mtf-logo 1.png'; // sesuaikan path asset stamp RAHASIA

const props = defineProps<{
  fields: Record<string, any>;
}>();

const f = computed(() => props.fields || {});

function display(val: unknown, fallback = '...............'): string {
  if (val === null || val === undefined || val === '' || val === 'null')
    return fallback;
  return String(val);
}
</script>

<template>
  <div class="program-pendidikan-preview-wrapper">
    <!-- ==================== HALAMAN 1 ==================== -->
    <section class="a4-sheet">
      <div class="stamp-header">
        <img :src="rahasiaLogo" alt="RAHASIA" class="rahasia-img" />
      </div>

      <div class="page-1-body doc-font">
        <div class="doc-title-block">
          <div class="doc-title">
            <strong>PERJANJIAN PROGRAM PENDIDIKAN</strong>
          </div>
          <div class="doc-number">
            <strong>No. {{ display(f.currentLetterNo, '-') }}</strong>
          </div>
        </div>

        <p class="intro-paragraph">
          Pada hari ini {{ display(f.hari, '-') }}, tanggal
          {{ display(f.tanggal, '-') }} bulan {{ display(f.bulan, '-') }} tahun
          {{ display(f.tahun, '-') }} ({{ display(f.completeDate, '-') }}),
          bertempat di {{ display(f.letterCity) }}, telah dibuat dan
          ditandatangani Perjanjian Program Pendidikan (selanjutnya disebut
          <strong>“Perjanjian”</strong>) oleh dan antara:
        </p>

        <!-- PIHAK PERTAMA -->
        <table class="party-table">
          <tbody>
            <tr>
              <td class="roman-col"><strong>I.</strong></td>
              <td class="justify-text">
                <strong>PT. MANDIRI TUNAS FINANCE</strong>, suatu Perseroan
                Terbatas yang didirikan berdasarkan hukum Negara Republik
                Indonesia, berkedudukan di Jakarta, Graha Mandiri Lantai 3A,
                Jalan Imam Bonjol No. 61, Kelurahan Menteng, Kecamatan Menteng,
                Jakarta Pusat, dalam hal ini diwakili oleh
                <strong>{{ display(f.picName, '-') }}</strong> selaku
                <strong>{{ display(f.jabatan, '-') }}</strong
                >, oleh karenanya sah bertindak untuk dan atas nama
                <strong>PT. Mandiri Tunas Finance</strong>, untuk selanjutnya
                disebut sebagai <strong>“PIHAK PERTAMA”</strong>.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PIHAK KEDUA -->
        <table class="party-table mt-8">
          <tbody>
            <tr>
              <td class="roman-col"><strong>II.</strong></td>
              <td class="justify-text">
                <strong>{{ display(f.namaKaryawan, '-') }}</strong
                >, lahir di <strong>{{ display(f.ttl, '-') }}</strong
                >, jenis kelamin <strong>{{ display(f.gender, '-') }}</strong
                >, pemegang Kartu Tanda Penduduk dengan Nomor Induk Kependudukan
                <strong>{{ display(f.ktp, '-') }}</strong
                >, beralamat di <strong>{{ display(f.address, '-') }}</strong
                >, untuk selanjutnya disebut sebagai
                <strong>“PIHAK KEDUA”</strong>.
              </td>
            </tr>
          </tbody>
        </table>

        <p class="intro-paragraph mt-8">
          <strong>PIHAK PERTAMA</strong> dan <strong>PIHAK KEDUA</strong> secara
          bersama-sama selanjutnya disebut <strong>“PARA PIHAK”</strong>.
          <strong>PARA PIHAK</strong> terlebih dahulu menerangkan hal-hal
          sebagai berikut:
        </p>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Bahwa <strong>PIHAK PERTAMA</strong> menyelenggarakan Program
                Pendidikan Management Trainee Angkatan
                <strong>{{ display(f.angkatan, '-') }}</strong> untuk
                mempersiapkan calon pimpinan yang kompeten dan profesional di
                lingkungan kerja <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                Bahwa <strong>PIHAK KEDUA</strong> telah lulus proses seleksi
                dan menyatakan kesediaannya untuk mengikuti seluruh rangkaian
                Program Pendidikan yang diselenggarakan oleh
                <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
          </tbody>
        </table>

        <p class="intro-paragraph mt-6">
          Berdasarkan hal-hal tersebut di atas,
          <strong>PARA PIHAK</strong> sepakat untuk mengadakan Perjanjian ini
          dengan ketentuan dan syarat-syarat sebagai berikut:
        </p>

        <!-- PASAL 1 -->
        <div class="pasal-header">
          <div><strong>Pasal 1</strong></div>
          <div>
            <strong>JANGKA WAKTU DAN PELAKSANAAN PROGRAM PENDIDIKAN</strong>
          </div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> menerima
                <strong>PIHAK KEDUA</strong> sebagai peserta Program Pendidikan
                untuk posisi
                <strong>{{ display(f.jobTitles, '-') }}</strong> pada unit kerja
                <strong>{{ display(f.unitKerja, '-') }}</strong> dengan lokasi
                penempatan di
                <strong>{{ display(f.workLocationEmp, '-') }}</strong
                >.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                Program Pendidikan sebagaimana dimaksud pada ayat (1)
                dilaksanakan selama
                <strong
                  >{{ display(f.masaPendidikan, '-') }} ({{
                    display(f.inibulan, '-')
                  }})</strong
                >
                bulan, terhitung sejak tanggal
                <strong>{{ display(f.startDateProgram, '-') }}</strong> sampai
                dengan tanggal <strong>{{ display(f.endDateStr, '-') }}</strong
                >.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="page-footer">
        <table class="paraf-box">
          <tbody>
            <tr>
              <td class="paraf-info">
                Perjanjian Program Pendidikan :
                {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 1 dari 3
              </td>
              <td class="paraf-sign"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ==================== HALAMAN 2 ==================== -->
    <section class="a4-sheet">
      <div class="stamp-header">
        <img :src="rahasiaLogo" alt="RAHASIA" class="rahasia-img" />
      </div>

      <div class="page-body doc-font">
        <!-- PASAL 2 -->
        <div class="pasal-header">
          <div><strong>Pasal 2</strong></div>
          <div><strong>UANG SAKU DAN FASILITAS</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Selama mengikuti Program Pendidikan,
                <strong>PIHAK KEDUA</strong> berhak memperoleh uang saku sebesar
                <strong>Rp {{ display(f.uangSakuStr, '0') }},-</strong>
                (<em>{{ display(f.uangSakuTerbilang, 'Nol') }} Rupiah</em>) per
                bulan yang dibayarkan melalui transfer ke rekening Bank Mandiri
                atas nama <strong>PIHAK KEDUA</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> wajib membuka rekening Bank Mandiri
                untuk keperluan pembayaran uang saku selama Program Pendidikan
                berlangsung.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                Pajak Penghasilan atas uang saku
                <strong>PIHAK KEDUA</strong> ditanggung oleh
                <strong>PIHAK PERTAMA</strong> sesuai ketentuan perpajakan yang
                berlaku.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 3 -->
        <div class="pasal-header">
          <div><strong>Pasal 3</strong></div>
          <div><strong>KEWAJIBAN DAN TATA TERTIB</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> wajib mengikuti seluruh materi
                pembelajaran, evaluasi, penugasan, serta mematuhi seluruh tata
                tertib dan peraturan yang berlaku di lingkungan
                <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                Selama mengikuti Program Pendidikan,
                <strong>PIHAK KEDUA</strong> dilarang terikat hubungan kerja
                atau mengikuti program pendidikan/pelatihan serupa pada
                perusahaan atau instansi lain.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> wajib menjaga kerahasiaan seluruh
                data, dokumen, dan informasi milik
                <strong>PIHAK PERTAMA</strong> baik selama maupun setelah
                berakhirnya Perjanjian ini.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 4 -->
        <div class="pasal-header">
          <div><strong>Pasal 4</strong></div>
          <div><strong>IKATAN DINAS DAN SANKSI</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Setelah dinyatakan lulus Program Pendidikan dan diangkat menjadi
                Karyawan Tetap,
                <strong>PIHAK KEDUA</strong> wajib menjalani ikatan dinas pada
                <strong>PIHAK PERTAMA</strong> selama
                <strong>24 (Dua Puluh Empat) bulan</strong>
                berturut-turut.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                Apabila <strong>PIHAK KEDUA</strong> mengundurkan diri sebelum
                Program Pendidikan selesai atau diberhentikan karena pelanggaran
                tata tertib/ketidaklulusan evaluasi yang disebabkan oleh
                kelalaian <strong>PIHAK KEDUA</strong>, maka
                <strong>PIHAK KEDUA</strong> wajib mengganti biaya pendidikan
                sebesar
                <strong>Rp 72.000.000,- (Tujuh Puluh Dua Juta Rupiah)</strong>
                secara sekaligus kepada <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="page-footer">
        <table class="paraf-box">
          <tbody>
            <tr>
              <td class="paraf-info">
                Perjanjian Program Pendidikan :
                {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 2 dari 3
              </td>
              <td class="paraf-sign"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ==================== HALAMAN 3 ==================== -->
    <section class="a4-sheet">
      <div class="stamp-header">
        <img :src="rahasiaLogo" alt="RAHASIA" class="rahasia-img" />
      </div>

      <div class="page-body doc-font">
        <!-- PASAL 5 -->
        <div class="pasal-header">
          <div><strong>Pasal 5</strong></div>
          <div><strong>PENYELESAIAN PERSELISIHAN</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Segala perselisihan yang timbul sehubungan dengan pelaksanaan
                Perjanjian ini akan diselesaikan secara musyawarah untuk mufakat
                oleh <strong>PARA PIHAK</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                Apabila penyelesaian secara musyawarah tidak tercapai, maka
                <strong>PARA PIHAK</strong> sepakat untuk menyelesaikannya
                melalui Kantor Kepaniteraan Pengadilan Negeri Jakarta Pusat.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 6 -->
        <div class="pasal-header">
          <div><strong>Pasal 6</strong></div>
          <div><strong>PENUTUP</strong></div>
        </div>

        <p class="intro-paragraph">
          Demikian Perjanjian ini dibuat di {{ display(f.letterCity) }} pada
          tanggal {{ display(f.letterDate) }} dalam rangkap 2 (dua) bermeterai
          cukup yang masing-masing mempunyai kekuatan hukum yang sama bagi
          <strong>PARA PIHAK</strong>.
        </p>

        <div class="city-date-line">
          {{ display(f.letterCity) }}, {{ display(f.letterDate) }}
        </div>

        <!-- TANDA TANGAN -->
        <table class="signature-table">
          <tbody>
            <tr>
              <td class="sig-col"><strong>PIHAK PERTAMA</strong></td>
              <td class="sig-col"><strong>PIHAK KEDUA</strong></td>
            </tr>
            <tr>
              <td class="sig-space">
                <strong
                  ><u>{{ display(f.picName, '-') }}</u></strong
                >
              </td>
              <td class="sig-space">
                <strong
                  ><u>{{ display(f.namaKaryawan, '-') }}</u></strong
                >
              </td>
            </tr>
            <tr>
              <td class="sig-title">{{ display(f.jabatan, '-') }}</td>
              <td class="sig-title">Peserta Program Pendidikan</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="page-footer">
        <table class="paraf-box">
          <tbody>
            <tr>
              <td class="paraf-info">
                Perjanjian Program Pendidikan :
                {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 3 dari 3
              </td>
              <td class="paraf-sign"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<style scoped>
.program-pendidikan-preview-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 20px;
  background: #e5e7eb;
}

.a4-sheet {
  position: relative;
  width: 210mm;
  min-height: 297mm;
  padding: 10mm 14mm 14mm 14mm;
  background: #ffffff;
  color: #000000;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stamp-header {
  display: flex;
  justify-content: flex-start;
}

.rahasia-img {
  width: 190px;
  height: 50px;
  object-fit: contain;
}

.doc-font {
  font-family: 'Times New Roman', Times, serif;
  font-size: 10.5pt;
  line-height: 1.35;
}

.page-1-body {
  margin-top: 120px;
  flex: 1;
}

.page-body {
  margin-top: 36px;
  flex: 1;
}

.doc-title-block {
  text-align: center;
  margin-bottom: 14px;
}

.doc-title {
  font-size: 11.5pt;
  letter-spacing: 0.3px;
}

.doc-number {
  font-size: 11pt;
  margin-top: 2px;
}

.intro-paragraph {
  margin: 8px 0 10px 20px;
  text-align: justify;
}

.party-table {
  width: calc(100% - 20px);
  margin-left: 20px;
  border-collapse: collapse;
}

.roman-col {
  width: 24px;
  vertical-align: top;
}

.pasal-header {
  text-align: center;
  margin: 14px 0 8px 0;
  font-size: 11pt;
}

.ayat-table {
  width: calc(100% - 20px);
  margin-left: 20px;
  border-collapse: collapse;
}

.ayat-table > tbody > tr > td {
  padding-bottom: 8px;
  vertical-align: top;
}

.ayat-no {
  width: 22px;
  vertical-align: top;
}

.justify-text {
  text-align: justify;
}

.city-date-line {
  margin: 14px 0 10px 20px;
}

.signature-table {
  width: 82%;
  margin: 14px auto 0 auto;
  border-collapse: collapse;
  text-align: center;
}

.sig-col {
  width: 50%;
}

.sig-space {
  padding-top: 110px;
}

.sig-title {
  padding-top: 2px;
}

.page-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 14px;
}

.paraf-box {
  border-collapse: collapse;
  border: 1px solid #000000;
  font-family: 'Times New Roman', Times, serif;
  font-size: 9.5pt;
}

.paraf-info {
  border: 1px solid #000000;
  padding: 3px 8px;
  line-height: 1.25;
}

.paraf-sign {
  border: 1px solid #000000;
  width: 55px;
}

.mt-6 {
  margin-top: 6px;
}

.mt-8 {
  margin-top: 8px;
}

@media print {
  .program-pendidikan-preview-wrapper {
    padding: 0;
    gap: 0;
    background: none;
  }

  .a4-sheet {
    width: 210mm;
    height: 297mm;
    min-height: 297mm;
    box-shadow: none;
    page-break-after: always;
    break-after: page;
  }

  .a4-sheet:last-child {
    page-break-after: auto;
    break-after: auto;
  }
}
</style>
