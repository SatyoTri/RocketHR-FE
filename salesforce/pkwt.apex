<apex:page controller="PKWTController" sidebar="false" showHeader="false" standardStylesheets="false" action="{!getLetterNumberPusat}">
<link href="{!URLFOR($Resource.bootstrap, 'bootstrap-3.3.7-dist/css/bootstrap.css')}" rel="stylesheet"/>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/normalize/7.0.0/normalize.min.css"/>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/paper-css/0.4.1/paper.css"/>
<script src="{!URLFOR($Resource.JqueryJS)}"></script>
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.1.1/jquery.min.js"></script>
<style>
    @page { size: A4 }
    .show-me{
            width:100%;
            height:40px;
            position:fixed;
            z-index:1;
            top:0;
        }
        .print-header{
            top:0;
            position:fixed;
            z-index:2;
            padding:10px;
            width:100%;
            background:#2f2f2f;
            display:none;
        }
        .text-right{
            text-align:right;
        }
        .contain
        {
        margin-top:250px;
        font-size:11pt;
        font-family: "Times New Roman";
        line-height:normal;
        }
        .tulisan {
        font-family: "Times New Roman";
        font-size:11pt;
        line-height:normal;
        }
</style>
    
<apex:form >
  <div class="print-hide">
            <span class="show-me"></span>
            <div class="print-header">
                <button class="btn btn-primary" onclick="myFunction()" id="myButton"><span class="glyphicon glyphicon-print"></span> Print</button>
            </div>
        </div>
