<template>
  <div class="pkwtt-document">
    <!-- HALAMAN 1 -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body page-one">
        <h1>PERJANJIAN KERJA WAKTU TIDAK TERTENTU</h1>
        <h2>No. : {{ field('currentLetterNo') }}</h2>

        <p>
          <strong>PERJANJIAN KERJA WAKTU TIDAK TERTENTU</strong> (untuk
          selanjutnya disebut <strong>“PERJANJIAN”</strong>) ini dibuat dan
          ditandatangani pada hari ini {{ field('dayInIndonesia') }},
          {{ field('startDateStr') }} di {{ field('workLocationEmp') }} oleh dan
          antara:
        </p>

        <div class="party">
          <strong>I.</strong>
          <div>
            <p>
              <strong>{{ companyNameUpper }}</strong>, suatu Perseroan Terbatas
              yang didirikan berdasarkan hukum Negara Republik Indonesia,
              berkedudukan di {{ companyAddress }}, dalam hal ini diwakili oleh:
            </p>
            <dl class="party-details">
              <dt>Nama</dt>
              <dd>
                <strong>{{ field('picName') }}</strong>
              </dd>
              <dt>Jabatan</dt>
              <dd>
                <strong
                  ><em>{{ field('jabatan') }}</em></strong
                >
              </dd>
            </dl>
            <p>
              Berdasarkan Surat Kuasa dari {{ field('suratKuasaName') }}, dengan
              jabatannya selaku <em>{{ field('suratKuasaPosition') }}</em
              >, dengan nomor {{ field('letterNoKuasa') }} tanggal
              {{ formatDate(field('letterTglKuasa')) }} oleh karena itu sah
              bertindak untuk dan atas nama {{ companyName }}, untuk
              selanjutnya disebut <strong>“PIHAK PERTAMA”</strong>.
            </p>
          </div>
        </div>

        <div class="party">
          <strong>II.</strong>
          <dl class="identity-details">
            <dt>Nama Lengkap</dt>
            <dd>
              <strong>{{ field('namaKaryawan') }}</strong>
            </dd>
            <dt>Tempat dan Tanggal Lahir</dt>
            <dd>
              <strong>{{ field('ttl') }}</strong>
            </dd>
            <dt>Jenis Kelamin</dt>
            <dd>
              <strong>{{ field('gender') }}</strong>
            </dd>
            <dt>No. Induk Kependudukan</dt>
            <dd>
              <strong>{{ field('ktp') }}</strong>
            </dd>
            <dt>Alamat</dt>
            <dd>
              <strong>{{ field('address') }}</strong>
            </dd>
          </dl>
        </div>

        <p class="indented">
          Untuk selanjutnya disebut <strong>“PIHAK KEDUA”</strong>.
        </p>
        <p>
          <strong>PIHAK PERTAMA</strong> dan <strong>PIHAK KEDUA</strong> untuk
          selanjutnya secara bersama-sama disebut <strong>“PARA PIHAK”</strong>.
        </p>
        <p>
          <strong>PARA PIHAK</strong> dalam hal ini sepakat untuk terikat dalam
          <strong>PERJANJIAN</strong> dengan syarat-syarat dan ketentuan sebagai
          berikut:
        </p>

        <h3>Pasal 1<br />PENUNJUKAN DAN PENUGASAN</h3>
        <NumberedClause number="1.">
          <strong>PIHAK PERTAMA</strong> dengan ini menunjuk dan menugaskan
          <strong>PIHAK KEDUA</strong> untuk bekerja bagi
          <strong>PIHAK PERTAMA</strong> sebagai
          <em
            ><strong>{{ field('jobTitles') }}</strong></em
          >
          dengan <em>Job Grade </em>
          <strong>{{ field('jobGrade') }}</strong> pada unit kerja
          <em
            ><strong>{{ field('unitKerja') }}</strong></em
          >
          dan berkedudukan di <strong>{{ field('workLocationEmp') }}</strong
          >.
        </NumberedClause>
      </main>

      <LetterPageFooter :letter-number="field('currentLetterNo')" page="1" />
    </article>

    <!-- HALAMAN 2 -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <NumberedClause number="2.">
          Penunjukan ini terhitung sejak tanggal
          <strong>{{ field('startDateStr') }}</strong> dengan masa percobaan
          selama {{ field('period') }} ({{ field('terbilang') }}) bulan sampai
          dengan tanggal <strong>{{ field('endDateStr') }}</strong> sesuai
          dengan peraturan ketenagakerjaan yang berlaku.
        </NumberedClause>
        <NumberedClause number="3.">
          <strong>PIHAK PERTAMA</strong> berhak menempatkan
          <strong>PIHAK KEDUA</strong> untuk sementara waktu maupun tetap di
          seluruh kantor cabang <strong>PIHAK PERTAMA</strong> yang akan diatur
          kemudian melalui surat keputusan tersendiri.
        </NumberedClause>
        <NumberedClause number="4.">
          Selama jam kerja <strong>PIHAK KEDUA</strong> bersedia menjalankan
          kewajiban dan tugas yang telah ditetapkan atasannya yang bertindak
          atas nama <strong>PIHAK PERTAMA</strong>, dengan tetap memperhatikan
          peraturan perundang-undangan yang berlaku.
        </NumberedClause>

        <h3>Pasal 2<br />PENGUPAHAN</h3>
        <NumberedClause number="1.">
          Selama dipekerjakan oleh <strong>PIHAK PERTAMA</strong>,
          <strong>PIHAK KEDUA</strong> berhak mendapatkan imbalan (upah) dengan
          perincian sebagai berikut:
        </NumberedClause>
        <table class="salary-table">
          <thead>
            <tr>
              <th>Perincian</th>
              <th colspan="2">Jumlah (Rp)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(salary, index) in salaryItems" :key="index">
              <td>{{ salary.element }}</td>
              <td class="amount">{{ salary.values }},-</td>
              <td>/bulan</td>
            </tr>
            <tr v-if="salaryItems.length === 0">
              <td colspan="3">Data komponen upah tidak tersedia.</td>
            </tr>
          </tbody>
        </table>
        <NumberedClause number="2.">
          <strong>PIHAK PERTAMA</strong> berhak memberikan tunjangan lainnya
          kepada <strong>PIHAK KEDUA</strong> sesuai dengan kebijakan yang
          ditetapkan dan berlaku di <strong>PIHAK PERTAMA</strong> dan diatur
          secara tersendiri.
        </NumberedClause>
        <NumberedClause number="3.">
          Pembayaran upah oleh <strong>PIHAK PERTAMA</strong> dilakukan dengan
          cara transfer ke rekening <strong>PIHAK KEDUA</strong> di Bank
          Mandiri.
        </NumberedClause>
        <NumberedClause number="4.">
          <strong>PIHAK KEDUA</strong> wajib membuka rekening pada Bank Mandiri.
        </NumberedClause>
        <NumberedClause number="5.">
          Apabila <strong>PIHAK KEDUA</strong> tidak membuka rekening pada Bank
          Mandiri, maka <strong>PIHAK PERTAMA</strong> berhak untuk menunda
          pembayaran upah <strong>PIHAK KEDUA</strong>.
        </NumberedClause>
        <NumberedClause number="6.">
          <strong>PIHAK PERTAMA</strong> memberikan tunjangan kesehatan kepada
          <strong>PIHAK KEDUA</strong> sesuai dengan kebijakan yang ditetapkan
          dan berlaku pada <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="7.">
          Pajak Penghasilan <strong>PIHAK KEDUA</strong> ditanggung oleh
          <strong>PIHAK PERTAMA</strong>, dan dibayarkan setiap bulannya oleh
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="8.">
          Perhitungan upah untuk <strong>PIHAK KEDUA</strong> oleh
          <strong>PIHAK PERTAMA</strong> dilakukan dengan syarat dan ketentuan
          sebagai berikut:
        </NumberedClause>
        <AlphaClause label="a.">
          Setelah <strong>PIHAK KEDUA</strong> menandatangani
          <strong>PERJANJIAN</strong> dan bekerja efektif pada tanggal yang
          ditentukan dalam <strong>PERJANJIAN</strong>.
        </AlphaClause>
        <AlphaClause label="b.">
          Apabila <strong>PIHAK KEDUA</strong> mulai bekerja pada periode
          tanggal 1 (satu) sampai dengan tanggal 15 (lima belas) bulan berjalan,
          maka upah akan dibayarkan <strong>PIHAK PERTAMA</strong> kepada
          <strong>PIHAK KEDUA</strong> pada bulan yang sama.
        </AlphaClause>
        <AlphaClause label="c.">
          Apabila <strong>PIHAK KEDUA</strong> mulai bekerja pada periode
          setelah tanggal 1 (satu) bulan berjalan sampai dengan tanggal 15 (lima
          belas) bulan berjalan, maka upah akan dibayarkan
          <strong>PIHAK PERTAMA</strong> kepada <strong>PIHAK KEDUA</strong>
          secara proporsional pada bulan yang sama.
        </AlphaClause>
        <AlphaClause label="d.">
          Apabila <strong>PIHAK KEDUA</strong> mulai bekerja setelah tanggal 15
          (lima belas) bulan berjalan, maka upah dibayarkan
          <strong>PIHAK PERTAMA</strong> kepada <strong>PIHAK KEDUA</strong>
          pada bulan berikutnya.
        </AlphaClause>
      </main>

      <LetterPageFooter :letter-number="field('currentLetterNo')" page="2" />
    </article>

    <!-- HALAMAN 3 -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <NumberedClause number="9.">
          Iuran Badan Penyelenggara Jaminan Sosial (BPJS) diambil dari iuran
          <strong>PIHAK PERTAMA</strong> dan <strong>PIHAK KEDUA</strong>
          berdasarkan upah (gaji pokok dan tunjangan tetap) dengan rincian
          sebagai berikut:
        </NumberedClause>

        <div class="bpjs-item">
          <span class="clause-marker">a.</span>
          <table class="bpjs-table">
            <thead>
              <tr>
                <th>BPJS KETENAGAKERJAAN</th>
                <th>Iuran<br />PIHAK PERTAMA</th>
                <th>Iuran<br />PIHAK KEDUA</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1. Jaminan Kecelakaan Kerja</td>
                <td>{{ percentage('jkk') }}</td>
                <td>-</td>
              </tr>
              <tr>
                <td>2. Jaminan Kematian</td>
                <td>{{ percentage('jkm') }}</td>
                <td>-</td>
              </tr>
              <tr>
                <td>3. Jaminan Hari Tua</td>
                <td>{{ percentage('jhtCom') }}</td>
                <td>{{ percentage('jhtEmp') }}</td>
              </tr>
              <tr>
                <td>4. Jaminan Pensiun</td>
                <td>{{ percentage('jpCom') }}</td>
                <td>{{ percentage('jpEmp') }}</td>
              </tr>
              <tr>
                <td><strong>Jumlah</strong></td>
                <td>
                  <strong>{{ percentage('totalBpjsCom') }}</strong>
                </td>
                <td>
                  <strong>{{ percentage('totalBpjsEmp') }}</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="bpjs-item">
          <span class="clause-marker">b.</span>
          <table class="bpjs-table">
            <thead>
              <tr>
                <th>BPJS KESEHATAN</th>
                <th>Iuran<br />PIHAK PERTAMA</th>
                <th>Iuran<br />PIHAK KEDUA</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  Jaminan Kesehatan (<em>Cover</em> Pasangan + Maks. 3 orang
                  anak)
                </td>
                <td>{{ percentage('jkCom') }}</td>
                <td>{{ percentage('jkEmp') }}</td>
              </tr>
              <tr>
                <td><strong>Jumlah</strong></td>
                <td>
                  <strong>{{ percentage('jkCom') }}</strong>
                </td>
                <td>
                  <strong>{{ percentage('jkEmp') }}</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Pasal 3<br />TUGAS DAN KEWAJIBAN</h3>
        <NumberedClause number="1.">
          <strong>PIHAK PERTAMA</strong> yang diwakilkan oleh Atasan langsung
          <strong>PIHAK KEDUA</strong> akan memberikan uraian tugas, kewajiban
          dan tanggung jawab <strong>PIHAK KEDUA</strong> sesuai ketentuan dalam
          Pasal 1 ayat (1) <strong>PERJANJIAN</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          <strong>PIHAK KEDUA</strong> wajib mematuhi Peraturan Perusahaan,
          kebijakan dan ketentuan lain yang berlaku dan wajib menjaga nama baik
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="3.">
          Selama masa <strong>PERJANJIAN</strong> atau selama hubungan kerja
          antara <strong>PARA PIHAK</strong> masih berlangsung,
          <strong>PIHAK KEDUA</strong> dilarang terikat hubungan kerja dengan
          perusahaan lain dan/atau menjalankan kegiatan yang sejenis.
        </NumberedClause>
        <NumberedClause number="4.">
          Selama berlakunya <strong>PERJANJIAN</strong> ini maupun setelah
          berakhirnya <strong>PERJANJIAN</strong> ini,
          <strong>PIHAK KEDUA</strong> wajib menjaga kerahasiaan data, dokumen
          atau informasi milik <strong>PIHAK PERTAMA</strong> dan
          <strong>PIHAK KEDUA</strong> dilarang memberitahukannya kepada
          siapapun juga tanpa persetujuan tertulis dari
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>

        <h3>Pasal 4<br />WAKTU KERJA DAN ISTIRAHAT</h3>
        <NumberedClause number="1.">
          Hari kerja yang berlaku di <strong>PIHAK PERTAMA</strong> adalah 5
          (lima) hari kerja dari Senin sampai dengan Jumat untuk Karyawan di
          Kantor Pusat dan Kantor Wilayah sedangkan 6 (enam) hari kerja dari
          Senin sampai dengan Sabtu untuk Karyawan di Kantor Cabang.
        </NumberedClause>
        <NumberedClause number="2.">Jam kerja:</NumberedClause>
        <div class="schedule">
          <strong>Kantor Pusat dan Kantor Wilayah:</strong>
          <dl class="schedule-list">
            <dt>Senin s/d. Jum’at</dt>
            <dd>Pukul 08.30 – Pukul 17.30 waktu setempat</dd>

            <dt></dt>
            <dd class="no-colon">
              (Istirahat Pukul 12.00 – 13.00 waktu setempat)
            </dd>
          </dl>

          <strong>Kantor Cabang:</strong>
          <dl class="schedule-list">
            <dt>Senin s/d. Jum’at</dt>
            <dd>Pukul 08.30 – Pukul 16.30 waktu setempat</dd>

            <dt>Sabtu</dt>
            <dd>Pukul 08.30 – Pukul 14.30 waktu setempat</dd>

            <dt></dt>
            <dd class="no-colon">
              (Istirahat Pukul 12.00 – 13.00 waktu setempat)
            </dd>
          </dl>
        </div>
      </main>

      <LetterPageFooter :letter-number="field('currentLetterNo')" page="3" />
    </article>

    <!-- HALAMAN 4 -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <NumberedClause number="3.">
          <strong>PIHAK PERTAMA</strong> berhak menugaskan
          <strong>PIHAK KEDUA</strong> untuk bekerja lembur di luar jam kerja
          atau hari kerja apabila diperlukan sesuai dengan kebutuhan
          <strong>PIHAK PERTAMA</strong> dengan mengacu pada ketentuan Peraturan
          Perusahaan.
        </NumberedClause>

        <h3>Pasal 5<br />EVALUASI KERJA</h3>
        <NumberedClause number="1.">
          <strong>PIHAK PERTAMA</strong> melakukan evaluasi kerja terhadap
          kinerja <strong>PIHAK KEDUA</strong> setelah
          <strong>PIHAK KEDUA</strong> bekerja selama masa percobaan
          {{ field('period') }} ({{ field('terbilang') }}) bulan sejak tanggal
          <strong>PERJANJIAN</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          Evaluasi kerja yang dilakukan <strong>PIHAK PERTAMA</strong> terhadap
          <strong>PIHAK KEDUA</strong> berdasarkan standar kinerja yang
          dituangkan melalui <em>Key Performance Indicators</em> atau ukuran
          keberhasilan yang ditetapkan oleh <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="3.">
          <strong>PIHAK PERTAMA</strong> berhak mengakhiri
          <strong>PERJANJIAN</strong> ini apabila hasil evaluasi kerja
          <strong>PIHAK KEDUA</strong> tidak memenuhi standar kinerja yang
          ditetapkan <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>

        <h3>Pasal 6<br />CUTI TAHUNAN</h3>
        <NumberedClause number="1.">
          <strong>PIHAK KEDUA</strong> berhak atas cuti tahunan selama 14 (empat
          belas) hari kerja setelah bekerja selama 12 (dua belas) bulan
          berturut-turut.
        </NumberedClause>
        <NumberedClause number="2.">
          <strong>PIHAK KEDUA</strong> dapat menggunakan cuti tahunan setelah
          mendapat persetujuan atasannya yang bertindak atas nama
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>

        <h3>Pasal 7<br />PEMUTUSAN HUBUNGAN KERJA</h3>
        <NumberedClause number="1.">
          Pemutusan hubungan kerja terjadi karena sebab-sebab sebagai berikut:
        </NumberedClause>
        <AlphaClause label="a.">
          <strong>PIHAK KEDUA</strong> mengajukan permintaan pengunduran diri,
          secara tertulis atas kemauan sendiri tanpa ada indikasi adanya
          tekanan/intimidasi dari <strong>PIHAK PERTAMA</strong>. Permintaan
          pengunduran diri secara tertulis oleh <strong>PIHAK KEDUA</strong>
          dilakukan sekurang-kurangnya 30 (tiga puluh) hari kalender sebelum
          tanggal pengunduran diri yang dikehendakinya.
        </AlphaClause>
        <AlphaClause label="b.">
          <strong>PIHAK KEDUA</strong> mencapai usia pensiun sesuai dengan
          ketentuan dalam Peraturan Perusahaan atau sesuai peraturan
          perundang-undangan yang berlaku.
        </AlphaClause>
        <AlphaClause label="c.">
          <strong>PIHAK KEDUA</strong> meninggal dunia.
        </AlphaClause>
        <AlphaClause label="d.">
          <strong>PIHAK KEDUA</strong> tidak memenuhi standar kinerja
          sebagaimana diatur dalam Pasal 5 ayat (3).
        </AlphaClause>
        <AlphaClause label="e.">
          <strong>PIHAK KEDUA</strong> tidak masuk kerja selama 5 (lima) hari
          kerja berturut-turut tanpa pemberitahuan tertulis dan/atau tanpa
          alasan yang dapat diterima dan telah dilakukan pemanggilan sebanyak 2
          (dua) kali oleh <strong>PIHAK PERTAMA</strong>.
        </AlphaClause>
        <NumberedClause number="2.">
          <strong>PIHAK PERTAMA</strong> berhak melakukan pemutusan hubungan
          kerja sesuai dengan peraturan yang berlaku terhadap
          <strong>PIHAK KEDUA</strong>, apabila <strong>PIHAK KEDUA</strong>
          melakukan pelanggaran berat yang diatur dalam Peraturan Perusahaan
          atau melanggar ketentuan perundang-undangan yang berlaku.
        </NumberedClause>
        <NumberedClause number="3.">
          <strong>PIHAK PERTAMA</strong> berhak melakukan pemutusan hubungan
          kerja kepada <strong>PIHAK KEDUA</strong> yang akan dibuat dalam suatu
          surat tertulis minimal 30 (tiga puluh) hari kalender sebelum tanggal
          yang dikehendaki, apabila <strong>PIHAK KEDUA</strong> masih dalam
          masa percobaan dan <strong>PIHAK PERTAMA</strong> menilai
          <strong>PIHAK KEDUA</strong> tidak mampu menjalankan tugas dan
          kewajibannya.
        </NumberedClause>
        <NumberedClause number="4.">
          Apabila terjadi kejadian yang disebutkan dalam ayat (2) dan ayat (3)
          Pasal ini, <strong>PIHAK PERTAMA</strong> tidak berkewajiban untuk
          memberikan ganti rugi dan atau pesangon dan atau dalam bentuk apapun
          kepada <strong>PIHAK KEDUA</strong>.
        </NumberedClause>
      </main>

      <LetterPageFooter :letter-number="field('currentLetterNo')" page="4" />
    </article>

    <!-- HALAMAN 5 -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <h3>
          Pasal 8<br />KEWAJIBAN PIHAK KEDUA SETELAH BERAKHIRNYA PERJANJIAN
        </h3>
        <p>
          <strong>PIHAK KEDUA</strong> bersedia untuk memberikan bantuan yang
          wajar kepada <strong>PIHAK PERTAMA</strong> setelah
          <strong>PERJANJIAN</strong> ini berakhir yang berhubungan langsung
          dengan tugas dan kewajiban <strong>PIHAK KEDUA</strong> selama
          berlakunya Perjanjian, termasuk tetapi tidak terbatas pada memberikan
          pernyataan atau keterangan di pengadilan dan atau instansi pemerintah
          yang terkait.
        </p>

        <h3>Pasal 9<br />PENUTUP</h3>
        <NumberedClause number="1.">
          Segala hal yang berkaitan dengan pengaturan hubungan kerja antara
          <strong>PIHAK PERTAMA</strong> dan <strong>PIHAK KEDUA</strong> yang
          belum tercantum di dalam <strong>PERJANJIAN</strong> ini maka diatur
          lebih lanjut pada Peraturan Perusahaan, Peraturan Internal Perusahaan,
          Surat Keputusan Direksi, dan/atau Peraturan Perundang-undangan yang
          berlaku di Negara Republik Indonesia.
        </NumberedClause>
        <NumberedClause number="2.">
          Apabila terjadi perselisihan, maka <strong>PARA PIHAK</strong>
          sepakat menyelesaikannya secara musyawarah untuk mufakat.
        </NumberedClause>
        <NumberedClause number="3.">
          Apabila sebagian dari ketentuan-ketentuan dalam
          <strong>PERJANJIAN</strong> ini bertentangan dengan peraturan
          perundang-undangan yang berlaku atau tidak dapat dilaksanakan karena
          ketentuan hukum dan peraturan perundang-undangan, maka hal ini tidak
          mempengaruhi keabsahan dan pelaksanaan dari ketentuan-ketentuan lain
          dalam <strong>PERJANJIAN</strong>.
        </NumberedClause>
        <p>
          Demikian <strong>PERJANJIAN</strong> ini dibuat dalam rangkap 2 (dua),
          masing-masing bermaterai cukup dan mempunyai kekuatan hukum yang sama
          di antara <strong>PARA PIHAK</strong>.
        </p>

        <div class="signature-grid">
          <div>
            <strong>PIHAK PERTAMA,</strong>
            <strong class="signature-name">{{ pihakPertamaSignerName }}</strong>
            <em>{{ pihakPertamaSignerPosition }}</em>
          </div>
          <div>
            <strong>PIHAK KEDUA,</strong>
            <strong class="signature-name">{{ field('namaKaryawan') }}</strong>
          </div>
        </div>
      </main>

      <LetterPageFooter :letter-number="field('currentLetterNo')" page="5" />
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, h } from 'vue';

