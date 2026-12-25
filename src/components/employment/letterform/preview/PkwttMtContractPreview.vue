<template>
  <div class="pkwtt-document">
    <!-- ==================== HALAMAN 1 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body page-one">
        <h1>PERJANJIAN KERJA WAKTU TIDAK TERTENTU</h1>
        <h2>No. {{ display(f.currentLetterNo, '-') }}</h2>

        <p>
          <strong>PERJANJIAN KERJA WAKTU TIDAK TERTENTU</strong> (untuk
          selanjutnya disebut <strong>“PERJANJIAN”</strong>) ditandatangani pada
          hari ini tanggal {{ display(f.letterDate) }}, oleh dan antara:
        </p>

        <!-- PIHAK PERTAMA -->
        <div class="party">
          <strong>I.</strong>
          <div>
            <p>
              <strong>{{ companyNameUpper }}</strong>, suatu Perseroan
              Terbatas yang didirikan berdasarkan hukum Negara Republik
              Indonesia, berkedudukan di {{ companyAddress }} (selanjutnya
              disebut <strong>“Perusahaan”</strong>), dalam hal ini diwakili
              oleh:
            </p>
            <dl class="party-details">
              <dt>Nama</dt>
              <dd>{{ display(f.picName, '-') }}</dd>
              <dt>Jabatan</dt>
              <dd>{{ display(f.jabatan, '-') }}</dd>
            </dl>
            <p>
              Berdasarkan Surat Kuasa dari {{ display(f.suratKuasaName) }},
              dengan nomor {{ display(f.letterNoKuasa) }} per tanggal
              {{ formatDate(f.letterTglKuasa) }} oleh karena itu berhak
              bertindak untuk dan atas nama <strong>PERUSAHAAN</strong>, untuk
              selanjutnya disebut "<strong>PIHAK PERTAMA</strong>".
            </p>
          </div>
        </div>

        <!-- PIHAK KEDUA -->
        <div class="party">
          <strong>II.</strong>
          <dl class="identity-details">
            <dt>Nama</dt>
            <dd>
              <strong>{{ display(f.namaKaryawan, '-') }}</strong>
            </dd>
            <dt>Tanggal</dt>
            <dd>
              <strong>{{ display(f.ttl, '-') }}</strong>
            </dd>
            <dt>Jenis Kelamin</dt>
            <dd>
              <strong>{{ display(f.gender, '-') }}</strong>
            </dd>
            <dt>No. Induk Kependudukan</dt>
            <dd>
              <strong>{{ display(f.ktp, '-') }}</strong>
            </dd>
            <dt>Alamat</dt>
            <dd>
              <strong>{{ display(f.address, '-') }}</strong>
            </dd>
          </dl>
        </div>

        <p class="indented">
          Selanjutnya disebut <strong>”PIHAK KEDUA”</strong>
        </p>
        <p>
          <strong>PIHAK PERTAMA</strong> dan <strong>PIHAK KEDUA</strong> untuk
          selanjutnya secara bersama-sama disebut
          <strong>“PARA PIHAK”.</strong>
        </p>
        <p>
          <strong>PARA PIHAK</strong> dalam hal ini setuju dan sepakat untuk
          terikat dalam <strong>PERJANJIAN</strong> dengan syarat-syarat dan
          ketentuan sebagai berikut:
        </p>

        <!-- PASAL 1 -->
        <h3>Pasal 1<br />PENUNJUKAN DAN PENUGASAN</h3>
        <NumberedClause number="1.">
          <strong>PIHAK PERTAMA</strong> dengan ini menunjuk dan menugaskan
          <strong>PIHAK KEDUA</strong> untuk bekerja di
          <strong>PIHAK PERTAMA</strong> sebagai
          <strong>{{ display(f.jobTitles, '-') }}</strong> dengan Job Grade
          <strong>{{ display(f.jobGrade, '-') }}</strong> pada unit kerja
          <strong>{{ display(f.unitKerja, '-') }}</strong> dan berkedudukan di
          <strong>{{ display(f.workLocationEmp, '-') }}.</strong>
        </NumberedClause>
        <NumberedClause number="2.">
          Penetapan ini terhitung sejak tanggal
          <strong>{{ display(f.startDateStr, '-') }}</strong> dimana sebelumnya
          <strong>PIHAK KEDUA</strong> telah mengikuti Program Pendidikan
          Management Trainee sejak tanggal
          <strong>{{ display(f.endDateStr, '-') }}.</strong>
        </NumberedClause>
        <NumberedClause number="3.">
          Homebased <strong>PIHAK KEDUA</strong> adalah
          <strong>{{ display(f.homebase, '-') }}.</strong>
        </NumberedClause>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="1"
        total-pages="6"
      />
    </article>

    <!-- ==================== HALAMAN 2 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <NumberedClause number="4.">
          <strong>PIHAK PERTAMA</strong> berhak menugaskan
          <strong>PIHAK KEDUA</strong> untuk sementara waktu maupun tetap di
          seluruh kantor cabang <strong>PIHAK PERTAMA</strong> yang akan diatur
          kemudian melalui surat keputusan tersendiri.
        </NumberedClause>
        <NumberedClause number="5.">
          Selama jam kerja <strong>PIHAK KEDUA</strong> bersedia menjalankan
          kewajiban dan tugas yang telah ditetapkan atasannya yang bertindak
          atas nama <strong>PIHAK PERTAMA</strong>, dengan tetap memperhatikan
          peraturan perusahaan dan peraturan perundang-undangan yang berlaku.
        </NumberedClause>

        <!-- PASAL 2 -->
        <h3>Pasal 2<br />PENGUPAHAN</h3>
        <p>
          Selama dipekerjakan oleh <strong>PIHAK PERTAMA</strong>,
          <strong>PIHAK KEDUA</strong> akan mendapatkan imbalan dengan perincian
          sebagai berikut :
        </p>

        <table class="salary-table">
          <thead>
            <tr>
              <th>Perincian</th>
              <th colspan="2">Jumlah ( Rp )</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, idx) in salaryList" :key="idx">
              <td>{{ item.element || item.Element }}</td>
              <td class="amount">
                {{ formatCurrency(item.values ?? item.Values) }},-
              </td>
              <td>/bulan</td>
            </tr>
            <tr v-if="salaryList.length === 0">
              <td colspan="3" class="text-center">-</td>
            </tr>
          </tbody>
        </table>

        <NumberedClause number="1.">
          Pembayaran upah oleh <strong>PIHAK PERTAMA</strong> dilakukan dengan
          cara transfer ke rekening <strong>PIHAK KEDUA</strong> di Bank
          Mandiri.
        </NumberedClause>
        <NumberedClause number="2.">
          <strong>PIHAK KEDUA</strong> wajib membuka rekening pada Bank Mandiri.
        </NumberedClause>
        <NumberedClause number="3.">
          Apabila <strong>PIHAK KEDUA</strong> tidak membuka rekening pada Bank
          Mandiri, maka <strong>PIHAK PERTAMA</strong> berhak menahan upah
          <strong>PIHAK KEDUA.</strong>
        </NumberedClause>
        <NumberedClause number="4.">
          <strong>PIHAK PERTAMA</strong> memberikan tunjangan kesehatan kepada
          <strong>PIHAK KEDUA</strong> sesuai dengan kebijakan yang ditetapkan
          dan berlaku pada <strong>PIHAK PERTAMA.</strong>
        </NumberedClause>
        <NumberedClause number="5.">
          Pajak Penghasilan <strong>PIHAK KEDUA</strong> ditanggung oleh
          <strong>PIHAK PERTAMA</strong>, dan dibayarkan setiap bulannya oleh
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="6.">
          Perhitungan upah untuk <strong>PIHAK KEDUA</strong> oleh
          <strong>PIHAK PERTAMA</strong> dilakukan dengan syarat dan ketentuan
          sebagai berikut :
        </NumberedClause>
        <AlphaClause label="a.">
          Setelah <strong>PIHAK KEDUA</strong> menandatangani PERJANJIAN dan
          bekerja efektif pada tanggal yang ditentukan dalam
          <strong>PERJANJIAN</strong>.
        </AlphaClause>
        <AlphaClause label="b.">
          Apabila <strong>PIHAK KEDUA</strong> mulai bekerja pada periode
          tanggal 1 (satu) sampai dengan tanggal 15 (limabelas) bulan berjalan,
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
          (lima belas) bulan berjalan, maka upah bulan berjalan akan dibayarkan
          <strong>PIHAK PERTAMA</strong> kepada <strong>PIHAK KEDUA</strong>
          secara proporsional bersamaan dengan pembayaran upah pada bulan
          berikutnya.
        </AlphaClause>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="2"
        total-pages="6"
      />
    </article>

    <!-- ==================== HALAMAN 3 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <NumberedClause number="7.">
          Iuran Badan Penyelenggara Jaminan Sosial (BPJS) diambil dari iuran
          <strong>PIHAK PERTAMA</strong> dan <strong>PIHAK KEDUA</strong>
          berdasarkan upah (gaji pokok dan tunjangan tetap) dengan rincian
          sebagai berikut:
        </NumberedClause>

        <!-- 7.a BPJS KETENAGAKERJAAN -->
        <div class="bpjs-item">
          <span class="clause-marker">a.</span>
          <table class="bpjs-table">
            <thead>
              <tr>
                <th>BPJS KETENAGAKERJAAN</th>
                <th>Iuran Pihak Pertama</th>
                <th>Iuran Pihak Kedua</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1. Jaminan Kecelakaan kerja</td>
                <td>{{ display(f.jkk, '0') }}%</td>
                <td>-</td>
              </tr>
              <tr>
                <td>2. Jaminan Kematian</td>
                <td>{{ display(f.jkm, '0') }}%</td>
                <td>-</td>
              </tr>
              <tr>
                <td>3. Jaminan Hari Tua</td>
                <td>{{ display(f.jhtCom, '0') }}%</td>
                <td>{{ display(f.jhtEmp, '0') }}%</td>
              </tr>
              <tr>
                <td>4. Jaminan Pensiun</td>
                <td>{{ display(f.jpCom, '0') }}%</td>
                <td>{{ display(f.jpEmp, '0') }}%</td>
              </tr>
              <tr>
                <td><strong>Jumlah</strong></td>
                <td>
                  <strong>{{ display(f.totalBpjsCom, '0') }}%</strong>
                </td>
                <td>
                  <strong>{{ display(f.totalBpjsEmp, '0') }}%</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 7.b BPJS KESEHATAN -->
        <div class="bpjs-item">
          <span class="clause-marker">b.</span>
          <table class="bpjs-table">
            <thead>
              <tr>
                <th>BPJS KESEHATAN</th>
                <th>Iuran Pihak Pertama</th>
                <th>Iuran Pihak Kedua</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  Jaminan Kesehatan<br />
                  (Cover Pasangan + Maks 3 orang anak )
                </td>
                <td>{{ display(f.jkCom, '0') }}%</td>
                <td>{{ display(f.jkEmp, '0') }}%</td>
              </tr>
              <tr>
                <td><strong>Jumlah</strong></td>
                <td>
                  <strong>{{ display(f.jkCom, '0') }}%</strong>
                </td>
                <td>
                  <strong>{{ display(f.jkEmp, '0') }}%</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <NumberedClause number="8.">
          <strong>PIHAK KEDUA</strong> berhak mendapatkan tunjangan lainnya
          sesuai dengan kebijakan yang ditetapkan dan berlaku pada
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>

        <!-- PASAL 3 -->
        <h3>Pasal 3<br />TUGAS DAN KEWAJIBAN</h3>
        <NumberedClause number="1.">
          <strong>PIHAK KEDUA</strong> wajib menjaga nama baik
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          Selama masa <strong>PERJANJIAN</strong> atau selama hubungan kerja
          antara <strong>PARA PIHAK</strong> masih berlangsung,
          <strong>PIHAK KEDUA</strong> dilarang mengikat hubungan kerja dengan
          perusahaan lain dan/atau menjalankan kegiatan yang sejenis.
        </NumberedClause>
        <NumberedClause number="3.">
          <strong>PIHAK PERTAMA</strong> yang diwakilkan oleh atasan langsung
          <strong>PIHAK KEDUA</strong> akan memberikan uraian tugas, kewajiban
          dan tanggung jawab <strong>PIHAK KEDUA</strong> sesuai ketentuan dalam
          Pasal I ayat 1 <strong>PERJANJIAN</strong>.
        </NumberedClause>
        <NumberedClause number="4.">
          <strong>PIHAK KEDUA</strong> wajib mematuhi kebijakan dan Peraturan
          Perusahaan yang berlaku di tempat <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>

        <!-- PASAL 4 -->
        <h3>Pasal 4<br />WAKTU KERJA dan ISTIRAHAT</h3>
        <NumberedClause number="1.">
          Hari kerja yang berlaku di <strong>PIHAK PERTAMA</strong> adalah 5
          (lima) hari kerja dari Senin sampai dengan Jumat untuk karyawan di
          Kantor Pusat dan 6 (enam) hari kerja dari Senin sampai dengan Sabtu
          untuk karyawan di Kantor Cabang.
        </NumberedClause>
        <NumberedClause number="2.">
          Jam kerja <strong>PIHAK PERTAMA</strong> :
        </NumberedClause>

        <div class="schedule">
          <strong>Kantor Pusat dan Kantor Wilayah :</strong>
          <dl class="schedule-list">
            <dt>Senin s/d. Jum’at</dt>
            <dd>Pukul 08.30 – Pukul 17.30 waktu daerah setempat</dd>
            <dt>Istirahat</dt>
            <dd>Pukul 12.00 – Pukul 13.00 waktu daerah setempat,</dd>
          </dl>

          <strong>Kantor Cabang :</strong>
          <dl class="schedule-list">
            <dt>Senin s/d. Jum’at</dt>
            <dd>Pukul 08.30 – Pukul 16.30 waktu daerah setempat</dd>
            <dt>Sabtu</dt>
            <dd>Pukul 08.30 – Pukul 14.30 waktu daerah setempat</dd>
            <dt>Istirahat</dt>
            <dd>Pukul 12.00 – Pukul 13.00 waktu daerah setempat,</dd>
          </dl>
        </div>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="3"
        total-pages="6"
      />
    </article>

    <!-- ==================== HALAMAN 4 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <NumberedClause number="3.">
          <strong>PIHAK PERTAMA</strong> berhak menugaskan
          <strong>PIHAK KEDUA</strong> untuk bekerja lembur apabila diperlukan
          diluar jam atau hari kerja yang telah ditentukan.
        </NumberedClause>
        <NumberedClause number="4.">
          <strong>PIHAK PERTAMA</strong> akan menyediakan form kerja lembur guna
          keperluan perhitungan lembur atas dasar ketentuan upah kerja lembur
          yang berlaku sesuai peraturan perusahaan.
        </NumberedClause>

        <!-- PASAL 5 -->
        <h3>Pasal 5<br />EVALUASI KINERJA</h3>
        <NumberedClause number="1.">
          Evaluasi kinerja yang dilakukan
          <strong>PIHAK PERTAMA</strong> terhadap
          <strong>PIHAK KEDUA</strong> berdasarkan standar kinerja yang
          dituangkan melalui <em>Key Performance Indicators</em> atau ukuran
          keberhasilan yang ditetapkan oleh <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          <strong>PIHAK PERTAMA</strong> berhak mengakhiri
          <strong>PERJANJIAN</strong> ini apabila berdasarkan hasil evaluasi
          kinerja yang dilakukan <strong>PIHAK KEDUA</strong> tidak memenuhi
          standar kinerja yang ditetapkan <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>

        <!-- PASAL 6 -->
        <h3>Pasal 6<br />IKATAN DINAS</h3>
        <NumberedClause number="1.">
          Ketentuan mengenai ikatan dinas tetap mengacu pada Surat Perjanjian
          Program Pendidikan
          <strong>No. {{ display(f.traineeNo, '-') }}</strong> yang telah
          disepakati <strong>PARA PIHAK</strong>.
        </NumberedClause>
        <NumberedClause number="2.">
          <strong>PIHAK KEDUA</strong> bersedia menjalani ikatan dinas dan
          berkewajiban untuk bekerja pada <strong>PIHAK PERTAMA</strong> secara
          berturut–turut tak terputus dengan tugas / jabatan yang ditetapkan
          oleh dan atau sesuai kebutuhan
          <strong>PIHAK PERTAMA selama 24 (Dua Puluh Empat) Bulan,</strong>
          terhitung sejak penetapan tanggal perjanjian ini atau
          <strong>PIHAK KEDUA</strong> selesai mengikuti masa pendidikan.
        </NumberedClause>
        <NumberedClause number="3.">
          Dalam hal <strong>PIHAK KEDUA</strong> mengundurkan diri / mengakhiri
          masa Ikatan Dinas setelah masa pendidikan sebagaimana dimaksud dalam
          pasal 6 ayat 2 perjanjian ini dengan alasan apapun, maka
          <strong>PIHAK KEDUA</strong> berkewajiban untuk mengganti atau
          mengembalikan biaya pendidikan yang telah dibayarkan oleh
          <strong>PIHAK PERTAMA</strong> dengan perhitungan sebagai berikut:
          <div class="formula-box">
            <div>
              <span class="fraction-top">
                <strong
                  >Sisa bulan masa ikatan dinas yang belum diselesaikan</strong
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
        </NumberedClause>
        <NumberedClause number="4.">
          Penggantian biaya sebagaimana dimaksud dalam pasal 6 ayat 3, wajib
          dikembalikan secara penuh dan sekaligus oleh PIHAK KEDUA pada saat
          PIHAK KEDUA mengajukan permohonan pengunduran diri dari ikatan dinas
          selambat-lambatnya pada hari terakhir
          <strong>PIHAK KEDUA</strong> bekerja, ke rekening
          <strong>PIHAK PERTAMA</strong> dengan nomor sebagai berikut :
          <dl class="bank-details">
            <dt>Nama Bank</dt>
            <dd><strong>Bank Mandiri</strong></dd>
            <dt>Cabang</dt>
            <dd><strong>Plaza Mandiri</strong></dd>
            <dt>No. Rekening</dt>
            <dd><strong>070-0001165104</strong></dd>
            <dt>Atas Nama</dt>
            <dd><strong>{{ companyName }}</strong></dd>
          </dl>
        </NumberedClause>

        <!-- PASAL 7 -->
        <h3>Pasal 7<br />CUTI TAHUNAN</h3>
        <NumberedClause number="1.">
          <strong>PIHAK KEDUA</strong> berhak atas cuti tahunan selama 14 (empat
          belas) hari kerja setelah bekerja selama 12 (dua belas) bulan berturut
          - turut.
        </NumberedClause>
        <NumberedClause number="2.">
          <strong>PIHAK KEDUA</strong> dapat menggunakan cuti tahunan setelah
          mendapat persetujuan atasannya yang bertindak atas nama
          <strong>PIHAK PERTAMA</strong>.
        </NumberedClause>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="4"
        total-pages="6"
      />
    </article>

    <!-- ==================== HALAMAN 5 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <!-- PASAL 8 -->
        <h3>Pasal 8<br />PEMUTUSAN HUBUNGAN KERJA</h3>
        <NumberedClause number="1.">
          Pemutusan hubungan kerja terjadi karena sebab - sebab sebagai berikut
          :
        </NumberedClause>
        <AlphaClause label="a.">
          <strong>PIHAK KEDUA</strong> mengajukan permintaan pengunduran diri,
          secara tertulis atas kemauan sendiri tanpa ada tekanan/intimidasi dari
          <strong>PIHAK PERTAMA</strong>. Permintaan pengunduran diri secara
          tertulis oleh <strong>PIHAK KEDUA</strong> dilakukan
          sekurang-kurangnya 30 (tiga puluh) hari kalender sebelum tanggal
          pengunduran diri yang dikehendakinya.
        </AlphaClause>
        <AlphaClause label="b.">
          <strong>PIHAK KEDUA</strong> mencapai usia pensiun sesuai dengan
          ketentuan dalam Peraturan Perusahaan atau sesuai peraturan perundang -
          undangan yang berlaku.
        </AlphaClause>
        <AlphaClause label="c.">
          <strong>PIHAK KEDUA</strong> meninggal dunia.
        </AlphaClause>
        <AlphaClause label="d.">
          Apabila terjadi kejadian sebagaimana diatur dalam Pasal 5 ayat 2.
        </AlphaClause>

        <NumberedClause number="2.">
          <strong>PIHAK PERTAMA</strong> berhak melakukan pemutusan hubungan
          kerja sesuai dengan peraturan yang berlaku terhadap
          <strong>PIHAK KEDUA</strong>, apabila <strong>PIHAK KEDUA</strong>
          melakukan pelanggaran berat yang diatur dalam Peraturan Perusahaan
          atau melanggar ketentuan perundangan-undangan yang berlaku.
        </NumberedClause>
        <NumberedClause number="3.">
          <strong>PIHAK PERTAMA</strong> berhak melakukan pemutusan hubungan
          kerja kepada <strong>PIHAK KEDUA</strong> yang akan dibuat dalam suatu
          surat tertulis minimal 30 (tiga puluh) hari kalender sebelum tanggal
          yang dikehendaki, apabila <strong>PIHAK PERTAMA</strong> menilai
          <strong>PIHAK KEDUA</strong> tidak mampu menjalankan tugas dan
          kewajibannya.
        </NumberedClause>
        <NumberedClause number="4.">
          Apabila terjadi pemutusan hubungan kerja dengan kondisi sesuai ayat 1a
          Pasal ini, maka <strong>PIHAK KEDUA</strong> wajib menyelesaikan
          kewajibannya sesuai dengan ketentuan Pasal 6 ayat 3 dalam perjanjian
          ini dan proses penyelesaian pemutusan hubungan kerja mengacu kepada
          peraturan perusahaan dan Undang-Undang Ketenagakerjaan.
        </NumberedClause>
        <NumberedClause number="5.">
          Apabila terjadi pemutusan hubungan kerja dengan kondisi sesuai ayat 2
          dan ayat 3 Pasal ini, maka <strong>PIHAK PERTAMA</strong> tidak
          memiliki kewajiban untuk memberikan kompensasi apapun atas ikatan
          dinas sesuai pasal VI dalam perjanjian ini. Penyelesaian Pemutusan
          hubungan kerja akan mengacu kepada peraturan perusahaan dan
          Undang-Undang Ketenagakerjaan.
        </NumberedClause>

        <!-- PASAL 9 -->
        <h3>Pasal 9<br />KERAHASIAAN</h3>
        <p>
          Selama berlakunya <strong>PERJANJIAN</strong> ini maupun setelah
          berakhirnya <strong>PERJANJIAN</strong> ini,
          <strong>PIHAK KEDUA</strong> wajib menjaga kerahasiaan data, dokumen
          atau informasi milik <strong>PIHAK PERTAMA</strong> dan
          <strong>PIHAK KEDUA</strong> dilarang memberitahukannya kepada
          siapapun juga tanpa persetujuan tertulis dari
          <strong>PIHAK PERTAMA</strong>.
        </p>

        <!-- PASAL 10 -->
        <h3>Pasal 10<br />BAHASA DAN HUKUM YANG BERLAKU</h3>
        <p>
          <strong>PERJANJIAN</strong> dibuat dalam Bahasa Indonesia dan untuk
          pelaksanaan <strong>PERJANJIAN</strong> ini,
          <strong>PARA PIHAK</strong> sepakat untuk menggunakan Hukum Negara
          Republik Indonesia.
        </p>

        <!-- PASAL 11 -->
        <h3>Pasal 11<br />KEWAJIBAN MEMBANTU SETELAH BERAKHIRNYA PERJANJIAN</h3>
        <p>
          <strong>PIHAK KEDUA</strong> bersedia untuk memberikan bantuan yang
          wajar kepada <strong>PIHAK PERTAMA</strong> setelah
          <strong>PERJANJIAN</strong> ini berakhir yang berhubungan langsung
          dengan tugas dan kewajiban <strong>PIHAK KEDUA</strong> selama
          berlakunya Perjanjian, termasuk tetapi tidak terbatas pada memberikan
          pernyataan atau keterangan di pengadilan dan atau instansi pemerintah
          yang lain.
        </p>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="5"
        total-pages="6"
      />
    </article>

    <!-- ==================== HALAMAN 6 ==================== -->
    <article class="letter-page">
      <header class="letter-header">
        <img :src="rahasiaLogo" alt="RAHASIA" />
      </header>

      <main class="letter-body">
        <!-- PASAL 12 -->
        <h3>Pasal 12<br />PENYELESAIAN SENGKETA</h3>
        <NumberedClause number="1.">
          Segala perselisihan, kontroversi, atau klaim yang timbul di antara
          <strong>PARA PIHAK</strong>, baik yang berhubungan atau diluar dengan
          Perjanjian ini, wanprestasi, pelanggaran, dan/atau termasuk pertanyaan
          yang berhubungan dengan penafsiran, penunjukan, keabsahan, efektivitas
          dan pengakhiran hak atau kewajiban dari <strong>PARA PIHAK</strong>,
          diselesaikan secara musyawarah untuk mufakat dalam jangka waktu 30
          (tiga puluh) hari sejak adanya pemberitahuan secara tertulis dari
          salah satu Pihak mengenai terjadinya sengketa.
        </NumberedClause>
        <NumberedClause number="2.">
          Apabila cara musyawarah untuk mencapai mufakat sebagaimana yang
          dimaksud dalam pasal 12 ayat 1 diatas tidak tercapai, maka para pihak
          dalam Perjanjian ini akan menyelesaikan segala dan tiap-tiap
          perselisihan serta perbedaan pendapat tersebut melalui pengadilan dan
          untuk maksud tersebut <strong>PARA PIHAK</strong> dalam Perjanjian ini
          memilih tempat kedudukan hukum (domisili) yang tetap dan seumumnya di
          kantor Kepaniteraan Pengadilan Negeri Jakarta Pusat di Jakarta yang
          demikian tanpa tidak mengurangi hak <strong>PIHAK PERTAMA</strong>
          untuk mengajukan gugatan / tuntutan hukum pada
          <strong>PIHAK KEDUA</strong> berdasarkan perjanjian ini dan atau
          memohon pelaksanaan / eksekusi dari Perjanjian ini melalui atau
          dihadapan pengadilan-pengadilan lainnya dalam Wilayah Republik
          Indonesia.
        </NumberedClause>
        <NumberedClause number="3.">
          Putusan Pengadilan Negeri sebagaimana telah disepakati dianggap
          sebagai putusan yang bersifat final dan mengikat serta wajib
          dilaksanakan dengan itikad baik oleh <strong>PARA PIHAK</strong>.
        </NumberedClause>

        <!-- PASAL 13 -->
        <h3>Pasal 13<br />PENUTUP</h3>
        <p>
          Demikian <strong>PERJANJIAN</strong> ini dilangsungkan di
          {{ display(f.letterCity) }} dan dibuat dalam rangkap 2 (dua),
          masing-masing bermeterai cukup dan mempunyai kekuatan hukum pembuktian
          yang sama diantara <strong>PARA PIHAK</strong>.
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
            <span>Karyawan</span>
          </div>
        </div>
      </main>

      <LetterPageFooter
        :letter-number="display(f.currentLetterNo, '-')"
        page="6"
        total-pages="6"
      />
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, h } from 'vue';
import rahasiaLogo from '@/assets/Rahasia.png';
import { useDateFormat } from '@/composables/useDateFormat';
import { useAuthStore } from '@/stores/authentication/auth-store';