<!--halaman 1-->
<body class="A4">
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
     <div class="contain" id="print">
             <div class="row">
             <div align="center" style="font-size:13pt;"><b> PERJANJIAN KERJA WAKTU TERTENTU </b></div>
             <p align="center" style="font-size:12pt;"><b> No. : {!currentLetterNo} </b></p>
             </div> 
             <div class="row">
             <div class="col-xs-12" style="margin-bottom:20px; margin-left:20px; width:700px; text-align:justify;">
                <b> PERJANJIAN KERJA WAKTU TERTENTU </b>(untuk selanjutnya disebut <b>”PERJANJIAN”</b>) ini dibuat dan ditandatangani pada hari ini {!dayinIndonesia}, {!startDateStr} di {!letterCity} oleh dan antara :
             </div>
            </div>
             
             <div class="row" style="margin-left:4px;">
            <div class="col-lg-12">
                <table style="width:100%; text-align:justify; width:670px;" >
                <tr>
                    <td style="vertical-align:top;"><b>I.</b></td>
                    <td style="padding-left:19px;"><b>PT. MANDIRI TUNAS FINANCE</b>, suatu Perseroan Terbatas yang didirikan berdasarkan hukum Negara Republik
                Indonesia, berkedudukan di Jakarta, Graha Mandiri Lantai 3A, Jalan Imam Bonjol No.61, Kelurahan Menteng, Kecamatan Menteng, Kotamadya Jakarta Pusat, dalam hal ini diwakili oleh :</td>
                </tr>
                </table>
            </div>
        </div>
         
         <div class="row" style="margin-top:5px;margin-left:13px;">
                <div class="col-lg-12">
                 <table style="width:100%">
                  <tr>
                    <td></td>
                    <td style="padding-left:20px;width:183px;">Nama</td>
                    <td>:&nbsp;&nbsp;<b>{!picName}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style="padding-left:20px;">Jabatan </td>
                    <td>:&nbsp;&nbsp;<b><i>{!jabatan}</i></b></td>
                  </tr>
                 </table>
                 </div>
         </div>
         
         
         <div class="col-xs-12" style="margin-left:33px; width:670px; margin-bottom:10px; margin-top:10px; text-align:justify;">
                  Berdasarkan Surat Kuasa Subtitusi dari {!suratKuasaName} dalam jabatannya selaku <i>{!suratKuasaPosition}</i>, dengan nomor
       {!letterno} tanggal {!lettertgl} oleh karena itu sah bertindak untuk dan atas nama
                        PT Mandiri Tunas Finance, untuk selanjutnya disebut "<b>PIHAK PERTAMA</b>". 
        </div>
         
        	<div class="row" style="margin-top:5px; margin-left:0px;">
                <!---<div class="col-lg-12" style="width:710px;">--->
                <div class="col-lg-12">
                 <!--<table style="width:100%;">--->
                 <table>
                  <tr>
                    <td><b>II.</b></td>
                    <td style="padding-left:17px; width:175px">Nama Lengkap</td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px;"><b>{!namakry}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style="padding-left:17px;">Tempat dan Tanggal Lahir</td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px;"><b>{!tgl_lhr}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style="padding-left:17px;">Jenis Kelamin </td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px;"><b>{!gender}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td  style="padding-left:17px;">No. Induk Kependudukan </td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px; vertical-align:top;"><b>{!ktp}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style="padding-left:17px; vertical-align:top;">Alamat </td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px;"><b>{!Address}</b></td>
                  </tr>

                 </table>
             </div>
         </div>
            <div class="row">
             <div class="col-xs-12" style="margin-top:10px; margin-left:48px;"> 
                Untuk selanjutnya  disebut <b>PIHAK  KEDUA </b>.
             </div>
            </div>
            <div class="row">
             <div class="col-xs-11" style="margin-top:10px; margin-left:20px; text-align:justify;"> 
                <b> PIHAK PERTAMA </b> dan <b> PIHAK KEDUA </b> untuk selanjutnya secara bersama-sama disebut sebagai <b>"PARA PIHAK"</b>.
             </div>
            </div>
            <div class="row">
             <div class="col-xs-11" style="margin-top:10px; margin-left:20px; text-align:justify;"> 
                <b> PARA PIHAK </b> sepakat untuk terikat dalam <b> PERJANJIAN </b> dengan syarat dan ketentuan sebagai berikut :
             </div>
            </div>
              
             <div class="col-xs-15" style="margin-bottom:10px;margin-top:10px;">
                <div align="center"><b> Pasal  1 </b></div>
                <p align="center"><b> JANGKA  WAKTU PERJANJIAN </b></p>
             </div> 
              <div class="row" style="margin-left:3.5px; margin-top:16px;">
        <div class="col-xs-1" style="width:1%;">1.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                   <b> PIHAK PERTAMA </b> setuju untuk mempekerjakan <b> PIHAK KEDUA </b> dan <b> PIHAK KEDUA </b> setuju untuk dipekerjakan
                   oleh <b> PIHAK PERTAMA </b> berdasarkan <b> PERJANJIAN </b> ini untuk jangka waktu selama {!period} ({!terbilang}) bulan terhitung
                   mulai tanggal {!startDateStr} sampai dengan {!EndDateStr}.
            </div>
        </div>
                        <table border = "1" align="right" style="margin-top:75px; margin-right:30px; font-size:9pt;">
                        <tr>
                        <td style="padding:2.5px;">PKWT No. : {!currentLetterNo} <br/>Hal. 1 dari 5 </td>
                        <td style="padding-left:10px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                        </tr>
                        </table>
            </div>
        <div class="tulisan" style="margin-left:12px;margin-top:118px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
    </section>