import rahasiaLogo from '@/assets/Rahasia.png';
import { useDateFormat } from '@/composables/useDateFormat';
import { useLetterCompanyInfo } from '@/composables/useLetterCompanyInfo';

interface SalaryItem {
  element: string;
  values: string;
}

const props = defineProps<{
  fields: Record<string, unknown>;
}>();

const fieldsRef = computed(() => (props.fields || {}) as Record<string, any>);
const { companyName, companyNameUpper, companyAddress } =
  useLetterCompanyInfo(fieldsRef);

const salaryItems = computed<SalaryItem[]>(() => {
  const rows = props.fields.salaryList;
  if (!Array.isArray(rows)) return [];

  return rows.filter(isRecord).map((row) => ({
    element: row.element == null ? '-' : String(row.element),
    values: formatMoney(row.values),
  }));
});

const pihakPertamaSignerName = computed(() => {
  const signer = field('ttdPihakPertamaName');
  return signer !== '-' ? signer : field('picName');
});

const pihakPertamaSignerPosition = computed(() => {
  const position = field('ttdPihakPertamaPosition');
  return position !== '-' ? position : field('jabatan');
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function field(key: string): string {
  const value = props.fields[key];
  return value == null || value === '' ? '-' : String(value);
}

function formatMoney(value: unknown): string {
  if (value == null || value === '') return '-';
  const amount = Number(value);
  return Number.isFinite(amount)
    ? new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(
        amount
      )
    : String(value);
}

function percentage(key: string): string {
  const value = props.fields[key];
  return value == null || value === '' ? '-' : `${String(value)}%`;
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

const AlphaClause = defineComponent({
  props: {
    label: { type: String, required: true },
  },
  setup(componentProps, { slots }) {
    return () =>
      h('div', { class: 'alpha-clause' }, [
        h('span', { class: 'clause-marker' }, componentProps.label),
        h('div', { class: 'clause-content' }, slots.default?.()),
      ]);
  },
});

const LetterPageFooter = defineComponent({
  props: {
    letterNumber: { type: String, required: true },
    page: { type: String, required: true },
  },
  setup(componentProps) {
    return () =>
      h('footer', { class: 'letter-footer' }, [
        h('div', { class: 'page-number' }, [
          h('span', `Perjanjian Kerja : ${componentProps.letterNumber}`),
          h('span', `Hal. ${componentProps.page} dari 5`),
        ]),
        h('span', { class: 'printed-by' }, 'Printed by HC EAZY'),
      ]);
  },
});

function formatDate(value: string): string {
  if (!value || value === '-') return '-';

  return useDateFormat(value, 'DD MMM YYYY');
}
</script>

<style scoped>
@page {
  size: A4 portrait;
  margin: 0;
}

.pkwtt-document {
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

.party-details,
.identity-details {
  display: grid;
  grid-template-columns: 48mm 1fr;
  margin: 2mm 0 3mm 8mm;
}

.party-details dt,
.identity-details dt {
  font-weight: 400;
}

.party-details dd,
.identity-details dd {
  margin: 0;
}

.party-details dd::before,
.identity-details dd::before {
  content: ': ';
}

.identity-details {
  grid-template-columns: 48mm 1fr;
  width: 100%;
  margin: 0;
}

.indented {
  margin-left: 9mm !important;
}

.letter-body :deep(.numbered-clause),
.letter-body :deep(.alpha-clause) {
  display: grid;
  grid-template-columns: 8mm 1fr;
  gap: 1mm;
  margin: 0 0 2.5mm;
  text-align: justify;
}

.letter-body :deep(.alpha-clause) {
  grid-template-columns: 8mm 1fr;
  margin-left: 8mm;
  margin-bottom: 1.5mm;
}

.letter-body :deep(.clause-marker) {
  white-space: nowrap;
}

.letter-body :deep(.clause-content) {
  min-width: 0;
}

.schedule {
  margin: 1mm 0 3mm 10mm;
}

.schedule p {
  margin: 1mm 0;
}

.schedule strong:not(:first-child) {
  display: block;
  margin-top: 3mm;
}

.schedule-list {
  display: grid;
  grid-template-columns: 32mm 1fr;
  margin: 1mm 0;
}

.schedule-list dt,
.schedule-list dd {
  margin: 0.5mm 0;
}

.schedule-list dd::before {
  content: ': ';
}

.schedule-list dd.no-colon::before {
  content: ' ';
  white-space: pre;
}

.bpjs-item {
  display: grid;
  grid-template-columns: 8mm 1fr;
  gap: 1mm;
  margin: 2mm 0 3mm 8mm;
  align-items: start;
}

.bpjs-table {
  margin: 0;
  border-collapse: collapse;
  font-size: 9pt;
}

.salary-table {
  width: 50%;
  margin: 3mm auto !important;
  border-collapse: collapse;
  font-size: 9pt;
}

.salary-table th,
.salary-table td,
.bpjs-table th,
.bpjs-table td {
  border: 1px solid #111;
  padding: 1.2mm 1.5mm;
}

.salary-table th,
.bpjs-table th {
  text-align: center;
}

.salary-table .amount {
  text-align: right;
  white-space: nowrap;
}

.bpjs-table {
  width: 94%;
}

.bpjs-table th:first-child,
.bpjs-table td:first-child {
  width: 58%;
}

.bpjs-table th:nth-child(2),
.bpjs-table td:nth-child(2),
.bpjs-table th:nth-child(3),
.bpjs-table td:nth-child(3) {
  width: 21%;
  text-align: center;
}

.health-table {
  width: 90%;
  margin-bottom: 4mm;
}

.signature-grid {
  display: grid;
  grid-template-columns: 1fr 0.5fr;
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

  .pkwtt-document {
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
