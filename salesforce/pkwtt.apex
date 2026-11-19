<apex:page controller="PKWTTController" sidebar="false" showHeader="false" standardStylesheets="false" action="{!getLetterNumber}">
<link href="{!URLFOR($Resource.bootstrap, 'bootstrap-3.3.7-dist/css/bootstrap.css')}" rel="stylesheet"/>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/normalize/7.0.0/normalize.min.css"/>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/paper-css/0.4.1/paper.css"/>
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.1.1/jquery.min.js"></script>
<script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/js/bootstrap.min.js"></script>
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
        font-size:10.5pt;
        font-family: "Times New Roman";
        }
        .tulisan {
        font-family: "Times New Roman";
        font-size:11pt;
        line-height:normal;
        }
</style>

  <apex:form >
      <script src="{!URLFOR($Resource.JqueryJS)}" />
      <span class="print-hide">
        <div class="show-me">
        </div>
        <div class="print-header">
            <button class="btn btn-primary" onclick ="myFunction()" id="myButton"><span class="glyphicon glyphicon-print"></span> Print</button>
        </div>
    </span> 
<!--halaman 1-->
<body class="A4">
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
     <div class="contain" id="print">
        <div class="row">
            <div align="center" style="font-size:13pt;"><b> PERJANJIAN KERJA WAKTU TIDAK TERTENTU </b></div>
            <p align="center" style="font-size:12pt;"><b>No. : {!currentLetterNo}</b></p>
        </div> 
             
        <div class="row" style="font-size:11pt;line-height:normal;">
             <div class="col-xs-12" style="margin-bottom:10px;margin-top:10px;width:700px;margin-left:30px;">
                 <br/><b> PERJANJIAN KERJA WAKTU TIDAK TERTENTU </b>(untuk selanjutnya disebut <b>”PERJANJIAN”</b>) ini dibuat dan ditandatangani pada hari ini {!dayinIndonesia}, {!startDateStr} di {!workLocationEmp} oleh dan antara: 
             </div>
        </div>
        <div class="row" style="margin-left:16px;font-size:11pt;line-height:normal;">
            <div class="col-lg-12">
                <table style="text-align:justify; width:650px;">
                <tr>
                    <td style="vertical-align:top;"><b>I.</b></td>
                        <td style="padding-left:22px;"><b>PT. MANDIRI TUNAS FINANCE</b>, suatu Perseroan Terbatas yang didirikan berdasarkan hukum Negara Republik
                Indonesia, berkedudukan di Jakarta, Graha Mandiri Lantai 3A, Jalan Imam Bonjol No.61, Kelurahan Menteng, Kecamatan Menteng, Kotamadya Jakarta Pusat, dalam hal ini diwakili oleh :</td>
                </tr>
                </table>
            </div>
        </div>      
        <div class="row" style="margin-top:10px;margin-left:32px;">                                                                                                                                                 
             <div class="col-xs-12">
                 
                <table style="width:100%" >
                <tr>
                <td>&nbsp;</td>                                                                                                                               
                <td style="padding-left:6px; width:170px;">Nama</td>
                <td> :</td>
                <td style="padding-left:5px;"><b>{!picName}</b></td>
                </tr>
                <tr>
                    <td></td>
                    <td style="padding-left:6px;">Jabatan </td>
                    <td> :</td>
                    <td style="padding-left:5px;"><b>{!jabatan}</b></td>
                  </tr>
                </table>
             </div>
        </div>
        <div class="row" style="font-size:11pt;line-height:normal;">
            <div class="col-xs-12" style="width:718px;text-align:justify; padding-left:78px; padding-right:20px; margin-top:10px;">
                Berdasarkan Surat Kuasa dari {!suratKuasaName}, dengan jabatannya selaku <i>{!suratKuasaPosition}</i>, dengan nomor {!letterno}
                    tanggal {!lettertgl} oleh karena itu sah bertindak untuk dan atas nama PT Mandiri Tunas Finance, untuk selanjutnya disebut "<b>PIHAK PERTAMA</b>"
            </div>
        </div>
        <!--
        <div class="row" style="margin-top:5px;margin-left:12px;">
            <div class="col-xs-12" style="width:710px;">
                <table style="width:100%" >
                <tr>
                    <td><b>II.</b></td>                                                                                                                               
                	<td style="padding-left:20px; width:175px;">Nama Lengkap</td>
                	<td> :</td>
                	<td style="padding-left:3px;"><b>{!namakry}</b></td>
                </tr>
                <tr>
                    <td></td>
                    <td style="padding-left:20px;">Tempat dan Tanggal Lahir</td>
                    <td> :</td>
                    <td style="padding-left:3px;"><b>{!tgl_lhr}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style="padding-left:20px;">Jenis Kelamin </td>
                    <td>:</td>
                    <td style="padding-left:3px;"><b>{!gender}</b></td>
                </tr>
                <tr>
                    <td></td>
                    <td style="padding-left:20px;">No. Induk Kependudukan </td>
                    <td style="vertical-align:top;"> :</td>
                    <td style="padding-left:3px; vertical-align:top;"><b>{!ktp}</b></td>
                </tr>
                <tr>
                    <td></td>
                    <td style="padding-left:20px; vertical-align:top;">Alamat </td>
                    <td style="vertical-align:top;"> :</td>
                    <td style="padding-left:3px;"><b>{!Address}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td>
                    </tr>
                </table>
            </div>
        </div>
        --->
                    <div class="row" style="margin-top:5px; margin-left:17px;">
                <!---<div class="col-lg-12" style="width:710px;">--->
                <div class="col-lg-12">
                 <!--<table style="width:100%;">--->
                 <table>
                  <tr>
                    <td><b>II.</b></td>
                    <td style="padding-left:15px; width:175px">Nama Lengkap</td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px;"><b>{!namakry}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style="padding-left:15px;">Tempat dan Tanggal Lahir</td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px;"><b>{!tgl_lhr}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style="padding-left:15px;">Jenis Kelamin </td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px;"><b>{!gender}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td  style="padding-left:15px;">No. Induk Kependudukan </td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px; vertical-align:top;"><b>{!ktp}</b></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style="padding-left:15px; vertical-align:top;">Alamat </td>
                    <td style="vertical-align:top;">&nbsp;:</td>
                    <td style="padding-left:5px;"><b>{!Address}</b></td>
                  </tr>

                 </table>
             </div>
         </div>
        <div class="row" style="margin-left:20px;">
                <div class="col-xs-15" style="margin-top:10px;"> 
                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Untuk selanjutnya disebut <b>”PIHAK KEDUA”</b>.
                 <div class="col-xs-12" style="margin-top:7px;"><b>PIHAK PERTAMA</b> dan <b>PIHAK KEDUA</b> untuk selanjutnya secara bersama-sama disebut <b>“PARA PIHAK”.</b></div>
                 <div class="col-xs-12" style="margin-top:7px;font-size:11pt;line-height:normal;"><b>PARA PIHAK </b>dalam hal ini sepakat untuk terikat dalam <b>PERJANJIAN</b> dengan syarat-syarat dan ketentuan sebagai berikut :</div>
                </div>
        </div>
        <div class="col-xs-15" style="margin-bottom:10px;padding-top:10px;">
            <div align="center"><b> Pasal  1 </b></div>
                <p align="center"><b> PENUNJUKAN DAN PENUGASAN </b></p>
        </div>
        <div class="row" style="font-size:11pt;line-height:normal;margin-left:20px;width:705px;">
            <div class="col-xs-1" style="width:1%">1.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                    <b>PIHAK PERTAMA </b> dengan ini menunjuk dan menugaskan <b> PIHAK KEDUA </b> untuk bekerja bagi
                    <b>PIHAK PERTAMA</b> sebagai <b><i>{!jobTitles}</i></b> dengan <i>Job Grade</i> <b>{!jobgrade}</b> pada unit kerja <b><i>{!unitkrj}</i></b> dan berkedudukan di <b>{!workLocationEmp}</b>.
            </div>
        </div>
        <div class="row" style="padding-right:40px;font-size:11pt;line-height:normal;">
            <div class="col-sm-12" align="right" style="margin-top:40px;">
                <table border= "1" style="font-size:9pt;">
                    <tr>
                    <td style="padding:2.5px;">Perjanjian Kerja : {!currentLetterNo} <br/>Hal. 1 dari 5 </td>
                    <td style="padding-left:50px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                    </tr>
                </table>                                                                                                                                                 
            </div>
                        <div class="tulisan" style="margin-left:12px;margin-top:5px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
        </div>
    </div>
    </section>