<!--halaman 2-->
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
    <div class="tulisan">
       <div class="row" style="margin-left:3.5px; margin-top:60px;">
        <div class="col-xs-1" style="width:1%;">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                   Jika salah satu pihak hendak mengakhiri <b>PERJANJIAN</b> ini sebelum berakhirnya jangka waktu
       <b>PERJANJIAN</b>, maka pihak yang menghendaki berakhirnya <b>PERJANJIAN</b> wajib memberitahukan
       kepada pihak lainnya sekurang-kurangnya 30 (tiga puluh) hari kalender sebelum tanggal
       berakhirnya <b>PERJANJIAN</b> yang dikehendakinya.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
        <div class="col-xs-1" style="width:1%;">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                  Setelah berakhirnya <b>PERJANJIAN</b> ini, <b>PIHAK KEDUA</b> sepakat untuk tidak mengajukan tuntutan ataupun 
                  gugatan terhadap <b>PIHAK PERTAMA</b> atas syarat dan ketentuan dalam <b>PERJANJIAN</b> ini. 
            </div>
        </div>
              <div class="col-xs-15" style="margin-top:10px;">
                 <div align="center"><b> Pasal  2 </b></div>
                 <p align="center"><b> POSISI DAN JABATAN </b></p>
              </div> 
               
               <div class="col-xs-12" style="margin-bottom:10px;margin-top:10px; margin-left:3.5px; text-align:justify; width:700px;">
                 <b>PIHAK KEDUA</b> setuju untuk bekerja sebagai <i><b>{!jobTitles}</b></i> dengan <i>Job Grade</i>
                   <b>{!jobgrade}</b> pada unit kerja <i><b>{!unitkrj}</b></i> dan berkedudukan di <b>{!workLocationEmp}</b>.
               </div>
              
               <div class="col-xs-15" style="margin-bottom:10px;margin-top:10px;">
                <div align="center"><b> Pasal 3 </b></div>
                <p align="center"><b> WAKTU KERJA DAN ISTIRAHAT </b></p>
               </div> 
               <div class="row" style="margin-left:3.5px; margin-top:16px;">
        <div class="col-xs-1" style="width:1%;">1.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                   Hari kerja yang berlaku di <b>PIHAK PERTAMA</b> adalah 5 (lima) hari kerja dari Senin sampai dengan Jumat
       untuk Karyawan di Kantor Pusat &amp; Kantor Wilayah sedangkan  6 (enam) hari kerja dari Senin sampai dengan Sabtu untuk Karyawan
       di Kantor Cabang.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
        <div class="col-xs-1" style="width:1%;">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    Jam kerja :
            </div>
        </div>
               <div class="col-xs-15" style="margin-bottom:10px;">
               </div>  
                 <div class="col-xs-12">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  <b> Kantor Pusat dan Kantor Wilayah :</b>
                 <table><br/>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Senin s/d.  Jum’at</td><td>&nbsp;:&nbsp;&nbsp;</td><td> Pukul 08.30 – Pukul 17.30 waktu setempat </td></tr>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  </td><td>&nbsp;&nbsp;&nbsp;</td><td> (Istirahat Pukul 12.00 – 13.00 waktu setempat)</td></tr>
                  </table>
               </div>  
               
                <div class="col-xs-12" style="margin-top:15px; margin-bottom:10px;">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>Kantor Cabang  : </b>
                 
                 <table><br/>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Senin s/d. Jum’at</td><td>&nbsp;:&nbsp;&nbsp;</td><td> Pukul 08.30 – Pukul  16.30 waktu setempat </td></tr>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Sabtu </td><td>&nbsp;:&nbsp;&nbsp;</td><td> Pukul 08.30 – Pukul  14.30 waktu setempat</td></tr>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </td><td>&nbsp;&nbsp;&nbsp;</td><td> (Istirahat Pukul 12.00 – 13.00 waktu setempat)</td></tr>
                  </table>
               </div>
               
        <div class="row" style="margin-left:3.5px; margin-top:16px;">
        <div class="col-xs-1" style="width:1%;">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                <b>PIHAK PERTAMA</b> berhak menugaskan <b>PIHAK KEDUA</b> untuk bekerja lembur diluar jam kerja atau hari kerja apabila diperlukan sesuai dengan kebutuhan <b>PIHAK PERTAMA</b> dengan mengacu pada ketentuan Peraturan Perusahaan.
            </div>
        </div>
        <div class="col-xs-15" style="margin-bottom:10px;margin-top:10px;">
            <div align="center"><b> Pasal  4 </b></div>
                <p align="center"><b> EVALUASI KERJA  </b></p>
             </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">1.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                   <b>PIHAK PERTAMA</b> berhak melakukan evaluasi kerja secara berkala atas kinerja <b>PIHAK KEDUA</b> setelah
       <b>PIHAK KEDUA</b> bekerja selama 3 (tiga) bulan, 6 (enam) bulan dan atau 12 (dua belas) bulan sejak
       tanggal Perjanjian ini. 
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    Evaluasi kerja yang dilakukan <b>PIHAK PERTAMA</b> terhadap <b>PIHAK KEDUA</b> berdasarkan standar kinerja
                yang dituangkan melalui <i>Key Performance Indicators</i> atau ukuran keberhasilan yang ditetapkan oleh
       <b>PIHAK PERTAMA</b>.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    <b>PIHAK PERTAMA</b> berhak mengakhiri <b>PERJANJIAN</b> ini apabila hasil evaluasi kerja <b>PIHAK KEDUA</b> tidak memenuhi standar kinerja yang ditetapkan <b>PIHAK PERTAMA</b>.
            </div>
        </div>
                        <table border = "1" align="right" style="margin-top:80px; margin-right:30px; font-size:9pt;">
                        <tr>
                        <td style="padding:2.5px;">PKWT No. : {!currentLetterNo} <br/>Hal. 2 dari 5 </td>
                        <td style="padding-left:10px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                        </tr>
                        </table>
    </div>
    <div class="tulisan" style="margin-left:12px;margin-top:121px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
    </section>