interface SalaryItem {
  element?: string;
  Element?: string;
  values?: number | string;
  Values?: number | string;
}

const props = defineProps<{
  fields: Record<string, any>;
}>();

const authStore = useAuthStore();
const f = computed(() => props.fields || {});

const companyName = computed(() =>
  display(
    f.value.companyName || authStore.currentCompany?.name,
    'Perusahaan'
  )
);

const companyNameUpper = computed(() => companyName.value.toUpperCase());

const companyAddress = computed(() =>
  display(f.value.companyAddress, 'Jakarta')
);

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
    totalPages: { type: String, required: true },
  },
  setup(componentProps) {
    return () =>
      h('footer', { class: 'letter-footer' }, [
        h('div', { class: 'page-number' }, [
          h('span', `Perjanjian Kerja : ${componentProps.letterNumber}`),
          h(
            'span',
            `Hal. ${componentProps.page} dari ${componentProps.totalPages}`
          ),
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
  padding-top: 12mm;
}

.letter-body.page-one {
  padding-top: 28mm;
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

.bpjs-item {
  display: grid;
  grid-template-columns: 8mm 1fr;
  gap: 1mm;
  margin: 2mm 0 3mm 8mm;
  align-items: start;
}

.bpjs-table {
  width: 94%;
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

.formula-box {
  margin: 2.5mm 0 2.5mm 6mm;
}

.fraction-top {
  display: inline-block;
  border-bottom: 1px solid #111;
  padding-bottom: 0.5mm;
}

.fraction-bottom {
  padding-left: 16mm;
  padding-top: 0.5mm;
}

.bank-details {
  display: grid;
  grid-template-columns: 32mm 1fr;
  margin: 2mm 0 2mm 6mm;
}

.bank-details dt,
.bank-details dd {
  margin: 0.5mm 0;
}

.bank-details dd::before {
  content: ': ';
}

.city-date {
  margin-top: 4mm !important;
}

.signature-grid {
  display: grid;
  grid-template-columns: 1fr 0.6fr;
  gap: 20mm;
  margin: 8mm 5mm 0;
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

.text-center {
  text-align: center;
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