<!--halaman 2-->
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
    <div class="tulisan">
        <div class="row" style="margin-top:50px;margin-left:20px;width:695px;">
            <div class="col-xs-1" style="width:1%">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                Penunjukan ini terhitung sejak tanggal <b>{!startDateStr}</b> dengan masa percobaan selama {!periode} ({!period})
                bulan sampai dengan tanggal <b>{!endDateStr}</b> sesuai dengan peraturan ketenagakerjaan yang berlaku.
            </div>
        </div>
        <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
            <div class="col-xs-1" style="width:1%">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                <b>PIHAK PERTAMA</b> berhak menempatkan <b>PIHAK KEDUA</b> untuk sementara waktu maupun tetap di seluruh
                kantor cabang <b>PIHAK PERTAMA</b> yang akan diatur kemudian melalui surat keputusan tersendiri.
            </div>
        </div>
        <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
            <div class="col-xs-1" style="width:1%">4.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                Selama jam kerja <b>PIHAK KEDUA</b> bersedia menjalankan kewajiban dan tugas yang telah ditetapkan
                atasannya yang bertindak atas nama <b>PIHAK PERTAMA</b>, dengan tetap memperhatikan peraturan
                perundang-undangan yang berlaku.
            </div>
        </div>
    <div class="col-xs-15" style="margin-top:10px;">
        <div align="center"><b> Pasal 2 </b></div>
        <p align="center"><b> PENGUPAHAN </b></p>
    </div>
    <div class="row" style="margin-left:20px; width:690px;">
	        <div class="col-xs-1" style="width:1%">1.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                Selama dipekerjakan oleh <b>PIHAK PERTAMA</b>, <b>PIHAK KEDUA</b> berhak mandapatkan imbalan (upah) dengan perincian sebagai berikut :
            </div>
        </div>
             <div class="row">
             <div class="col-xs-8 col-xs-offset-2" style="margin-top:10px;" align="center">
                 <table border= "1">
                      <tr>
                        <th style="text-align:center;" > Perincian </th>
                        <th style="text-align:center;"  colspan="2">Jumlah ( Rp )</th>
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
            <div class="row" style="margin-top:12px;margin-left:20px;width:695px;">
            <div class="col-xs-1" style="width:1%">2.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                <b>PIHAK PERTAMA</b> berhak memberikan tunjangan lainnya kepada <b>PIHAK KEDUA</b> sesuai dengan kebijakan yang ditetapkan dan berlaku di <b>PIHAK PERTAMA</b> dan diatur secara tersendiri.
            </div>
        </div>
                    <div class="row" style="margin-top:12px;margin-left:20px;width:695px;">
            <div class="col-xs-1" style="width:1%">3.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                Pembayaran upah oleh <b>PIHAK PERTAMA</b> dilakukan dengan cara transfer ke rekening <b>PIHAK KEDUA</b> di Bank Mandiri.
            </div>
        </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">4.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK KEDUA</b> wajib membuka rekening pada Bank Mandiri.                    
                </div>
            </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">5.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Apabila <b>PIHAK KEDUA</b> tidak membuka rekening pada Bank Mandiri, maka <b>PIHAK PERTAMA</b> berhak untuk menunda pembayaran upah <b>PIHAK KEDUA</b>.
                </div>
            </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">6.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK PERTAMA</b> memberikan tunjangan kesehatan kepada <b>PIHAK KEDUA</b> sesuai dengan kebijakan yang ditetapkan dan berlaku pada <b>PIHAK PERTAMA</b>.
                </div>
            </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">7.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">                    
                        Pajak Penghasilan <b>PIHAK KEDUA</b> ditanggung oleh <b>PIHAK PERTAMA</b>, dan dibayarkan setiap bulannya oleh <b>PIHAK PERTAMA</b>.
                </div>
            </div>
               <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">8.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Perhitungan upah untuk <b>PIHAK KEDUA</b> oleh <b>PIHAK PERTAMA</b> dilakukan dengan syarat dan ketentuan
                        sebagai berikut :
                </div>
            </div>
            <div class="row" style="margin-left:50px;width:665px;margin-top:10px;">
            <div class="col-xs-1" style="width:1%">a.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                    Setelah <b>PIHAK KEDUA</b> menandatangani <b>PERJANJIAN</b> dan bekerja efektif pada tanggal yang
                    ditentukan dalam <b>PERJANJIAN</b>.
            </div>
        </div>
        <div class="row" style="margin-left:50px;width:665px;margin-top:10px;">
        <div class="col-xs-1" style="width:1%">b.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                    Apabila <b>PIHAK KEDUA</b> mulai bekerja pada periode tanggal 1 (satu) sampai dengan tanggal 15
                    (lima belas) bulan berjalan, maka upah akan dibayarkan <b>PIHAK PERTAMA</b> kepada 
               <b>PIHAK KEDUA</b> pada bulan yang sama.
            </div>
        </div>
        <div class="row" style="margin-left:50px;width:665px;margin-top:10px;">
        <div class="col-xs-1" style="width:1%">c.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                    Apabila <b>PIHAK KEDUA</b> mulai bekerja pada periode setelah tanggal 1 (satu) bulan berjalan sampai dengan tanggal 15 (lima belas) 
                    bulan berjalan, maka upah akan dibayarkan <b>PIHAK PERTAMA</b> kepada <b>PIHAK KEDUA</b> secara proporsional pada bulan yang sama.
            </div>
        </div>
        <div class="row" style="margin-left:50px;width:665px;margin-top:10px;">
        <div class="col-xs-1" style="width:1%">d.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                    Apabila <b>PIHAK KEDUA</b> mulai bekerja setelah tanggal 15 (lima belas) bulan berjalan, maka upah 
                    dibayarkan  <b>PIHAK PERTAMA</b> kepada <b>PIHAK KEDUA</b> pada bulan berikutnya. 
            </div>
        </div>
        <div class="row" style="padding-right:40px;font-size:11pt;line-height:normal;">
            <div class="col-sm-12" align="right" style="margin-top:60px;" position="fixed">
                <table border= "1" style="font-size:9pt;">
                    <tr>
                    <td style="padding:2.5px;">Perjanjian Kerja : {!currentLetterNo} <br/>Hal. 2 dari 5 </td>
                    <td style="padding-left:50px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                    </tr>
                </table>                                                                                                                                                 
            </div>
            <div class="tulisan" style="margin-left:12px;margin-top:5px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>

        </div>
    </div>
    </section>