<!--halaman 3-->
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
    <div class="tulisan">
        <div class="col-xs-15" style="margin-bottom:10px;margin-top:60px;">
                 <div align="center"><b> Pasal  5 </b></div>
                 <p align="center"><b> TUGAS DAN KEWAJIBAN  </b></p>
               </div> 
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">1.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    <b>PIHAK PERTAMA</b> yang diwakilkan oleh Atasan langsung <b>PIHAK KEDUA</b> akan memberikan uraian tugas, kewajiban dan tanggung jawab <b>PIHAK KEDUA</b> sesuai ketentuan dalam Pasal 2 <b>PERJANJIAN</b>.
            </div>
        </div>      
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                     <b>PIHAK KEDUA</b> wajib mematuhi Peraturan Perusahaan, kebijakan dan ketentuan lain yang berlaku dan wajib menjaga nama baik <b>PIHAK PERTAMA</b>.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                Selama masa <b>PERJANJIAN</b> atau selama hubungan kerja antara <b>PARA PIHAK</b> masih berlangsung, <b>PIHAK KEDUA</b> dilarang terkait hubungan kerja dengan Perusahaan lain dan/atau menjalankan kegiatan yang sejenis.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">4.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                Selama berlakunya <b>PERJANJIAN</b> ini maupun setelah berakhirnya <b>PERJANJIAN</b> ini, <b>PIHAK KEDUA</b> wajib menjaga kerahasiaan data, dokumen atau informasi milik <b>PIHAK PERTAMA</b> dan <b>PIHAK KEDUA</b> dilarang memberitahukannya kepada siapapun juga tanpa persetujuan tertulis dari <b>PIHAK PERTAMA</b>.
            </div>
        </div>
             
              <div class="col-xs-15" style="margin-bottom:10px;margin-top:10px;">
                <div align="center"><b> Pasal 6 </b></div>
                <p align="center"><b> PENGUPAHAN </b></p>
              </div> 
               
            <div class="row" style="margin-left:3.5px; margin-top:12px;">
                <div class="col-xs-1" style="width:1%;">1.</div>
                <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                          Selama dipekerjakan oleh <b>PIHAK PERTAMA</b>, <b>PIHAK KEDUA</b> akan mendapatkan imbalan (upah) dengan perincian sebagai berikut :
            </div>
        </div>
             <div class="row">
             <div class="col-xs-8 col-xs-offset-2" style="margin-top:10px;" align="center">
                 <table border= "1">
                      <tr>
                        <th style="text-align:center; padding:1px;" > Perincian </th>
                        <th style="text-align:center; padding:1px;"  colspan="2">Jumlah ( Rp )</th>
                      </tr>
                    <apex:repeat value="{!Salary}" var="e">
                      <tr>
                        <td>{!e.Element}</td>
                          <td align="right"><span class="numbers">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {!e.Values},-</span></td>
                        <td> /bulan </td>
                      </tr>
                        </apex:repeat>
                  </table>
              </div>
              </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                     <b>PIHAK PERTAMA</b> berhak memberitahukan tunjangan lainnya kepada <b>PIHAK KEDUA</b> sesuai dengan kebijakan yang ditetapkan dan berlaku di <b>PIHAK PERTAMA</b> dan diatur secara tersendiri.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                     Pembayaran upah oleh <b>PIHAK PERTAMA</b> dilakukan dengan cara transfer ke rekening <b>PIHAK KEDUA</b> di Bank Mandiri.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">4.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    <b>PIHAK KEDUA</b> wajib membuka rekening pada Bank Mandiri.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">5.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    Apabila <b>PIHAK KEDUA</b> tidak membuka rekening pada Bank Mandiri, maka <b>PIHAK PERTAMA</b> berhak 
                    untuk menunda pembayaran upah <b>PIHAK KEDUA</b>. 
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">6.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    <b>PIHAK PERTAMA</b> memberikan tunjangan kesehatan kepada <b>PIHAK KEDUA</b> sesuai dengan kebijakan yang 
                    ditetapkan dan berlaku pada <b>PIHAK PERTAMA</b>. 
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">7.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                   Pajak Penghasilan <b>PIHAK KEDUA</b> ditanggung oleh <b>PIHAK PERTAMA</b>, dan dibayarkan setiap bulannya 
                   oleh <b>PIHAK PERTAMA</b>. 
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%;">8.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                   Perhitungan upah untuk <b>PIHAK KEDUA</b> oleh <b>PIHAK PERTAMA</b> dilakukan dengan syarat dan ketentuan
                   sebagai berikut : 
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">a</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Setelah <b>PIHAK KEDUA</b> menandatangani <b>PERJANJIAN</b> dan bekerja efektif 
                    pada tanggal yang ditentukan dalam <b>PERJANJIAN</b>.
            </div>
        </div>
        <div class="row" style="margin-left:34px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%">b.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Apabila <b>PIHAK KEDUA</b> mulai bekerja pada periode tanggal 1 (satu) sampai dengan tanggal 15 (lima belas) bulan berjalan, 
                    maka upah akan dibayarkan <b>PIHAK PERTAMA</b> kepada <b>PIHAK KEDUA</b> pada bulan yang sama.
            </div>
        </div>
                <div>
                        <table border = "1" align="right" style="margin-top:35px; margin-right:30px; font-size:9pt;">
                        <tr>
                        <td style="padding:2.5px;">PKWT No. : {!currentLetterNo} <br/>Hal. 3 dari 5 </td>
                        <td style="padding-left:10px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                        </tr>
                        </table>
           </div>
    </div>
    <div class="tulisan" style="margin-left:12px;margin-top:76px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
    </section>
