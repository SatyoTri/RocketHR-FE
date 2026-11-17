<script setup lang="ts">
import { computed } from 'vue';
import rahasiaLogo from '@/assets/mtf-logo 1.png'; // sesuaikan path asset stamp RAHASIA

interface SalaryItem {
  element?: string;
  Element?: string;
  values?: number | string;
  Values?: number | string;
}

const props = defineProps<{
  fields: Record<string, any>;
}>();

const f = computed(() => props.fields || {});

const salaryList = computed<SalaryItem[]>(() => {
  return Array.isArray(f.value.salaryList) ? f.value.salaryList : [];
});

function formatCurrency(val: number | string | undefined | null): string {
  if (val === null || val === undefined || val === '') return '0';
  const num =
    typeof val === 'number' ? val : Number(String(val).replace(/,/g, ''));
  if (Number.isNaN(num)) return String(val);
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(
    num
  );
}

function display(val: unknown, fallback = '............'): string {
  if (val === null || val === undefined || val === '' || val === 'null')
    return fallback;
  return String(val);
}
</script>

<template>
  <div class="pkwtt-mt-preview-wrapper">
    <!-- ==================== HALAMAN 1 ==================== -->
    <section class="a4-sheet">
      <div class="stamp-header">
        <img :src="rahasiaLogo" alt="RAHASIA" class="rahasia-img" />
      </div>

      <div class="page-1-body doc-font">
        <div class="doc-title-block">
          <div class="doc-title">
            <strong>PERJANJIAN KERJA WAKTU TIDAK TERTENTU</strong>
          </div>
          <div class="doc-number">
            <strong>No. {{ display(f.currentLetterNo, '-') }}</strong>
          </div>
        </div>

        <p class="intro-paragraph">
          <strong>PERJANJIAN KERJA WAKTU TIDAK TERTENTU</strong> (untuk
          selanjutnya disebut <strong>”PERJANJIAN”</strong>) ditandatangani pada
          hari ini tanggal {{ display(f.letterDate) }}, oleh dan antara:
        </p>

        <!-- PIHAK PERTAMA -->
        <table class="party-table">
          <tbody>
            <tr>
              <td class="roman-col">I</td>
              <td class="justify-text">
                <strong>PT. MANDIRI TUNAS FINANCE</strong>, suatu Perseroan
                Terbatas yang didirikan berdasarkan hukum Negara Republik
                Indonesia, berkedudukan di Jakarta, Graha Mandiri Lantai 3A,
                Jalan Imam Bonjol No.61, Kelurahan Menteng, Kecamatan Menteng,
                Jakarta Pusat (selanjutnya disebut
                <strong>“Perusahaan”</strong>), dalam hal ini diwakili oleh:
              </td>
            </tr>
          </tbody>
        </table>

        <table class="pic-table">
          <tbody>
            <tr>
              <td class="pic-label">Nama</td>
              <td class="colon-col">:</td>
              <td>{{ display(f.picName, '-') }}</td>
            </tr>
            <tr>
              <td class="pic-label">Jabatan</td>
              <td class="colon-col">:</td>
              <td>{{ display(f.jabatan, '-') }}</td>
            </tr>
          </tbody>
        </table>

        <p class="kuasa-paragraph">
          Berdasarkan Surat Kuasa dari {{ display(f.suratKuasaName) }}, dengan
          nomor {{ display(f.letterNoKuasa) }} per tanggal
          {{ display(f.letterTglKuasa) }} oleh karena itu berhak bertindak untuk
          dan atas nama <strong>PERUSAHAAN</strong>, untuk selanjutnya disebut
          "<strong>PIHAK PERTAMA</strong>".
        </p>

        <!-- PIHAK KEDUA -->
        <table class="party-table mt-8">
          <tbody>
            <tr>
              <td class="roman-col">II</td>
              <td class="emp-label">Nama</td>
              <td class="colon-col">:</td>
              <td>
                <strong>{{ display(f.namaKaryawan, '-') }}</strong>
              </td>
            </tr>
            <tr>
              <td></td>
              <td class="emp-label">Tanggal</td>
              <td class="colon-col">:</td>
              <td>
                <strong>{{ display(f.ttl, '-') }}</strong>
              </td>
            </tr>
            <tr>
              <td></td>
              <td class="emp-label">Jenis Kelamin</td>
              <td class="colon-col">:</td>
              <td>
                <strong>{{ display(f.gender, '-') }}</strong>
              </td>
            </tr>
            <tr>
              <td></td>
              <td class="emp-label">No. Induk Kependudukan</td>
              <td class="colon-col">:</td>
              <td>
                <strong>{{ display(f.ktp, '-') }}</strong>
              </td>
            </tr>
            <tr>
              <td></td>
              <td class="emp-label top-align">Alamat</td>
              <td class="colon-col top-align">:</td>
              <td>
                <strong>{{ display(f.address, '-') }}</strong>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="pihak-kedua-closing">
          <div class="indent-pihak">
            Selanjutnya disebut <strong>”PIHAK KEDUA”</strong>
          </div>
          <div class="mt-6">
            <strong>PIHAK PERTAMA</strong> dan
            <strong>PIHAK KEDUA</strong> untuk selanjutnya secara bersama-sama
            disebut <strong>“PARA PIHAK”.</strong>
          </div>
          <div class="mt-6">
            <strong>PARA PIHAK</strong> dalam hal ini setuju dan sepakat untuk
            terikat dalam <strong>PERJANJIAN</strong> dengan syarat-syarat dan
            ketentuan sebagai berikut:
          </div>
        </div>

        <!-- PASAL 1 -->
        <div class="pasal-header">
          <div><strong>Pasal 1</strong></div>
          <div><strong>PENUNJUKAN DAN PENUGASAN</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> dengan ini menunjuk dan
                menugaskan <strong>PIHAK KEDUA</strong> untuk bekerja di
                <strong>PIHAK PERTAMA</strong> sebagai
                <strong>{{ display(f.jobTitles, '-') }}</strong> dengan Job
                Grade <strong>{{ display(f.jobGrade, '-') }}</strong> pada unit
                kerja <strong>{{ display(f.unitKerja, '-') }}</strong> dan
                berkedudukan di
                <strong>{{ display(f.workLocationEmp, '-') }}.</strong>
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                Penetapan ini terhitung sejak tanggal
                <strong>{{ display(f.startDateStr, '-') }}</strong> dimana
                sebelumnya <strong>PIHAK KEDUA</strong> telah mengikuti Program
                Pendidikan Management Trainee sejak tanggal
                <strong>{{ display(f.endDateStr, '-') }}.</strong>
              </td>
            </tr>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                Homebased <strong>PIHAK KEDUA</strong> adalah
                <strong>{{ display(f.homebase, '-') }}.</strong>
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
                Perjanjian Kerja : {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 1 dari 6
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
        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">4.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> berhak menugaskan
                <strong>PIHAK KEDUA</strong> untuk sementara waktu maupun tetap
                di seluruh kantor cabang <strong>PIHAK PERTAMA</strong> yang
                akan diatur kemudian melalui surat keputusan tersendiri.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">5.</td>
              <td class="justify-text">
                Selama jam kerja <strong>PIHAK KEDUA</strong> bersedia
                menjalankan kewajiban dan tugas yang telah ditetapkan atasannya
                yang bertindak atas nama <strong>PIHAK PERTAMA</strong>, dengan
                tetap memperhatikan peraturan perusahaan dan peraturan
                perundang-undangan yang berlaku.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 2 -->
        <div class="pasal-header">
          <div><strong>Pasal 2</strong></div>
          <div><strong>PENGUPAHAN</strong></div>
        </div>

        <p class="section-lead">
          Selama dipekerjakan oleh <strong>PIHAK PERTAMA</strong>,
          <strong>PIHAK KEDUA</strong> akan mendapatkan imbalan dengan perincian
          sebagai berikut :
        </p>

        <div class="salary-table-wrap">
          <table class="bordered-table salary-table">
            <thead>
              <tr>
                <th class="text-center">Perincian</th>
                <th class="text-center" colspan="2">Jumlah ( Rp )</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, idx) in salaryList" :key="idx">
                <td>{{ item.element || item.Element }}</td>
                <td class="text-right amount-cell">
                  {{ formatCurrency(item.values ?? item.Values) }},-
                </td>
                <td>/bulan</td>
              </tr>
              <tr v-if="salaryList.length === 0">
                <td colspan="3" class="text-center">-</td>
              </tr>
            </tbody>
          </table>
        </div>

        <table class="ayat-table mt-12">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Pembayaran upah oleh <strong>PIHAK PERTAMA</strong> dilakukan
                dengan cara transfer ke rekening <strong>PIHAK KEDUA</strong> di
                Bank Mandiri.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> wajib membuka rekening pada Bank
                Mandiri.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                Apabila <strong>PIHAK KEDUA</strong> tidak membuka rekening pada
                Bank Mandiri, maka <strong>PIHAK PERTAMA</strong> berhak menahan
                upah <strong>PIHAK KEDUA.</strong>
              </td>
            </tr>
            <tr>
              <td class="ayat-no">4.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> memberikan tunjangan kesehatan
                kepada <strong>PIHAK KEDUA</strong> sesuai dengan kebijakan yang
                ditetapkan dan berlaku pada <strong>PIHAK PERTAMA.</strong>
              </td>
            </tr>
            <tr>
              <td class="ayat-no">5.</td>
              <td class="justify-text">
                Pajak Penghasilan <strong>PIHAK KEDUA</strong> ditanggung oleh
                <strong>PIHAK PERTAMA</strong>, dan dibayarkan setiap bulannya
                oleh <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">6.</td>
              <td class="justify-text">
                Perhitungan upah untuk <strong>PIHAK KEDUA</strong> oleh
                <strong>PIHAK PERTAMA</strong> dilakukan dengan syarat dan
                ketentuan sebagai berikut :
                <table class="sub-ayat-table">
                  <tbody>
                    <tr>
                      <td class="sub-no">a.</td>
                      <td class="justify-text">
                        Setelah <strong>PIHAK KEDUA</strong> menandatangani
                        PERJANJIAN dan bekerja efektif pada tanggal yang
                        ditentukan dalam <strong>PERJANJIAN</strong>.
                      </td>
                    </tr>
                    <tr>
                      <td class="sub-no">b.</td>
                      <td class="justify-text">
                        Apabila <strong>PIHAK KEDUA</strong> mulai bekerja pada
                        periode tanggal 1 (satu) sampai dengan tanggal 15
                        (limabelas) bulan berjalan, maka upah akan dibayarkan
                        <strong>PIHAK PERTAMA</strong> kepada
                        <strong>PIHAK KEDUA</strong> pada bulan yang sama.
                      </td>
                    </tr>
                    <tr>
                      <td class="sub-no">c.</td>
                      <td class="justify-text">
                        Apabila <strong>PIHAK KEDUA</strong> mulai bekerja pada
                        periode setelah tanggal 1 (satu) bulan berjalan sampai
                        dengan tanggal 15 (lima belas) bulan berjalan, maka upah
                        akan dibayarkan <strong>PIHAK PERTAMA</strong> kepada
                        <strong>PIHAK KEDUA</strong> secara proporsional pada
                        bulan yang sama.
                      </td>
                    </tr>
                    <tr>
                      <td class="sub-no">d.</td>
                      <td class="justify-text">
                        Apabila <strong>PIHAK KEDUA</strong> mulai bekerja
                        setelah tanggal 15 (lima belas) bulan berjalan, maka
                        upah bulan berjalan akan dibayarkan
                        <strong>PIHAK PERTAMA</strong> kepada
                        <strong>PIHAK KEDUA</strong> secara proporsional
                        bersamaan dengan pembayaran upah pada bulan berikutnya.
                      </td>
                    </tr>
                  </tbody>
                </table>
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
                Perjanjian Kerja : {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 2 dari 6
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
        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">7.</td>
              <td class="justify-text">
                Iuran Badan Penyelenggara Jaminan Sosial (BPJS) diambil dari
                iuran
                <strong>PIHAK PERTAMA</strong> dan
                <strong>PIHAK KEDUA</strong> berdasarkan upah (gaji pokok dan
                tunjangan tetap) dengan rincian sebagai berikut:

                <!-- 7.a BPJS KETENAGAKERJAAN -->
                <div class="bpjs-block">
                  <div class="bpjs-alpha">a.</div>
                  <table class="bordered-table bpjs-table">
                    <thead>
                      <tr>
                        <th style="width: 235px">BPJS KETENAGAKERJAAN</th>
                        <th class="text-center" style="width: 150px">
                          Iuran Pihak Pertama
                        </th>
                        <th class="text-center" style="width: 150px">
                          Iuran Pihak Kedua
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1. Jaminan Kecelakaan kerja</td>
                        <td class="text-center">{{ display(f.jkk, '0') }}%</td>
                        <td class="text-center">-</td>
                      </tr>
                      <tr>
                        <td>2. Jaminan Kematian</td>
                        <td class="text-center">{{ display(f.jkm, '0') }}%</td>
                        <td class="text-center">-</td>
                      </tr>
                      <tr>
                        <td>3. Jaminan Hari Tua</td>
                        <td class="text-center">
                          {{ display(f.jhtCom, '0') }}%
                        </td>
                        <td class="text-center">
                          {{ display(f.jhtEmp, '0') }}%
                        </td>
                      </tr>
                      <tr>
                        <td>4. Jaminan Pensiun</td>
                        <td class="text-center">
                          {{ display(f.jpCom, '0') }}%
                        </td>
                        <td class="text-center">
                          {{ display(f.jpEmp, '0') }}%
                        </td>
                      </tr>
                      <tr>
                        <td><strong>Jumlah</strong></td>
                        <td class="text-center">
                          <strong>{{ display(f.totalBpjsCom, '0') }}%</strong>
                        </td>
                        <td class="text-center">
                          <strong>{{ display(f.totalBpjsEmp, '0') }}%</strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <!-- 7.b BPJS KESEHATAN -->
                <div class="bpjs-block mt-8">
                  <div class="bpjs-alpha">b.</div>
                  <table class="bordered-table bpjs-table">
                    <thead>
                      <tr>
                        <th style="width: 235px">BPJS KESEHATAN</th>
                        <th class="text-center" style="width: 150px">
                          Iuran Pihak Pertama
                        </th>
                        <th class="text-center" style="width: 150px">
                          Iuran Pihak Kedua
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Jaminan Kesehatan<br />
                          (Cover Pasangan + Maks 3 orang anak )
                        </td>
                        <td class="text-center">
                          {{ display(f.jkCom, '0') }}%
                        </td>
                        <td class="text-center">
                          {{ display(f.jkEmp, '0') }}%
                        </td>
                      </tr>
                      <tr>
                        <td><strong>Jumlah</strong></td>
                        <td class="text-center">
                          <strong>{{ display(f.jkCom, '0') }}%</strong>
                        </td>
                        <td class="text-center">
                          <strong>{{ display(f.jkEmp, '0') }}%</strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </td>
            </tr>
            <tr>
              <td class="ayat-no">8.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> berhak mendapatkan tunjangan
                lainnya sesuai dengan kebijakan yang ditetapkan dan berlaku pada
                <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 3 -->
        <div class="pasal-header">
          <div><strong>Pasal 3</strong></div>
          <div><strong>TUGAS DAN KEWAJIBAN</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> wajib menjaga nama baik
                <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                Selama masa <strong>PERJANJIAN</strong> atau selama hubungan
                kerja antara <strong>PARA PIHAK</strong> masih berlangsung,
                <strong>PIHAK KEDUA</strong> dilarang mengikat hubungan kerja
                dengan perusahaan lain dan/atau menjalankan kegiatan yang
                sejenis.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> yang diwakilkan oleh atasan
                langsung <strong>PIHAK KEDUA</strong> akan memberikan uraian
                tugas, kewajiban dan tanggung jawab
                <strong>PIHAK KEDUA</strong> sesuai ketentuan dalam Pasal I ayat
                1 <strong>PERJANJIAN</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">4.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> wajib mematuhi kebijakan dan
                Peraturan Perusahaan yang berlaku di tempat
                <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 4 -->
        <div class="pasal-header">
          <div><strong>Pasal 4</strong></div>
          <div><strong>WAKTU KERJA dan ISTIRAHAT</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Hari kerja yang berlaku di <strong>PIHAK PERTAMA</strong> adalah
                5 (lima) hari kerja dari Senin sampai dengan Jumat untuk
                karyawan di Kantor Pusat dan 6 (enam) hari kerja dari Senin
                sampai dengan Sabtu untuk karyawan di Kantor Cabang.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td>
                <div>Jam kerja <strong>PIHAK PERTAMA</strong> :</div>
                <div class="mt-6">
                  <strong>Kantor Pusat dan Kantor Wilayah :</strong>
                </div>
                <table class="schedule-table">
                  <tbody>
                    <tr>
                      <td class="sched-day">Senin s/d. Jum’at</td>
                      <td class="colon-col">:</td>
                      <td>Pukul 08.30 – Pukul 17.30 waktu daerah setempat</td>
                    </tr>
                    <tr>
                      <td class="sched-day">Istirahat</td>
                      <td class="colon-col">:</td>
                      <td>Pukul 12.00 – Pukul 13.00 waktu daerah setempat,</td>
                    </tr>
                  </tbody>
                </table>

                <div class="mt-8"><strong>Kantor Cabang :</strong></div>
                <table class="schedule-table">
                  <tbody>
                    <tr>
                      <td class="sched-day">Senin s/d. Jum’at</td>
                      <td class="colon-col">:</td>
                      <td>Pukul 08.30 – Pukul 16.30 waktu daerah setempat</td>
                    </tr>
                    <tr>
                      <td class="sched-day">Sabtu</td>
                      <td class="colon-col">:</td>
                      <td>Pukul 08.30 – Pukul 14.30 waktu daerah setempat</td>
                    </tr>
                    <tr>
                      <td class="sched-day">Istirahat</td>
                      <td class="colon-col">:</td>
                      <td>Pukul 12.00 – Pukul 13.00 waktu daerah setempat,</td>
                    </tr>
                  </tbody>
                </table>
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
                Perjanjian Kerja : {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 3 dari 6
              </td>
              <td class="paraf-sign"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ==================== HALAMAN 4 ==================== -->
    <section class="a4-sheet">
      <div class="stamp-header">
        <img :src="rahasiaLogo" alt="RAHASIA" class="rahasia-img" />
      </div>

      <div class="page-body doc-font">
        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> berhak menugaskan
                <strong>PIHAK KEDUA</strong> untuk bekerja lembur apabila
                diperlukan diluar jam atau hari kerja yang telah ditentukan.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">4.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> akan menyediakan form kerja
                lembur guna keperluan perhitungan lembur atas dasar ketentuan
                upah kerja lembur yang berlaku sesuai peraturan perusahaan.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 5 -->
        <div class="pasal-header">
          <div><strong>Pasal 5</strong></div>
          <div><strong>EVALUASI KINERJA</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Evaluasi kinerja yang dilakukan
                <strong>PIHAK PERTAMA</strong> terhadap
                <strong>PIHAK KEDUA</strong> berdasarkan standar kinerja yang
                dituangkan melalui <em>Key Performance Indicators</em> atau
                ukuran keberhasilan yang ditetapkan oleh
                <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> berhak mengakhiri
                <strong>PERJANJIAN</strong> ini apabila berdasarkan hasil
                evaluasi kinerja yang dilakukan
                <strong>PIHAK KEDUA</strong> tidak memenuhi standar kinerja yang
                ditetapkan <strong>PIHAK PERTAMA</strong>.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 6 -->
        <div class="pasal-header">
          <div><strong>Pasal 6</strong></div>
          <div><strong>IKATAN DINAS</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Ketentuan mengenai ikatan dinas tetap mengacu pada Surat
                Perjanjian Program Pendidikan
                <strong>No. {{ display(f.traineeNo, '-') }}</strong> yang telah
                disepakati <strong>PARA PIHAK</strong>.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> bersedia menjalani ikatan dinas dan
                berkewajiban untuk bekerja pada
                <strong>PIHAK PERTAMA</strong> secara berturut–turut tak
                terputus dengan tugas / jabatan yang ditetapkan oleh dan atau
                sesuai kebutuhan
                <strong
                  >PIHAK PERTAMA selama 24 (Dua Puluh Empat) Bulan,</strong
                >
                terhitung sejak penetapan tanggal perjanjian ini atau
                <strong>PIHAK KEDUA</strong> selesai mengikuti masa pendidikan.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                Dalam hal <strong>PIHAK KEDUA</strong> mengundurkan diri /
                mengakhiri masa Ikatan Dinas setelah masa pendidikan sebagaimana
                dimaksud dalam pasal 6 ayat 2 perjanjian ini dengan alasan
                apapun, maka <strong>PIHAK KEDUA</strong> berkewajiban untuk
                mengganti atau mengembalikan biaya pendidikan yang telah
                dibayarkan oleh <strong>PIHAK PERTAMA</strong> dengan
                perhitungan sebagai berikut:
                <div class="formula-box">
                  <div>
                    <span class="fraction-top">
                      <strong
                        >Sisa bulan masa ikatan dinas yang belum
                        diselesaikan</strong
                      >
                    </span>
                    <span class="fraction-mult">
                      <strong>&nbsp;&nbsp;x Rp 72.000.000,-</strong>
                    </span>
                  </div>
                  <div class="fraction-bottom">
                    <strong>Jumlah bulan masa ikatan dinas</strong>.
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td class="ayat-no">4.</td>
              <td class="justify-text">
                Penggantian biaya sebagaimana dimaksud dalam pasal 6 ayat 3,
                wajib dikembalikan secara penuh dan sekaligus oleh PIHAK KEDUA
                pada saat PIHAK KEDUA mengajukan permohonan pengunduran diri
                dari ikatan dinas selambat-lambatnya pada hari terakhir
                <strong>PIHAK KEDUA</strong> bekerja, ke rekening
                <strong>PIHAK PERTAMA</strong> dengan nomor sebagai berikut :
                <table class="bank-table">
                  <tbody>
                    <tr>
                      <td class="bank-label">Nama Bank</td>
                      <td class="colon-col">:</td>
                      <td><strong>Bank Mandiri</strong></td>
                    </tr>
                    <tr>
                      <td class="bank-label">Cabang</td>
                      <td class="colon-col">:</td>
                      <td><strong>Plaza Mandiri</strong></td>
                    </tr>
                    <tr>
                      <td class="bank-label">No. Rekening</td>
                      <td class="colon-col">:</td>
                      <td><strong>070-0001165104</strong></td>
                    </tr>
                    <tr>
                      <td class="bank-label">Atas Nama</td>
                      <td class="colon-col">:</td>
                      <td><strong>PT Mandiri Tunas Finance</strong></td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 7 -->
        <div class="pasal-header">
          <div><strong>Pasal 7</strong></div>
          <div><strong>CUTI TAHUNAN</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> berhak atas cuti tahunan selama 14
                (empat belas) hari kerja setelah bekerja selama 12 (dua belas)
                bulan berturut - turut.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                <strong>PIHAK KEDUA</strong> dapat menggunakan cuti tahunan
                setelah mendapat persetujuan atasannya yang bertindak atas nama
                <strong>PIHAK PERTAMA</strong>.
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
                Perjanjian Kerja : {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 4 dari 6
              </td>
              <td class="paraf-sign"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ==================== HALAMAN 5 ==================== -->
    <section class="a4-sheet">
      <div class="stamp-header">
        <img :src="rahasiaLogo" alt="RAHASIA" class="rahasia-img" />
      </div>

      <div class="page-body doc-font">
        <!-- PASAL 8 -->
        <div class="pasal-header">
          <div><strong>Pasal 8</strong></div>
          <div><strong>PEMUTUSAN HUBUNGAN KERJA</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Pemutusan hubungan kerja terjadi karena sebab - sebab sebagai
                berikut :
                <table class="sub-ayat-table">
                  <tbody>
                    <tr>
                      <td class="sub-no">a.</td>
                      <td class="justify-text">
                        <strong>PIHAK KEDUA</strong> mengajukan permintaan
                        pengunduran diri, secara tertulis atas kemauan sendiri
                        tanpa ada tekanan/intimidasi dari
                        <strong>PIHAK PERTAMA</strong>. Permintaan pengunduran
                        diri secara tertulis oleh
                        <strong>PIHAK KEDUA</strong> dilakukan
                        sekurang-kurangnya 30 (tiga puluh) hari kalender sebelum
                        tanggal pengunduran diri yang dikehendakinya.
                      </td>
                    </tr>
                    <tr>
                      <td class="sub-no">b.</td>
                      <td class="justify-text">
                        <strong>PIHAK KEDUA</strong> mencapai usia pensiun
                        sesuai dengan ketentuan dalam Peraturan Perusahaan atau
                        sesuai peraturan perundang - undangan yang berlaku.
                      </td>
                    </tr>
                    <tr>
                      <td class="sub-no">c.</td>
                      <td class="justify-text">
                        <strong>PIHAK KEDUA</strong> meninggal dunia.
                      </td>
                    </tr>
                    <tr>
                      <td class="sub-no">d.</td>
                      <td class="justify-text">
                        Apabila terjadi kejadian sebagaimana diatur dalam Pasal
                        5 ayat 2.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> berhak melakukan pemutusan
                hubungan kerja sesuai dengan peraturan yang berlaku terhadap
                <strong>PIHAK KEDUA</strong>, apabila
                <strong>PIHAK KEDUA</strong> melakukan pelanggaran berat yang
                diatur dalam Peraturan Perusahaan atau melanggar ketentuan
                perundangan-undangan yang berlaku.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                <strong>PIHAK PERTAMA</strong> berhak melakukan pemutusan
                hubungan kerja kepada <strong>PIHAK KEDUA</strong> yang akan
                dibuat dalam suatu surat tertulis minimal 30 (tiga puluh) hari
                kalender sebelum tanggal yang dikehendaki, apabila
                <strong>PIHAK PERTAMA</strong> menilai
                <strong>PIHAK KEDUA</strong> tidak mampu menjalankan tugas dan
                kewajibannya.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">4.</td>
              <td class="justify-text">
                Apabila terjadi pemutusan hubungan kerja dengan kondisi sesuai
                ayat 1a Pasal ini, maka <strong>PIHAK KEDUA</strong> wajib
                menyelesaikan kewajibannya sesuai dengan ketentuan Pasal 6 ayat
                3 dalam perjanjian ini dan proses penyelesaian pemutusan
                hubungan kerja mengacu kepada peraturan perusahaan dan
                Undang-Undang Ketenagakerjaan.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">5.</td>
              <td class="justify-text">
                Apabila terjadi pemutusan hubungan kerja dengan kondisi sesuai
                ayat 2 dan ayat 3 Pasal ini, maka
                <strong>PIHAK PERTAMA</strong> tidak memiliki kewajiban untuk
                memberikan kompensasi apapun atas ikatan dinas sesuai pasal VI
                dalam perjanjian ini. Penyelesaian Pemutusan hubungan kerja akan
                mengacu kepada peraturan perusahaan dan Undang-Undang
                Ketenagakerjaan.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 9 -->
        <div class="pasal-header">
          <div><strong>Pasal 9</strong></div>
          <div><strong>KERAHASIAAN</strong></div>
        </div>
        <p class="section-lead justify-text">
          Selama berlakunya <strong>PERJANJIAN</strong> ini maupun setelah
          berakhirnya <strong>PERJANJIAN</strong> ini,
          <strong>PIHAK KEDUA</strong> wajib menjaga kerahasiaan data, dokumen
          atau informasi milik <strong>PIHAK PERTAMA</strong> dan
          <strong>PIHAK KEDUA</strong> dilarang memberitahukannya kepada
          siapapun juga tanpa persetujuan tertulis dari
          <strong>PIHAK PERTAMA</strong>.
        </p>

        <!-- PASAL 10 -->
        <div class="pasal-header">
          <div><strong>Pasal 10</strong></div>
          <div><strong>BAHASA DAN HUKUM YANG BERLAKU</strong></div>
        </div>
        <p class="section-lead justify-text">
          <strong>PERJANJIAN</strong> dibuat dalam Bahasa Indonesia dan untuk
          pelaksanaan <strong>PERJANJIAN</strong> ini,
          <strong>PARA PIHAK</strong> sepakat untuk menggunakan Hukum Negara
          Republik Indonesia.
        </p>

        <!-- PASAL 11 -->
        <div class="pasal-header">
          <div><strong>Pasal 11</strong></div>
          <div>
            <strong>KEWAJIBAN MEMBANTU SETELAH BERAKHIRNYA PERJANJIAN</strong>
          </div>
        </div>
        <p class="section-lead justify-text">
          <strong>PIHAK KEDUA</strong> bersedia untuk memberikan bantuan yang
          wajar kepada <strong>PIHAK PERTAMA</strong> setelah
          <strong>PERJANJIAN</strong> ini berakhir yang berhubungan langsung
          dengan tugas dan kewajiban <strong>PIHAK KEDUA</strong> selama
          berlakunya Perjanjian, termasuk tetapi tidak terbatas pada memberikan
          pernyataan atau keterangan di pengadilan dan atau instansi pemerintah
          yang lain.
        </p>
      </div>

      <div class="page-footer">
        <table class="paraf-box">
          <tbody>
            <tr>
              <td class="paraf-info">
                Perjanjian Kerja : {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 5 dari 6
              </td>
              <td class="paraf-sign"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ==================== HALAMAN 6 ==================== -->
    <section class="a4-sheet">
      <div class="stamp-header">
        <img :src="rahasiaLogo" alt="RAHASIA" class="rahasia-img" />
      </div>

      <div class="page-body doc-font">
        <!-- PASAL 12 -->
        <div class="pasal-header">
          <div><strong>Pasal 12</strong></div>
          <div><strong>PENYELESAIAN SENGKETA</strong></div>
        </div>

        <table class="ayat-table">
          <tbody>
            <tr>
              <td class="ayat-no">1.</td>
              <td class="justify-text">
                Segala perselisihan, kontroversi, atau klaim yang timbul di
                antara
                <strong>PARA PIHAK</strong>, baik yang berhubungan atau diluar
                dengan Perjanjian ini, wanprestasi, pelanggaran, dan/atau
                termasuk pertanyaan yang berhubungan dengan penafsiran,
                penunjukan, keabsahan, efektivitas dan pengakhiran hak atau
                kewajiban dari <strong>PARA PIHAK</strong>, diselesaikan secara
                musyawarah untuk mufakat dalam jangka waktu 30 (tiga puluh) hari
                sejak adanya pemberitahuan secara tertulis dari salah satu Pihak
                mengenai terjadinya sengketa.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">2.</td>
              <td class="justify-text">
                Apabila cara musyawarah untuk mencapai mufakat sebagaimana yang
                dimaksud dalam pasal 12 ayat 1 diatas tidak tercapai, maka para
                pihak dalam Perjanjian ini akan menyelesaikan segala dan
                tiap-tiap perselisihan serta perbedaan pendapat tersebut melalui
                pengadilan dan untuk maksud tersebut
                <strong>PARA PIHAK</strong> dalam Perjanjian ini memilih tempat
                kedudukan hukum (domisili) yang tetap dan seumumnya di kantor
                Kepaniteraan Pengadilan Negeri Jakarta Pusat di Jakarta yang
                demikian tanpa tidak mengurangi hak
                <strong>PIHAK PERTAMA</strong> untuk mengajukan gugatan /
                tuntutan hukum pada <strong>PIHAK KEDUA</strong> berdasarkan
                perjanjian ini dan atau memohon pelaksanaan / eksekusi dari
                Perjanjian ini melalui atau dihadapan pengadilan-pengadilan
                lainnya dalam Wilayah Republik Indonesia.
              </td>
            </tr>
            <tr>
              <td class="ayat-no">3.</td>
              <td class="justify-text">
                Putusan Pengadilan Negeri sebagaimana telah disepakati dianggap
                sebagai putusan yang bersifat final dan mengikat serta wajib
                dilaksanakan dengan itikad baik oleh
                <strong>PARA PIHAK</strong>.
              </td>
            </tr>
          </tbody>
        </table>

        <!-- PASAL 13 -->
        <div class="pasal-header">
          <div><strong>Pasal 13</strong></div>
          <div><strong>PENUTUP</strong></div>
        </div>

        <p class="section-lead justify-text">
          Demikian <strong>PERJANJIAN</strong> ini dilangsungkan di
          {{ display(f.letterCity) }} dan dibuat dalam rangkap 2 (dua),
          masing-masing bermeterai cukup dan mempunyai kekuatan hukum pembuktian
          yang sama diantara <strong>PARA PIHAK</strong>.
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
                <u
                  ><strong>{{ display(f.namaKaryawan, '-') }}</strong></u
                >
              </td>
            </tr>
            <tr>
              <td class="sig-title">{{ display(f.jabatan, '-') }}</td>
              <td class="sig-title">Karyawan</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="page-footer">
        <table class="paraf-box">
          <tbody>
            <tr>
              <td class="paraf-info">
                Perjanjian Kerja : {{ display(f.currentLetterNo, '-') }}<br />
                Hal. 6 dari 6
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
.pkwtt-mt-preview-wrapper {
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
  line-height: 1.32;
}

/* Halaman 1 margin-top lebih turun sesuai margin-top: 215px pada Visualforce (kop surat) */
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
  margin-bottom: 12px;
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
  margin: 8px 0 10px 24px;
  text-align: justify;
}

.party-table {
  width: 100%;
  border-collapse: collapse;
  margin-left: 12px;
}

.roman-col {
  width: 28px;
  vertical-align: top;
}

.pic-table {
  margin-left: 62px;
  margin-top: 6px;
  border-collapse: collapse;
}

.pic-label {
  width: 75px;
}

.colon-col {
  width: 16px;
  text-align: center;
}

.kuasa-paragraph {
  margin: 8px 0 8px 62px;
  text-align: justify;
}

.emp-label {
  width: 185px;
}

.top-align {
  vertical-align: top;
}

.pihak-kedua-closing {
  margin-left: 40px;
  margin-top: 8px;
}

.indent-pihak {
  margin-left: 22px;
}

.pasal-header {
  text-align: center;
  margin: 12px 0 6px 0;
  font-size: 11pt;
}

.section-lead {
  margin: 4px 0 8px 20px;
}

.ayat-table {
  width: calc(100% - 20px);
  margin-left: 20px;
  border-collapse: collapse;
}

.ayat-table > tbody > tr > td {
  padding-bottom: 6px;
  vertical-align: top;
}

.ayat-no {
  width: 22px;
  vertical-align: top;
}

.sub-ayat-table {
  width: 100%;
  margin-top: 4px;
  border-collapse: collapse;
}

.sub-ayat-table td {
  padding-bottom: 4px;
  vertical-align: top;
}

.sub-no {
  width: 20px;
}

.justify-text {
  text-align: justify;
}

/* Tabel Upah */
.salary-table-wrap {
  display: flex;
  justify-content: center;
  margin: 10px 0 12px 0;
}

.bordered-table {
  border-collapse: collapse;
  border: 1px solid #000000;
}

.bordered-table th,
.bordered-table td {
  border: 1px solid #000000;
  padding: 3px 8px;
}

.salary-table {
  min-width: 340px;
}

.amount-cell {
  min-width: 110px;
}

/* Tabel BPJS */
.bpjs-block {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 6px;
}

.bpjs-alpha {
  width: 18px;
  padding-top: 2px;
}

.bpjs-table {
  width: 535px;
}

/* Jadwal Kerja Pasal 4 */
.schedule-table {
  margin-left: 16px;
  margin-top: 2px;
  border-collapse: collapse;
}

.sched-day {
  width: 140px;
}

/* Rumus Ikatan Dinas Pasal 6 */
.formula-box {
  margin: 8px 0 8px 36px;
}

.fraction-top {
  display: inline-block;
  border-bottom: 1px solid #000000;
  padding-bottom: 2px;
}

.fraction-bottom {
  padding-left: 68px;
  padding-top: 2px;
}

.bank-table {
  margin: 6px 0 4px 28px;
  border-collapse: collapse;
}

.bank-label {
  width: 105px;
}

/* Penutup & Tanda Tangan Pasal 13 */
.city-date-line {
  margin: 12px 0 10px 20px;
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

/* Footer Paraf Tiap Halaman */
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

.text-center {
  text-align: center;
}

.text-right {
  text-align: right;
}

.mt-6 {
  margin-top: 6px;
}

.mt-8 {
  margin-top: 8px;
}

.mt-12 {
  margin-top: 12px;
}

@media print {
  .pkwtt-mt-preview-wrapper {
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