<!--halaman 3-->
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
    <div class="tulisan">
                <div class="row" style="margin-top:50px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">9.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Iuran Badan Penyelenggara Jaminan Sosial (BPJS) diambil dari iuran <b>PIHAK PERTAMA</b> dan <b>PIHAK KEDUA</b> berdasarkan upah (gaji pokok dan tunjangan tetap) dengan rincian sebagai berikut:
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
               		<!--
                  <div class="row" style="margin-top: 10px;">
                      <div class="col-sm-1" style="margin-left:65px;width:0px;padding-right:0px;">a. </div>
                      <div class="col-sm-9 col-md-9" align="left">                         
                          <table border= "1" style="margin-left:15px; width:100%">
                              <tr>
                                <th style="padding-left:2px;padding-top:15px;"> &nbsp;&nbsp;BPJS KETENAGAKERJAAN &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
                                <th style="text-align:center;">&nbsp; IURAN PIHAK PERTAMA &nbsp;</th>
                                <th style="text-align:center;">&nbsp; IURAN PIHAK KEDUA    &nbsp;</th>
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
                                <td>&nbsp;<b>Jumlah</b></td>
                                <td align="center"> <b>{!Total1}%</b> </td>
                                <td align="center"> <b>{!Total2}%</b> </td>
                              </tr>
                          </table>                                
                      </div>
              </div>
              

               <div class="row" style="margin-top: 10px;">
               <div class="col-sm-1" style="margin-left:65px;width:0px;padding-right:0px;">b. </div>
               <div class="col-sm-9 col-md-9" align="left">
                 <table border= "1" style="margin-left:15px; width:100%">
                      <tr>
                        <th style="padding-left:2px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;BPJS KESEHATAN </th>
                        <th style="text-align:center;">&nbsp; IURAN PIHAK PERTAMA &nbsp;</th>
                        <th style="text-align:center;">&nbsp; IURAN PIHAK KEDUA    &nbsp;</th>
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
              </div>--->
               <div class="col-xs-15" style="margin-top:20px;">
                 <div align="center"><b> Pasal 3 </b></div>
                 <p align="center"><b> TUGAS DAN KEWAJIBAN  </b></p>
               </div> 
                 
              <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">1.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK PERTAMA</b> yang diwakilkan oleh Atasan langsung <b>PIHAK KEDUA</b> akan memberikan uraian 
                         tugas, kewajiban dan tanggung jawab <b>PIHAK KEDUA</b> sesuai ketentuan dalam Pasal I ayat (1) 
                         <b>PERJANJIAN</b>.                        
                </div>
            </div>
                         
                         <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">2.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK KEDUA</b> wajib mematuhi Peraturan Perusahaan, kebijakan dan ketentuan lain yang berlaku dan wajib menjaga nama baik <b>PIHAK PERTAMA</b>.
                </div>
            </div>
                         
              <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">3.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Selama masa <b>PERJANJIAN</b> atau selama hubungan kerja antara <b>PARA PIHAK</b> masih berlangsung, <b>PIHAK KEDUA</b> dilarang terikat hubungan kerja dengan perusahaan lain dan/atau menjalankan kegiatan yang sejenis.
                </div>
            </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">4.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Selama berlakunya <b>PERJANJIAN</b> ini maupun setelah berakhirnya <b>PERJANJIAN</b> ini, <b>PIHAK KEDUA</b> wajib menjaga kerahasiaan data, dokumen atau informasi milik <b>PIHAK PERTAMA</b> dan <b>PIHAK KEDUA</b> dilarang memberitahukannya kepada siapapun juga tanpa persetujuan tertulis dari <b>PIHAK PERTAMA</b>.                                
                </div>
            </div>
            
            
              
               <div class="col-xs-15" style="margin-bottom:10px;margin-top:10px;">
                 <div align="center"><b> Pasal 4 </b></div>
                 <p align="center"><b> WAKTU KERJA DAN ISTIRAHAT </b></p>
               </div>
                 
               <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">1.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Hari kerja yang berlaku di <b>PIHAK PERTAMA</b> adalah 5 (lima) hari kerja dari Senin sampai dengan
       Jumat untuk Karyawan di Kantor Pusat dan Kantor Wilayah sedangkan 6 (enam) hari kerja dari Senin sampai dengan Sabtu untuk
       Karyawan di Kantor Cabang.                        
                </div>
            </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">2.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Jam kerja :                       
                </div>
            </div>
            <div class="row" style="margin-left:15px;width:695px;">     
                 <div class="col-xs-12" style="margin-top:15px;">
                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  <b> Kantor Pusat dan Kantor Wilayah :</b>
                 <table><br/>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Senin s/d.  Jumat</td><td>&nbsp;:&nbsp;&nbsp;</td><td> Pukul 08.30 – 17.30 waktu setempat </td></tr>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  </td><td>&nbsp;&nbsp;&nbsp;</td><td> (Istirahat : Pukul 12.00 – 13.00 waktu setempat)</td></tr>
                  </table>
               </div>  
            </div>
            <div class="row" style="margin-left:15px;width:695px;">  
                <div class="col-xs-12">
                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>Kantor Cabang  : </b>
                 
                 <table><br/>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Senin s/d. Jumat</td><td>&nbsp;:&nbsp;&nbsp;</td><td> Pukul 08.30 – 16.30 waktu setempat </td></tr>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Sabtu </td><td>&nbsp;:&nbsp;&nbsp;</td><td> Pukul 08.30 – 14.30 waktu setempat</td></tr>
                  <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  </td><td>&nbsp;&nbsp;&nbsp;</td><td> (Istirahat : Pukul 12.00 – 13.00 waktu setempat)</td></tr>
                  </table>
                  </div>
            </div>
            <div class="row" style="padding-right:40px;font-size:11pt;line-height:normal;">
            <div class="col-sm-12" align="right" style="margin-top:50px;" position="fixed">
                <table border= "1" style="font-size:9pt;">
                    <tr>
                    <td style="padding:2.5px;">Perjanjian Kerja : {!currentLetterNo} <br/>Hal. 3 dari 5 </td>
                    <td style="padding-left:50px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                    </tr>
                </table>                                                                                                                                                 
            </div>
                        <div class="tulisan" style="margin-left:12px;margin-top:5px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
        </div>
    </div>
    </section>