<!--halaman 4-->
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
    <div class="tulisan">

        <div class="row" style="margin-left:3.5px; margin-top:60px;">
         <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">c.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Apabila <b>PIHAK KEDUA</b> mulai bekerja pada periode setelah tanggal 1 (satu) bulan berjalan sampai dengan tanggal 15 (lima belas) bulan berjalan, 
                    maka upah akan dibayarkan <b>PIHAK PERTAMA</b> kepada <b>PIHAK KEDUA</b> secara proporsional pada bulan yang sama.
            </div>
        </div>
        <div class="row" style="margin-left:34px; margin-top:12px;">
            <div class="col-xs-1" style="width:1%">d.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Apabila <b>PIHAK KEDUA</b> mulai bekerja setelah tanggal 15 (lima belas) bulan berjalan, maka 
                    upah akan dibayarkan <b>PIHAK PERTAMA</b> kepada <b>PIHAK KEDUA</b> pada bulan berikutnya.
            </div>
        </div> 
        </div>
            <div class="row" style="margin-left:3.5px; margin-top:10px;">
            <div class="col-xs-1" style="width:1%;">9.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    Iuran Badan Penyelenggara Jaminan Sosial (BPJS) diambil dari iuran <b>PIHAK PERTAMA</b> dan <b>PIHAK 
                    KEDUA</b> berdasarkan upah (gaji pokok dan tunjangan tetap) dengan rincian sebagai berikut: 
            </div>
        </div>
               <div class="row">
                   <div class="col-sm-1" style="margin-left:65px;">&nbsp;</div>
                  	<div class="col-sm-1" style="margin-left:65px; position: absolute;">a. </div>
                  </div>
                  <div class="row" style="padding-left:0px;">
                  <div class="col-sm-11 col-md-10" style="margin-left:90px;" align="left">
                     <table border= "1">
                          <tr>
                            <th style="padding-left:2px;"> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;BPJS KETENAGAKERJAAN &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
                            <th style="text-align:center;">&nbsp; IURAN &nbsp;&nbsp; <br/> &nbsp; PIHAK PERTAMA &nbsp;</th>
                            <th style="text-align:center;">&nbsp; IURAN &nbsp;&nbsp; <br/> &nbsp; PIHAK KEDUA &nbsp;</th>
                          </tr>
                          <tr>
                            <td>&nbsp;1. Jaminan Kecelakaan kerja &nbsp;</td>
                            <td align="center"> {!SettObj.JKK_Element__c}% </td>
                            <td align="center"> - </td>
                          </tr>
                          <tr>
                            <td>&nbsp;2. Jaminan Kematian  </td>
                            <td align="center"> {!SettObj.JKM_Element__c}% </td>
                            <td align="center"> - </td>
                          </tr>
                           <tr>
                            <td>&nbsp;3. Jaminan Hari Tua</td>
                            <td align="center"> {!SettObj.JHTCOM_Element__c}% </td>
                            <td align="center"> {!SettObj.JHTEMP_Element__c}% </td>
                          </tr>
                          <tr>
                            <td>&nbsp;4. Jaminan Pensiun</td>
                            <td align="center"> {!SettObj.JPCOM_Element__c}% </td>
                            <td align="center"> {!SettObj.JPEMP_Element__c}% </td>
                          </tr>
                          <tr>
                            <td><b>&nbsp;Jumlah</b></td>
                            <td align="center"> <b>{!Total1}%</b> </td>
                            <td align="center"> <b>{!Total2}%</b> </td>
                          </tr>
                      </table>
                  </div>
              </div>
                <div class="row">
                          <div class="col-sm-1" style="margin-left:65px;">&nbsp;</div>
                  	<div class="col-sm-1" style="margin-left:65px; position: absolute;">b. </div>
                          </div>
                          <div class="row" style="padding-left:35px;">
                       <div class="col-sm-11 col-md-10" style="margin-left:55px;" align="left">
                         <table border= "1">
                              <tr>
                                <th style="padding-left:2px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;BPJS KESEHATAN </th>
                                <th style="text-align:center;">&nbsp; IURAN &nbsp;&nbsp; <br/> &nbsp; PIHAK PERTAMA &nbsp;</th>
                                <th style="text-align:center;">&nbsp; IURAN &nbsp;&nbsp; <br/> &nbsp; PIHAK KEDUA    &nbsp;</th>
                              </tr>
                              <tr>
                                <td>&nbsp;Jaminan Kesehatan <br/>(<i>Cover</i> Pasangan + Maks. 3 orang anak ) &nbsp;
                                </td>
                                <td align="center"> {!SettObj.JKCOM_Element__c}% </td>
                                <td align="center"> {!SettObj.JKEMP_Element__c}% </td>
                              </tr>
                              <tr>
                                <td>&nbsp;<b>Jumlah</b> </td>
                                <td align="center"> <b>{!SettObj.JKCOM_Element__c}%</b> </td>
                                <td align="center"> <b>{!SettObj.JKEMP_Element__c}%</b> </td>
                              </tr>
                              </table>
                          </div>
              	</div> 
              <div class="col-xs-12" style="margin-top:10px;">
                <div align="center"><b> Pasal 7 </b></div>
                <p align="center"><b> BERAKHIRNYA PERJANJIAN </b></p>
              </div>
        <div class="row" style="margin-left:3.5px;">
            <div class="col-xs-1" style="width:1%;">1.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                    <b>PERJANJIAN</b> akan berakhir karena sebab-sebab sebagai berikut :
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">a</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Apabila jangka waktu <b>PERJANJIAN</b> berakhir.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">b.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                     <b>PIHAK KEDUA</b> meninggal dunia.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">c.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Salah satu PIHAK mengakhiri <b>PERJANJIAN</b> sebelum berakhirnya jangka waktu <b>PERJANJIAN</b> sebagaimana diatur dalam Pasal 1 ayat (2) <b>PERJANJIAN</b>.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">d.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    <b>PIHAK KEDUA</b> tidak memenuhi standar kinerja sebagaimana diatur dalam Pasal 4 <b>PERJANJIAN</b>.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">e.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    <b>PIHAK KEDUA</b> tidak masuk kerja selama 5 (lima) hari kerja berturut-turut tanpa pemberitahuan tertulis dan/atau tanpa alasan yang dapat diterima dan telah dilakukan pemanggilan sebanyak 2 (dua) kali oleh <b>PIHAK PERTAMA</b>.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:10px;">
            <div class="col-xs-1" style="width:1%;">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                     Pemutusan hubungan kerja oleh <b>PIHAK PERTAMA</b> karena <b>PIHAK KEDUA</b> melanggar ketentuan 
                     Peraturan Perusahaan dan ketentuan ketenagakerjaan yang berlaku, seperti :
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">a</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Melakukan pencurian atau penggelapan.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">b.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Menganiaya, menghina secara kasar, atau mengancam Karyawan lain atau keluarganya.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">c.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Memberi keterangan palsu atau dipalsukan pada saat kesepakatan kerja ini dibuat.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">d.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Mabuk, madat, memakai obat bius atau narkotika di tempat kerja.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">e.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Merusak barang milik Perusahaan dengan sengaja atau karena kecerobohan.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">f.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Membongkar / membocorkan rahasia Perusahaan.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">g.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Melakukan tindakan pelecehan seksual dan atau asusila.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">h.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                   Membujuk Karyawan lain atau teman sekerja untuk melakukan tindakan yang bertentangan dengan hukum atau kesusilaan.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
        <div class="col-xs-1" style="width:1%">i.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                   Melawan perintah Atasan dengan alasan yang tidak dapat dipertanggungjawabkan.
            </div>
        </div>
                        <table border = "1" align="right" style="margin-top:60px; margin-right:30px; font-size:9pt;">
                        <tr>
                        <td style="padding:2.5px;">PKWT No. : {!currentLetterNo} <br/>Hal. 4 dari 5 </td>
                        <td style="padding-left:10px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                        </tr>
                        </table>
    </div>
    <div class="tulisan" style="margin-left:12px;margin-top:100px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
    </section>
<!--halaman 5-->
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
    <div class="tulisan">
        <div class="row" style="margin-left:34px; margin-top:60px;">
            <div class="col-xs-1" style="width:1%">j.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Melanggar ketentuan lain yang berlaku dalam Perusahaan dimana pelanggaran tersebut termasuk 
                    kategori pelanggaran berat.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">k.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Melanggar ketentuan dan hukum yang berlaku yang dibuktikan dengan putusan pengadilan yang 
                    memiliki kekuatan hukum tetap.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:10px;">
            <div class="col-xs-1" style="width:1%;">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                     Pemutusan hubungan kerja apabila <b>PIHAK PERTAMA</b> telah memberikan peringatan terakhir kepada <b>PIHAK KEDUA</b> dan <b>PIHAK 
                    KEDUA</b> masih melakukan perbuatan-perbuatan sebagai berikut :
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">a.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Sering tidak masuk kerja dengan alasan yang tak dapat dipertanggungjawabkan.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">b.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Tidak mencapai target yang telah ditetapkan.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">c.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                     Berkelahi di dalam lingkungan Perusahaan.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">d.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                      Berjudi di dalam lingkungan Perusahaan.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">e.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                     Melakukan pelanggaran tata tertib / disiplin kerja yang telah ditetapkan.
            </div>
        </div>

        <div class="row" style="margin-left:3.5px; margin-top:10px;">
            <div class="col-xs-1" style="width:1%;">4.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                     Berdasarkan Pemutusan Hubungan Kerja yang dikarenakan oleh hal-hal sebagaimana diuraikan pada Pasal ini, <b>PIHAK 
                    PERTAMA</b> tidak memiliki kewajiban untuk membayarkan kepada <b>PIHAK KEDUA</b> berupa :
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">a.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Uang pesangon.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">b.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Uang penghargaan masa kerja.
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">c.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                	Uang pengganti hak, dan/atau
            </div>
        </div>
        <div class="row" style="margin-left:34px;">
            <div class="col-xs-1" style="width:1%">d.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:6px;">
                    Uang ganti rugi atas sisa kontrak.
            </div>
        </div>
        
        <div class="col-xs-15" >
            <div align="center"><br/><b> Pasal 8 </b></div>
            <p align="center"><b> PENUTUP </b></p>
            </div>
        <div class="row" style="margin-left:3.5px; margin-top:10px;">
            <div class="col-xs-1" style="width:1%;">1.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
                Segala hal yang berkaitan dengan pengaturan hubungan kerja antara <b>PIHAK PERTAMA</b> dan <b>PIHAK KEDUA</b> yang belum tercantum di dalam <b>PERJANJIAN</b> ini maka diatur lebih lanjut pada Peraturan Perusahaan, Peraturan Internal Perusahaan, Surat Keputusan Direksi, dan/atau Peraturan Perundang-undangan yang berlaku di Negara Republik Indonesia.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:10px;">
            <div class="col-xs-1" style="width:1%;">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
				Apabila terjadi perselisihan, maka <b>PARA PIHAK</b> sepakat menyelesaikannya secara musyawarah untuk mufakat.
            </div>
        </div>
        <div class="row" style="margin-left:3.5px; margin-top:10px;">
            <div class="col-xs-1" style="width:1%;">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:10px;">
				    Apabila sebagian dari ketentuan - ketentuan dalam <b>PERJANJIAN</b> ini bertentangan dengan peraturan
                    perundang - undangan yang berlaku atau tidak dapat dilaksanakan karena ketentuan hukum dan peraturan
                    perundang - undangan, maka hal ini tidak mempengaruhi keabsahan dan pelaksanaan dari ketentuan - ketentuan lain dalam <b>PERJANJIAN</b>.
         </div>
        </div>
        <div class="row" style="margin-top:12px; margin-left:3.5px;">
            <div class="col-xs-12" style="margin-bottom:20px; margin-left:30px; width:670px; text-align:justify;">
                    Demikian <b>PERJANJIAN</b> ini dibuat rangkap 2 (dua), masing-masing bermaterai cukup dan mempunyai kekuatan hukum yang sama di antara <b>PARA PIHAK</b>.
            </div>
        </div>

             
        <div class="row">
            <div class="col-xs-12 col-xs-offset-2" style="margin-top:15px; margin-left:20px;">
                 <table>
                      <br/><br/>
                      <tr>
                        <td align="left"> <b>PIHAK PERTAMA</b>,</td>
                        <td align="left" style="padding-left:220px;"><b>PIHAK KEDUA</b>, </td>
                      </tr>
                      <tr>
                          <td align="left" style="padding-top:120px;"><b><u>{!ttdPihakPertamaName}</u></b></td>
                          <td align="left" style="padding-left:220px;padding-top:120px;"><u><b>{!namakry}</b></u></td>
                      </tr>
                      <tr>
                        <td align="left"><i>{!ttdPihakPertamaPosition}</i></td>
                      </tr>
                  </table>
              </div>
        </div>
            <div class="row">
                <div class="col-sm-12" align="right">
                        <table border = "1" style="margin-top:45px; margin-right:30px; font-size:9pt;">
                        <tr>
                        <td style="padding:2.5px;">PKWT No. : {!currentLetterNo} <br/>Hal. 5 dari 5 </td>
                        <td style="padding-left:10px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                        </tr>
                        </table>
                </div>
            </div>
    </div>
    <div class="tulisan" style="margin-left:12px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
    </section>
</body>
 <!--</apex:repeat>-->
   </apex:form>

  
     <script>
     
       $.fn.digits = function(){ 
                return this.each(function(){ 
                    $(this).text( $(this).text().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1.") ); 
                })
            }
          $(".numbers").digits();
            $(function() {
            $('.show-me').hover(function() { 
                $('.print-header').fadeIn(); 
            });
            $('.print-header').hover(function() { 
                $(".print-header").css("display","block");  
            }, function() { 
                $('.print-header').fadeOut();   
            });
         });
        function myFunction() {
            $('.print-hide').hide();
            window.print();
            $('.print-hide').show();
        }
            
     </script>
</apex:page>