<!--halaman 4-->
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
    <div class="tulisan">
            <div class="row" style="margin-top:50px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">3.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK PERTAMA</b> berhak menugaskan <b>PIHAK KEDUA</b> untuk bekerja lembur di luar jam kerja atau hari kerja apabila diperlukan sesuai dengan kebutuhan <b>PIHAK PERTAMA</b> dengan mengacu pada ketentuan Peraturan Perusahaan.
                </div>
            </div>

               <div class="col-xs-15" style="margin-bottom:10px;margin-top:10px;">
                 <div align="center"><b> Pasal  5 </b></div>
                 <p align="center"><b> EVALUASI KERJA </b></p>
               </div> 
               
               <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">1.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK PERTAMA</b> melakukan evaluasi kerja terhadap kinerja <b>PIHAK KEDUA</b>
                            setelah <b>PIHAK KEDUA</b> bekerja selama masa percobaan {!periode} ({!period}) bulan sejak tanggal <b>PERJANJIAN</b>.
                </div>
            </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">2.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Evaluasi kerja yang dilakukan <b>PIHAK PERTAMA</b> terhadap <b>PIHAK KEDUA</b> berdasarkan standar
                        kinerja yang dituangkan melalui <i>Key Performance Indicators</i> atau ukuran keberhasilan yang ditetapkan
                        oleh <b>PIHAK PERTAMA</b>.
                </div>
            </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">3.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK PERTAMA</b> berhak mengakhiri <b>PERJANJIAN</b> ini apabila hasil evaluasi kerja 
                        <b>PIHAK KEDUA</b> tidak memenuhi standar kinerja yang ditetapkan <b>PIHAK PERTAMA</b>. 
                </div>
            </div>
               <div class="col-xs-15" style="margin-bottom:10px;margin-top:20px;">
                 <div align="center"><b> Pasal 6 </b></div>
                 <p align="center"><b> CUTI TAHUNAN </b></p>
               </div>
               
               <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">1.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK KEDUA</b> berhak atas cuti tahunan selama 14 (empat belas) hari kerja setelah bekerja selama 12 (dua belas) bulan berturut - turut.
                </div>
            </div>
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">2.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK KEDUA</b> dapat menggunakan cuti tahunan setelah mendapat persetujuan atasannya yang
                        bertindak atas nama <b>PIHAK PERTAMA</b>.
                </div>
            </div>
             
              <div class="col-xs-15" style="margin-bottom:10px;margin-top:0px;">
                 <div align="center"><br/><b> Pasal 7 </b></div>
                 <p align="center"><b> PEMUTUSAN HUBUNGAN KERJA </b></p>
               </div> 
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">1.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                    Pemutusan hubungan kerja terjadi karena sebab - sebab sebagai berikut :
                </div>
            </div>
            <div class="row" style="margin-left:50px;width:665px;">
            <div class="col-xs-1" style="width:1%">a.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                    <b>PIHAK KEDUA</b> mengajukan permintaan pengunduran diri, secara tertulis atas kemauan sendiri
                    tanpa ada indikasi adanya tekanan/intimidasi dari <b>PIHAK PERTAMA</b>. Permintaan pengunduran diri secara
                    tertulis oleh <b>PIHAK KEDUA</b> dilakukan sekurang-kurangnya 30 (tiga puluh) hari kalender
               sebelum tanggal pengunduran diri yang dikehendakinya.
            </div>
        </div>
        <div class="row" style="margin-left:50px;width:665px;">
        <div class="col-xs-1" style="width:1%">b.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                    <b>PIHAK KEDUA</b> mencapai usia pensiun sesuai dengan ketentuan dalam Peraturan Perusahaan
               atau sesuai peraturan perundang - undangan yang berlaku.
            </div>
        </div>
        <div class="row" style="margin-left:50px;width:665px;">
        <div class="col-xs-1" style="width:1%">c.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                    <b>PIHAK KEDUA</b> meninggal dunia. 
            </div>
        </div>
        <div class="row" style="margin-left:50px;width:665px;">
        <div class="col-xs-1" style="width:1%">d.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                    <b>PIHAK KEDUA</b> tidak memenuhi standar kinerja sebagaimana diatur dalam Pasal 5 ayat (3). 
            </div>
        </div>
                    
        <div class="row" style="margin-left:50px;width:665px;">
        <div class="col-xs-1" style="width:1%">e.</div>
            <div class="col-xs-11" style="text-align:justify; margin-right:2px;">
                <b>PIHAK KEDUA</b> tidak masuk kerja selama 5 (lima) hari kerja berturut-turut tanpa pemberitahuan tertulis dan/atau tanpa alasan yang dapat diterima dan telah dilakukan pemanggilan sebanyak 2 (dua) kali oleh <b>PIHAK PERTAMA</b>. 
            </div>
        </div>
        <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">2.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK PERTAMA</b> berhak melakukan pemutusan hubungan kerja sesuai dengan peraturan yang berlaku
                        terhadap <b>PIHAK KEDUA</b>, apabila <b>PIHAK KEDUA</b> melakukan pelanggaran berat yang diatur dalam
       Peraturan Perusahaan atau melanggar ketentuan perundangan-undangan yang berlaku.
                </div>
            </div>
        <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">3.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        <b>PIHAK PERTAMA</b> berhak melakukan pemutusan hubungan kerja kepada <b>PIHAK KEDUA</b> yang akan
       dibuat dalam suatu surat tertulis minimal 30 (tiga puluh) hari kalender sebelum tanggal yang dikehendaki,
           apabila <b>PIHAK KEDUA</b> masih dalam masa percobaan dan <b>PIHAK PERTAMA</b> menilai <b>PIHAK
           KEDUA</b> tidak mampu menjalankan tugas dan kewajibannya.
                </div>
            </div>
        <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">4.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Apabila terjadi kejadian yang disebutkan dalam ayat (2) dan ayat (3) Pasal ini, <b>PIHAK PERTAMA</b> tidak
       berkewajiban untuk memberikan ganti rugi dan atau pesangon dan atau dalam bentuk apapun
       kepada <b>PIHAK KEDUA</b>.
                </div>
            </div>
            <div class="row" style="padding-right:40px;font-size:11pt;line-height:normal;">
            <div class="col-sm-12" align="right" style="margin-top:50px;" position="fixed">
                <table border= "1" style="font-size:9pt;">
                    <tr>
                    <td style="padding:2.5px;">Perjanjian Kerja : {!currentLetterNo} <br/>Hal. 4 dari 5 </td>
                    <td style="padding-left:50px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                    </tr>
                </table>                                                                                                                                                 
            </div>
                                <div class="tulisan" style="margin-left:12px;margin-top:5px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
        </div>
    </div>
    </section>
<!--halaman 5-->
    <section class="sheet padding-10mm">
    <div>
        <apex:image value="{!$Resource.Rahasia}" width="190px" height="50px;" alt="Description of image here"/>
    </div>
    <div class="tulisan">        
               <div class="col-xs-15" >
                 <div align="center"><br/><b> Pasal 8 </b></div>
                 <p align="center"><b> KEWAJIBAN PIHAK KEDUA SETELAH BERAKHIRNYA PERJANJIAN  </b></p>
               </div> 
            <div class="row" style="margin-left:20px;width:670px;">
              <div class="col-xs-12" style="margin-bottom:10px; text-align:justify;">
                 <b>PIHAK KEDUA</b> bersedia untuk memberikan bantuan yang wajar kepada <b>PIHAK PERTAMA</b> setelah <b>PERJANJIAN</b> ini berakhir yang berhubungan langsung dengan tugas dan kewajiban <b>PIHAK KEDUA</b> selama berlakunya Perjanjian, termasuk tetapi tidak terbatas pada memberikan pernyataan atau keterangan di pengadilan dan atau instansi pemerintah yang terkait.
               </div>
            </div>
               <div class="col-xs-15" style="margin-top:0px;">
                 <div align="center"><br/><b> Pasal 9 </b></div>
                 <p align="center"><b> PENUTUP</b></p>
               </div> 
            <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">1.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Segala hal yang berkaitan dengan pengaturan hubungan kerja antara <b>PIHAK PERTAMA</b> dan <b>PIHAK KEDUA</b> yang belum tercantum di dalam <b>PERJANJIAN</b> ini maka diatur lebih lanjut pada Peraturan Perusahaan, Peraturan Internal Perusahaan, Surat Keputusan Direksi, dan/atau Peraturan Perundang-undangan yang berlaku di Negara Republik Indonesia.
                </div>
            </div>
        <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">2.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Apabila terjadi perselisihan, maka <b>PARA PIHAK</b> sepakat menyelesaikannya secara musyawarah untuk mufakat.
                </div>
            </div>
        <div class="row" style="margin-top:10px;margin-left:20px;width:695px;">
                <div class="col-xs-1" style="width:1%">3.</div>
                    <div class="col-xs-11" style="text-align:justify; margin-right:4px;">
                        Apabila sebagian dari ketentuan-ketentuan dalam <b>PERJANJIAN</b> ini bertentangan dengan peraturan perundang-undangan yang berlaku atau tidak dapat dilaksanakan karena ketentuan hukum dan peraturan perundang-undangan, maka hal ini tidak mempengaruhi keabsahan dan pelaksanaan dari ketentuan-ketentuan lain dalam <b>PERJANJIAN</b>.
                </div>
            </div>            
               <div class="col-xs-12" style="margin-left:20px;width:670px;margin-bottom:10px;margin-top:10px; text-align:justify;">
                 <br/> Demikian <b>PERJANJIAN</b> ini dibuat dalam rangkap 2 (dua), masing-masing bermeterai cukup dan mempunyai kekuatan hukum yang sama diantara <b>PARA PIHAK</b>.
               </div>
             <!---
             <div class="col-xs-12" style="margin-left:20px;width:670px;margin-bottom:10px;margin-top:10px;">
                 <br/>{!letterCity}, {!letterDate}
             </div>--->
        <div class="row">
            <div class="col-xs-12" style="margin-top:15px; padding-left: 55px;">
                <table>
                      <br/><br/>
                      <tr>
                        <td align="left"><b>PIHAK PERTAMA,</b></td>
                        <td align="left" style="padding-left:230px;"><b>PIHAK  KEDUA,</b></td>
                      </tr>
                      <tr>
                        <td align="left" style="padding-top:130px;"> <strong><u>{!letterPIC}</u></strong></td>
                        <td align="left" style="padding-left:230px;padding-top:130px;"><u><strong>{!namakry}</strong></u></td>
                      </tr>
                      <tr>
                          <td align="left"><i>{!jobtitle}</i></td>
                        <!---<td align="right" style="padding-left:200px;">Karyawan</td>--->
                      </tr>
                  </table>
              </div>
        </div>
        <div class="row">
            <div class="col-xs-12 col-xs-offset-2" style="margin-top:15px;">
            </div>
        </div>
             <div class="row" style="padding-right:40px;font-size:11pt;line-height:normal;">
            <div class="col-sm-12" align="right" style="margin-top:205px;" position="fixed">
                <table border= "1" style="font-size:9pt;">
                    <tr>
                    <td style="padding:2.5px;">Perjanjian Kerja : {!currentLetterNo} <br/>Hal. 5 dari 5 </td>
                    <td style="padding-left:50px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                    </tr>
                </table>                                                                                                                                                 
            </div>
                                <div class="tulisan" style="margin-left:12px;margin-top:5px;font-size:8.6pt;"><span style="float:right;padding-right:33px;">Printed by HC EAZY</span></div>
        </div>
    </div>
    </section>
    <script>
     
       $.fn.digits = function(){ 
                return this.each(function(){ 
                    $(this).text( $(this).text().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,") ); 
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
</body>
</apex:form>
</apex:page>