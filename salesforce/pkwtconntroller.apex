public class PKWTController {
    public HRPERADDRESS__c AddrObj {get;set;}
    public list<HREMPASSIGNMENT__c> AssignObj {get;set;}
    public list<HREMPINFO__c> AssignObjDirect {get;set;}
    public list<HREMPASSIGNMENT__c> AssignObjDirectBod {get;set;}
    public list<PYEMPELEMENT__c> EmploymentObj {get;set;}
    public list<PYEMPELEMENTDETAIL__c> EmploymentDet {get;set;}
    public list<STSETWORKLOCATION__c> setworkloc {get;set;}
    public list<REGIONAL__c> regional {get;set;}
    public PYSETTING__c SettObj {get;set;}
    public list<Wrapper> wrapperList {get;set;}
    public string recId {get;set;}
    public string letterCity {get;set;}
    public string letterPIC {get;set;}
    public string jobTitle {get;set;}
    public integer period {get;set;}
    public string letterDate {get;set;}
    public string letterDt {get;set;}
    public string startDateStr{get;set;}
    public string endDateStr{get;set;}    
    public string place_DOB {get;set;}
    public string Address {get;set;}
    public string currentLetterNo {get;set;}
    public string jabatan {get;set;}
    public string picName {get;set;}
    public string ttdPihakPertamaName {get;set;}
    public string ttdPihakPertamaPosition {get;set;}
    public decimal jkk {get;set;}
    public decimal jkm {get;set;}
    public decimal jhtcom {get;set;}
    public decimal jpcom {get;set;}
    public decimal jhtemp {get;set;}
    public decimal jpemp {get;set;}
    public decimal Total1 {get;set;}
    public decimal Total2 {get;set;}
    public double Value {get;set;}
    public string PayEmploy {get;set;}
    public string letter {get;set;}
    public string namakry {get;set;}
    public string gender {get;set;}
    public string tgl_lhr {get;set;}
    public string ktp {get;set;}
    public string empNo {get;set;}
    public string status {get;set;}
    public string posisi {get;set;}
    public string jobgrade {get;set;}
    public string unitkrj {get;set;}
    public string tempat {get;set;}
    public string level {get;set;}
    public string lokasi {get;set;}
    public string lokasiName {get;set;}
    public string lokasiType {get;set;}
    public string directPosition {get;set;}
    public date startDate {get;set;}
    public string elemen {get;set;}
    public double nilai {get;set;}
    public string terbilang {get;set;}
    public string lettersurat {get;set;}
    public string letterno {get;set;}
    public string lettertgl {get;set;}
    public string suratKuasaName {get;set;}
    public string suratKuasaPosition {get;set;}
    public string organizationName {get;set;}
    public string organizationGroup {get;set;}
    public string dayinWord {get;set;}
    public string dayinIndonesia {get;set;}
    public string directSupervisorDept {get;set;}
    public string directSupervisorBod {get;set;}
    public string directSupervisorBodName {get;set;}
    public string workLocationEmp {get;set;}
    public string nodeptHC {get;set;}
    public string jobTitles {get;set;}
    map<string, PYEMPELEMENT__c> PYEMPELEMENTMAP = new map<string, PYEMPELEMENT__c>();
    map<string, PYEMPELEMENTDETAIL__c> PYEMPELEMENTDET = new map<string, PYEMPELEMENTDETAIL__c>();
    public map<string,string> dayMap = new map<string,string>{'Monday' => 'Senin', 'Tuesday' => 'Selasa', 'Wednesday' => 'Rabu', 'Thursday' => 'Kamis', 'Friday' => 'Jumat', 'Saturday' => 'Sabtu', 'Sunday' => 'Minggu'};                                                                                                                         

    public map<integer,string> monthMap = new map<integer,string>{1 => 'Januari', 2 => 'Februari', 3 => 'Maret', 4 => 'April', 5 => 'Mei', 6 => 'Juni', 7 => 'Juli',  8 => 'Agustus', 9 => 'September', 10 => 'Oktober', 11 => 'November', 12 => 'Desember'};
        public map<integer,string> periodMap = new map<integer,string>{0 => 'nol', 1 => 'satu', 2 => 'dua', 3 => 'tiga', 4 => 'empat', 5 => 'lima', 6 => 'enam', 7 => 'tujuh',
                                                                  8 => 'delapan', 9 => 'sembilan', 10 => 'sepuluh', 11 => 'sebelas', 12 => 'dua belas'};
    public map<integer,string> bulanInRomawiMap = new map<integer,string>{01 => 'I', 02 => 'II', 03 => 'III', 04 => 'IV', 05 => 'V', 06 => 'VI', 07 => 'VII',
                                                                          08 => 'VIII', 09 => 'IX', 10 => 'X', 11 => 'XI', 12 => 'XII'};

        public static String angkaToTerbilang(integer angka){
        string[] huruf = new string[] {'','Satu','Dua','Tiga','Empat','Lima','Enam','Tujuh','Delapan','Sembilan','Sepuluh','Sebelas'};
        if(angka<12)
        {
          return huruf[integer.valueOf(angka)];
        }
        if(angka>=12 && angka <=19)
        {
            return huruf[math.mod(integer.valueOf(angka),10)] +' belas ';
        }
        if(angka>=20 && angka <100)
        {
            return huruf[integer.valueOf(angka)/10] +' Puluh '+huruf[math.mod(integer.valueOf(angka),10)];
        }
        return '';
    }
    
    public PKWTController() {
        EmploymentObj = new list<PYEMPELEMENT__c>();
        EmploymentDet = new list<PYEMPELEMENTDETAIL__c>();
        string month = '';
        string monthend = '';
        integer bulan;
        integer tahun;
        integer periodmth;
        date endperiod;
        letterDate      = '............';
        letterCity      = '............';
        letterPIC       = '............';
        lettersurat             = '............';
        letterno                = '............';
        lettertgl               = '............';
        //jobTitle      = '............';
        if(ApexPages.currentPage().getParameters().get('Id')!=null) {
            recId = (ApexPages.currentPage().getParameters().get('Id'));
        }
        if(ApexPages.currentPage().getParameters().get('Cty')!=null) {
            letterCity = (ApexPages.currentPage().getParameters().get('Cty'));
        }
        if(ApexPages.currentPage().getParameters().get('Dt') != null){
            letterDate = (ApexPages.currentPage().getParameters().get('Dt'));
        }
        /*
        if(ApexPages.currentPage().getParameters().get('PIC') != null){
            letterPIC = (ApexPages.currentPage().getParameters().get('PIC'));
        }
        */
        if(ApexPages.currentPage().getParameters().get('date') != null){
            letterDt = (ApexPages.currentPage().getParameters().get('date'));
        }
        if(ApexPages.currentPage().getParameters().get('lettersurat') != null){
            lettersurat = (ApexPages.currentPage().getParameters().get('lettersurat'));
        }
        if(ApexPages.currentPage().getParameters().get('letterno') != null){
            letterno = (ApexPages.currentPage().getParameters().get('letterno'));
        }
        if(ApexPages.currentPage().getParameters().get('lettertgl') != null){
            lettertgl = (ApexPages.currentPage().getParameters().get('lettertgl'));
        }
        
        /*
        map<string, PYSETTING__c> PYSETTINGMAP = new map<string, PYSETTING__c>();
                List<PYSETTING__c> PYSETTINGList = [SELECT JKK_Element__c,JKM_Element__c,JHTCOM_Element__c,JPCOM_Element__c FROM PYSETTING__c];
        PYSETTINGMAP.put(Sett);*/
        
        SettObj = new PYSETTING__c();
        SettObj = [SELECT JKK_Element__c,JKM_Element__c,JHTCOM_Element__c,JPCOM_Element__c,JHTEMP_Element__c,
                   JPEMP_Element__c,JKCOM_Element__c,JKEMP_Element__c FROM PYSETTING__c WHERE RecordType.Name = 'Setting Payroll' limit 1];
        
        jkk = SettObj.JKK_Element__c;
        jkm = SettObj.JKM_Element__c;
        jhtcom = Settobj.JHTCOM_Element__c;
        jpcom = SettObj.JPCOM_Element__c; 
        jhtemp = Settobj.JHTEMP_Element__c;
        jpemp = Settobj.JPEMP_Element__c;
        
        Total1 = jkk+jkm+jhtcom+jpcom;
        Total2 = jhtemp+jpemp;
        
        
        AssignObj = new list<HREMPASSIGNMENT__c>();
        AssignObj = [SELECT Job_Title_Name2__c,Direct_Supervisor__c,Letter_No__c,Employee_Name_Formula__c,Employee_No__r.Full_Name__r.Gender_Convert_Name__c,Start_Date__c,End_Of_Period__c,Contract_Period_Month__c,
                    Employee_No__r.Full_Name__r.Place_Date_of_Birth__c,Employee_No__r.Full_Name__r.NRIC_No__c,Position_Name__r.Name,Grade_Name__r.Name,Employee_Status__c,
                    Organization_Group__c,Company_Office__c,Direct_Supervisor_Formula__c, Organization_Name2__c, Position_Level__c,work_location_name__c,work_location_name__r.Name, Work_Location_Type__c, Direct_Supervisor_Position_Formula__c 
                    FROM HREMPASSIGNMENT__c 
                    WHERE Id = :recId /* Employee_No__r.Name = :recId AND Employee_Status__c = 'Contract 1' */];
        
        if(AssignObj.size()>0){
                for (HREMPASSIGNMENT__c HREMP : AssignObj) {
                    letter = HREMP.Letter_No__c;
                    namakry = HREMP.Employee_Name_Formula__c;
                    gender = HREMP.Employee_No__r.Full_Name__r.Gender_Convert_Name__c;
                    ktp = HREMP.Employee_No__r.Full_Name__r.NRIC_No__c;
                    tgl_lhr = HREMP.Employee_No__r.Full_Name__r.Place_Date_of_Birth__c;
                    startDate = HREMP.Start_Date__c;
                    bulan = HREMP.Start_Date__c.month();
                    tahun = HREMP.Start_Date__c.year();
                    empNo = HREMP.Employee_No__c;
                    periodmth = integer.valueOf(HREMP.Contract_Period_Month__c);
                    endperiod = HREMP.End_of_Period__c;
                    status = HREMP.Employee_Status__c;
                    posisi = HREMP.Position_Name__r.Name;
                    jobTitles = HREMP.Job_Title_Name2__c;
                    jobgrade = HREMP.Grade_Name__r.Name;
                    unitkrj = HREMP.Organization_Group__c;
                    tempat = HREMP.Company_Office__c;
                    level = HREMP.Position_Level__c;
                    lokasi = HREMP.Work_Location_Name__c;
                    lokasiName = HREMP.Work_Location_Name__r.Name;
                    lokasiType = HREMP.Work_Location_Type__c;
                    directPosition = HREMP.Direct_Supervisor__c;
                    organizationName = HREMP.Organization_Name2__c;
                    organizationGroup = HREMP.Organization_Group__c;
                }
        }
        System.debug('empNo '+empNo);
        System.debug('level '+level);
        System.debug('lokasi '+lokasi);
        EmploymentObj = [SELECT Element_Name__r.Name, Value_Result__c,Employee_No__c,Start_Date__c,End_Date__c,Element_Name__r.Element_Code__c,Element_Value__c
                                                FROM PYEMPELEMENT__c WHERE Employee_No__c = :empNo AND Element_Name__r.Show_on_Letter__c = '1'
                        /* AND Start_Date__c <= :startDate AND End_Date__c >= :startDate*/
                        ];
        EmploymentDet = [SELECT Element_Name__r.Name,Element_Value_Full__c,Payment_Start_Date__c FROM PYEMPELEMENTDETAIL__c WHERE Pre_MTD_Header_Id__r.Employee_No__c = :empNo AND Element_Name__r.Show_on_Letter__c = '1' AND
                        CALENDAR_MONTH(Payment_Start_Date__c) = :bulan AND CALENDAR_YEAR(Payment_Start_Date__c ) = :tahun];
       
        map<string, HRPERADDRESS__c> ADDRESSMAP = new map<string, HRPERADDRESS__c>();
                List<HRPERADDRESS__c> HRPERADDRESSList = [SELECT Full_Name__r.Name,Address__c, Address_Status__c FROM HRPERADDRESS__c WHERE Address_Status__c = 'Yes' 
                                                      AND Full_Name__r.Name = :namakry];
        if(HRPERADDRESSList.size()>0){
                for(HRPERADDRESS__c ADDR : HRPERADDRESSList) {
                    ADDRESSMAP.put(ADDR.Full_Name__r.Name,ADDR);
                    Address = ADDR.Address__c;
                }
        }
        
        /*if(ADDRESSMAP.containsKey(AssignObj[0].Employee_No__r.Full_Name__r.Name))
            {
                HRPERADDRESS__c ADDRESS1 = ADDRESSMAP.get(AssignObj[0].Employee_No__r.Full_Name__r.Name);
                Address = ADDRESS1.Address__c;
            }*/
        
        terbilang = angkaToTerbilang(integer.valueOf(periodmth));
        period = integer.valueOf(periodmth);
        
                month = monthMap.get(integer.valueOf(startDate.month()));
		        Datetime myDT = startDate;		
        		String dayinWord = myDT.format('EEEE');
                startDateStr = startDate.day()+' '+month+' '+startDate.year();
		        dayinIndonesia = dayMap.get(dayinWord);
        if(endperiod != null) {
                        monthend = monthMap.get(integer.valueOf(endperiod.month()));
                        endDateStr = endperiod.day()+' '+monthend+' '+endperiod.year();
        }
        else {
            endDateStr = 'null';
        }
        
        string positionName = '';
        string positionNameLetter = '';
        /* get the name and position of the signaturer in the left side */
        PYSETTING__c settingObj = [SELECT PIC_SK_Dept_Head_2__c, PIC_HO_PA_Div_Head__c, PIC_HO_PA_Dept_Head__c,PIC_HO_PA_Staff_Section__c,PIC_BO_PA_Staff__r.Name,PIC_BO_PA_Section_Head__r.Name FROM PYSETTING__c WHERE RecordType.Name = 'Setting Personal'];
        //string positionName =  settingObj.PIC_Surat_PKWT__c;
        list<HREMPASSIGNMENT__c> assignmentObj = new list<HREMPASSIGNMENT__c>();
        list<HREMPASSIGNMENT__c> assignmentLetterObj = new list<HREMPASSIGNMENT__c>();
        list<STSETWORKLOCATION__c> setworkloc = new list<STSETWORKLOCATION__c>();
        list<REGIONAL__c> regional = new list<REGIONAL__c>();
		system.debug('lokasisssss '+lokasiName);

        if (lokasiName == 'Head Office'){
            workLocationEmp = 'Kantor Pusat';
		}else{
			workLocationEmp = lokasiName ;
		}

system.debug('tempat '+tempat);
system.debug('lokasiType '+lokasiType);
system.debug('lokasi aja '+lokasi);
if(tempat == 'Head Office') {	
system.debug('masuk head office');
if(level == 'Staff' || level == 'Section Head') {
       /*diwakili oleh*/
       positionName =  settingObj.PIC_HO_PA_Staff_Section__c;
       system.debug('positionNameHO '+positionName);
           assignmentObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionName 
                            AND 	Work_Location_Name__c = 'a0z6F00000DtYbYQAV'
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       jabatan = ass.Job_Title_Name2__c;
                       picName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
                   }
               }
       /*surat kuasa*/
       positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
       assignmentLetterObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionNameLetter 
                            AND 	Work_Location_Name__c = 'a0z6F00000DtYbYQAV'
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentLetterObj.size()>0){
                   for(HREMPASSIGNMENT__c assLetter : assignmentLetterObj){
                       suratKuasaName = assLetter.Employee_Name_Formula__c;
                       suratKuasaPosition = assLetter.Job_Title_Name2__c;
                   }
               }
        
    } else  if(level == 'Department Head'){
        positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
        system.debug('masuk sini Department Head'+positionNameLetter);
        assignmentObj = [SELECT Id, 
                                    Job_Title_Name2__c,
                                    Employee_Name_Formula__c,
                                    Work_Location_Name__c,
			                        Employee_No__r.Name
                                FROM 	HREMPASSIGNMENT__c 
                             /* WHERE 	Position_Name__c = :positionNameLetter */
		                        WHERE 	Position_Name__c = :positionNameLetter
                              /*    AND 	Work_Location_Name__c = :lokasi */
                                AND 	Is_Primary__c = true 
                                AND 	Start_Date__c <= today 
                                AND 	End_Date__c >= today];
      			system.debug('xxx'+assignmentObj.size());
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       jabatan = ass.Job_Title_Name2__c;
                       picName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
                       nodeptHC = ass.Employee_No__r.Name;
                   }
               }
          /*surat kuasa*/
			 system.debug('directPosition'+positionNameLetter);
        	AssignObjDirect = new list<HREMPINFO__c>();
        	AssignObjDirect = [SELECT Name 
                               FROM HREMPINFO__c 
                               /*WHERE Id = :directPosition];*/
					           WHERE Id = :directPosition];
        
        	if(AssignObjDirect.size()>0){
                for (HREMPINFO__c HREMP : AssignObjDirect) {
                    directSupervisorDept = HREMP.Name ;
                    system.debug('directSupervisorDept'+directSupervisorDept);
                }
        	}
        	
           AssignObj = new list<HREMPASSIGNMENT__c>();
           AssignObj = [SELECT Direct_Supervisor__c, Direct_Supervisor_Formula__c 
                        FROM HREMPASSIGNMENT__c 
                        WHERE Employee_No__r.Name = :nodeptHC];
        
           if(AssignObj.size()>0){
                for (HREMPASSIGNMENT__c HREMP : AssignObj) {
                    directSupervisorBod = HREMP.Direct_Supervisor__c ;
                    suratKuasaName = HREMP.Direct_Supervisor_Formula__c;
                    /*suratKuasaPosition = HREMP.Position_Name__r.Name;*/
                }
        	}
        
        
        
        	AssignObjDirect = new list<HREMPINFO__c>();
        	AssignObjDirect = [SELECT Name 
                               FROM HREMPINFO__c 
                               WHERE Id = :directSupervisorBod];
        
        	if(AssignObjDirect.size()>0){
                for (HREMPINFO__c HREMP : AssignObjDirect) {
                    directSupervisorDept = HREMP.Name ;
                }
        	}
        	
        	AssignObjDirectBod = new list<HREMPASSIGNMENT__c>();
        	AssignObjDirectBod = [SELECT Job_Title_Name2__c 
                        			FROM HREMPASSIGNMENT__c 
                        			WHERE Employee_No__r.Name = :directSupervisorDept
                                 	AND 	Is_Primary__c = true 
                                    AND 	Start_Date__c <= today 
                                    AND 	End_Date__c >= today
                                 ];
        
        	if(AssignObjDirectBod.size()>0){
                for (HREMPASSIGNMENT__c HREMPS : AssignObjDirectBod) {                    
                    suratKuasaPosition = HREMPS.Job_Title_Name2__c;
                }
            }
        	system.debug('suratKuasaPosition '+suratKuasaPosition);
        	/*END*/
        
                positionName =  settingObj.PIC_SK_Dept_Head_2__c;
       system.debug('positionNameHOooooooooo '+positionName);
           assignmentObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionName 
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       suratKuasaPosition = ass.Job_Title_Name2__c;
                       suratKuasaName = ass.Employee_Name_Formula__c;
                   }
               }
    }

}else{
    
if(lokasiType == 'HO' || lokasiType == 'Fleet') {	
    if(level == 'Staff' || level == 'Section Head') {
       /*diwakili oleh*/
       positionName =  settingObj.PIC_HO_PA_Staff_Section__c;
       system.debug('positionNameHO '+positionName);
           assignmentObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionName 
                            AND 	Work_Location_Name__c = :lokasi
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       jabatan = ass.Job_Title_Name2__c;
                       picName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
                   }
               }
       /*surat kuasa*/
       positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
       assignmentLetterObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionNameLetter 
                            AND 	Work_Location_Name__c = :lokasi
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentLetterObj.size()>0){
                   for(HREMPASSIGNMENT__c assLetter : assignmentLetterObj){
                       suratKuasaName = assLetter.Employee_Name_Formula__c;
                       suratKuasaPosition = assLetter.Job_Title_Name2__c;
                   }
               }
        
    } else  if(level == 'Department Head'){
        positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
        system.debug('masuk sini Department Head'+positionNameLetter);
        assignmentObj = [SELECT Id, 
                                    Job_Title_Name2__c,
                                    Employee_Name_Formula__c,
                                    Work_Location_Name__c,
			                        Employee_No__r.Name
                                FROM 	HREMPASSIGNMENT__c 
		                        WHERE 	Position_Name__c = :positionNameLetter
                                AND 	Is_Primary__c = true 
                                AND 	Start_Date__c <= today 
                                AND 	End_Date__c >= today];
      			system.debug('xxx'+assignmentObj.size());
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       jabatan = ass.Job_Title_Name2__c;
                       picName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
                       nodeptHC = ass.Employee_No__r.Name;
                   }
               }
          /*surat kuasa*/
			 system.debug('directPosition'+positionNameLetter);
        	AssignObjDirect = new list<HREMPINFO__c>();
        	AssignObjDirect = [SELECT Name 
                               FROM HREMPINFO__c 
                               /*WHERE Id = :directPosition];*/
					           WHERE Id = :directPosition];
        
        	if(AssignObjDirect.size()>0){
                for (HREMPINFO__c HREMP : AssignObjDirect) {
                    directSupervisorDept = HREMP.Name ;
                    system.debug('directSupervisorDept'+directSupervisorDept);
                }
        	}
        	
           AssignObj = new list<HREMPASSIGNMENT__c>();
           AssignObj = [SELECT Direct_Supervisor__c, Direct_Supervisor_Formula__c 
                        FROM HREMPASSIGNMENT__c 
                        WHERE Employee_No__r.Name = :nodeptHC];
        
           if(AssignObj.size()>0){
                for (HREMPASSIGNMENT__c HREMP : AssignObj) {
                    directSupervisorBod = HREMP.Direct_Supervisor__c ;
                    suratKuasaName = HREMP.Direct_Supervisor_Formula__c;
                    /*suratKuasaPosition = HREMP.Position_Name__r.Name;*/
                }
        	}
        
        
        
        	AssignObjDirect = new list<HREMPINFO__c>();
        	AssignObjDirect = [SELECT Name 
                               FROM HREMPINFO__c 
                               WHERE Id = :directSupervisorBod];
        
        	if(AssignObjDirect.size()>0){
                for (HREMPINFO__c HREMP : AssignObjDirect) {
                    directSupervisorDept = HREMP.Name ;
                }
        	}
        	
        	AssignObjDirectBod = new list<HREMPASSIGNMENT__c>();
        	AssignObjDirectBod = [SELECT Job_Title_Name2__c 
                        			FROM HREMPASSIGNMENT__c 
                        			WHERE Employee_No__r.Name = :directSupervisorDept
                                 	AND 	Is_Primary__c = true 
                                    AND 	Start_Date__c <= today 
                                    AND 	End_Date__c >= today
                                 ];
        
        	if(AssignObjDirectBod.size()>0){
                for (HREMPASSIGNMENT__c HREMPS : AssignObjDirectBod) {                    
                    suratKuasaPosition = HREMPS.Job_Title_Name2__c;
                }
            }
        	system.debug('suratKuasaPosition '+suratKuasaPosition);
        	/*END*/
        //bod
        positionName =  settingObj.PIC_SK_Dept_Head_2__c;
       system.debug('positionNameHOooooooooo '+positionName);
           assignmentObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionName 
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       suratKuasaPosition = ass.Job_Title_Name2__c;
                       suratKuasaName = ass.Employee_Name_Formula__c;
                   }
               }
    }
}else if(lokasiType == 'Regional') {                     
if(level == 'Staff') {
       positionName =  settingObj.PIC_HO_PA_Staff_Section__c;
       system.debug('positionNameRegional '+positionName);
           assignmentObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE Position_Level__c = 'Division Head'
                            /*WHERE 	Position_Name__c = :positionName*/ 
                            AND 	Work_Location_Name__c = :lokasi
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       jabatan = ass.Job_Title_Name2__c;
                       picName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
                   }
               }   
   /*surat kuasa*/
   positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
   assignmentLetterObj = [SELECT Id, 
                               Job_Title_Name2__c,
                               Employee_Name_Formula__c,
                               Work_Location_Name__c 
                        FROM 	HREMPASSIGNMENT__c 
                        WHERE 	Position_Name__c = :positionNameLetter 
                        AND 	Work_Location_Name__c = :lokasi
                        AND 	Is_Primary__c = true 
                        AND 	Start_Date__c <= today 
                        AND 	End_Date__c >= today];
           if(assignmentLetterObj.size()>0){
               for(HREMPASSIGNMENT__c assLetter : assignmentLetterObj){
                   suratKuasaName = assLetter.Employee_Name_Formula__c;
                   suratKuasaPosition = assLetter.Job_Title_Name2__c;
               }
           }                                  
    } 
    else if( level == 'Section Head') {        
        positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
        system.debug('masuk sini Department Head'+positionNameLetter);
        assignmentObj = [SELECT Id, 
                                    Job_Title_Name2__c,
                                    Employee_Name_Formula__c,
                                    Work_Location_Name__c,
			                        Employee_No__r.Name
                                FROM 	HREMPASSIGNMENT__c 
		                        WHERE 	Position_Name__c = :positionNameLetter
                                AND 	Is_Primary__c = true 
                                AND 	Start_Date__c <= today 
                                AND 	End_Date__c >= today];
      			system.debug('xxx'+assignmentObj.size());
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       suratKuasaName = ass.Employee_Name_Formula__c;
                   suratKuasaPosition = ass.Job_Title_Name2__c;
                   }
               }
   /*surat kuasa fix*/
   positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
   assignmentLetterObj = [SELECT Id, 
                               Job_Title_Name2__c,
                               Employee_Name_Formula__c,
                               Work_Location_Name__c 
                        FROM 	HREMPASSIGNMENT__c 
                        WHERE 	Position_Name__c = :positionNameLetter 
                        AND 	Work_Location_Name__c = :lokasi
                        AND 	Is_Primary__c = true 
                        AND 	Start_Date__c <= today 
                        AND 	End_Date__c >= today];
           if(assignmentLetterObj.size()>0){
               for(HREMPASSIGNMENT__c assLetter : assignmentLetterObj){
                   jabatan = assLetter.Job_Title_Name2__c;
                   picName = assLetter.Employee_Name_Formula__c;
                   ttdPihakPertamaName = assLetter.Employee_Name_Formula__c;
                   ttdPihakPertamaPosition = assLetter.Job_Title_Name2__c;
               }
           }                                  
    } 
    else  if(level == 'Department Head') {
        positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
        system.debug('masuk sini Department Head'+positionNameLetter);
        assignmentObj = [SELECT Id, 
                                    Job_Title_Name2__c,
                                    Employee_Name_Formula__c,
                                    Work_Location_Name__c,
			                        Employee_No__r.Name
                                FROM 	HREMPASSIGNMENT__c 
		                        WHERE 	Position_Name__c = :positionNameLetter
                                AND 	Is_Primary__c = true 
                                AND 	Start_Date__c <= today 
                                AND 	End_Date__c >= today];
      			system.debug('xxx'+assignmentObj.size());
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       jabatan = ass.Job_Title_Name2__c;
                       picName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
                       nodeptHC = ass.Employee_No__r.Name;
                   }
               }
          /*surat kuasa*/
			 system.debug('directPosition'+positionNameLetter);
        	AssignObjDirect = new list<HREMPINFO__c>();
        	AssignObjDirect = [SELECT Name 
                               FROM HREMPINFO__c 
                               /*WHERE Id = :directPosition];*/
					           WHERE Id = :directPosition];
        
        	if(AssignObjDirect.size()>0){
                for (HREMPINFO__c HREMP : AssignObjDirect) {
                    directSupervisorDept = HREMP.Name ;
                    system.debug('directSupervisorDept'+directSupervisorDept);
                }
        	}
        	
           AssignObj = new list<HREMPASSIGNMENT__c>();
           AssignObj = [SELECT Direct_Supervisor__c, Direct_Supervisor_Formula__c 
                        FROM HREMPASSIGNMENT__c 
                        WHERE Employee_No__r.Name = :nodeptHC];
        
           if(AssignObj.size()>0){
                for (HREMPASSIGNMENT__c HREMP : AssignObj) {
                    directSupervisorBod = HREMP.Direct_Supervisor__c ;
                    suratKuasaName = HREMP.Direct_Supervisor_Formula__c;
                    /*suratKuasaPosition = HREMP.Position_Name__r.Name;*/
                }
        	}
        
        
        
        	AssignObjDirect = new list<HREMPINFO__c>();
        	AssignObjDirect = [SELECT Name 
                               FROM HREMPINFO__c 
                               WHERE Id = :directSupervisorBod];
        
        	if(AssignObjDirect.size()>0){
                for (HREMPINFO__c HREMP : AssignObjDirect) {
                    directSupervisorDept = HREMP.Name ;
                }
        	}
        	
        	AssignObjDirectBod = new list<HREMPASSIGNMENT__c>();
        	AssignObjDirectBod = [SELECT Job_Title_Name2__c 
                        			FROM HREMPASSIGNMENT__c 
                        			WHERE Employee_No__r.Name = :directSupervisorDept
                                 	AND 	Is_Primary__c = true 
                                    AND 	Start_Date__c <= today 
                                    AND 	End_Date__c >= today
                                 ];
        
        	if(AssignObjDirectBod.size()>0){
                for (HREMPASSIGNMENT__c HREMPS : AssignObjDirectBod) {                    
                    suratKuasaPosition = HREMPS.Job_Title_Name2__c;
                }
            }
        	system.debug('suratKuasaPosition '+suratKuasaPosition);
        	/*END*/
        
                positionName =  settingObj.PIC_SK_Dept_Head_2__c;
       system.debug('positionNameHOooooooooo '+positionName);
           assignmentObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionName 
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       suratKuasaPosition = ass.Job_Title_Name2__c;
                       suratKuasaName = ass.Employee_Name_Formula__c;
                   }
               }
    }
}else if(lokasiType == 'Branch' || lokasiType == 'Satelite'){                     
if(level == 'Staff') {
   /*diwakili oleh*/
   positionName =  settingObj.PIC_HO_PA_Staff_Section__c;
   system.debug('lokasi '+lokasi);
   system.debug('organizationGroup '+organizationGroup);
       assignmentObj = [SELECT Id, 
                               Job_Title_Name2__c,
                               Employee_Name_Formula__c,
                               Work_Location_Name__c 
                        FROM 	HREMPASSIGNMENT__c 
                        WHERE Position_Level__c = 'Department Head'
                        AND Organization_Group__c = :organizationGroup
                        /*WHERE 	Position_Name__c = :positionName*/ 
                        AND 	Work_Location_Name__c = :lokasi
                        AND 	Is_Primary__c = true 
                        AND 	Start_Date__c <= today 
                        AND 	End_Date__c >= today];
           if(assignmentObj.size()>0){
               for(HREMPASSIGNMENT__c ass : assignmentObj){
                   jabatan = ass.Job_Title_Name2__c;
                   picName = ass.Employee_Name_Formula__c;
                   ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                   ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
               }
           }
    /*surat kuasa*/
    positionName =  settingObj.PIC_HO_PA_Staff_Section__c;
    system.debug('organizationName '+organizationName);
    assignmentObj = [SELECT Id, 
                        Job_Title_Name2__c,
                        Employee_Name_Formula__c,
                        Work_Location_Name__c 
                    FROM 	HREMPASSIGNMENT__c 
                    WHERE Position_Level__c = 'Division Head'
                    AND Organization_Name2__c = :organizationGroup
                    /*WHERE 	Position_Name__c = :positionName*/ 
                    /*WAND 	Work_Location_Name__c = :lokasi*/ 
                    AND 	Is_Primary__c = true 
                    AND 	Start_Date__c <= today 
                    AND 	End_Date__c >= today];
            if(assignmentObj.size()>0){
                for(HREMPASSIGNMENT__c ass : assignmentObj){
                   suratKuasaName = ass.Employee_Name_Formula__c;
                   suratKuasaPosition = ass.Job_Title_Name2__c;
                }
            }
       /*tanda tangan pihak*/

       positionNameLetter =  settingObj.PIC_HO_PA_Staff_Section__c;
       assignmentLetterObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionNameLetter 
                            /*AND 	Work_Location_Name__c = :lokasi*/
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentLetterObj.size()>0){
                   for(HREMPASSIGNMENT__c assLetter : assignmentLetterObj){
                    /*ttdPihakPertamaName = assLetter.Employee_Name_Formula__c;
                    ttdPihakPertamaPosition = assLetter.Job_Title_Name2__c;*/
                   }
               }
     }else if(level == 'Section Head') {
                /*diwakili oleh*/
                positionName =  settingObj.PIC_HO_PA_Staff_Section__c;
                system.debug('lokasi '+lokasi);
                system.debug('organizationGroup '+organizationGroup);
                    assignmentObj = [SELECT Id, 
                                        Job_Title_Name2__c,
                                        Employee_Name_Formula__c,
                                        Work_Location_Name__c 
                                    FROM 	HREMPASSIGNMENT__c 
                                    WHERE Position_Level__c = 'Division Head'
                                    AND Organization_Name2__c = :organizationGroup
                                    /*WHERE 	Position_Name__c = :positionName*/ 
                                    /*WAND 	Work_Location_Name__c = :lokasi*/ 
                                    AND 	Is_Primary__c = true 
                                    AND 	Start_Date__c <= today 
                                    AND 	End_Date__c >= today];
                        if(assignmentObj.size()>0){
                            for(HREMPASSIGNMENT__c ass : assignmentObj){
                               
                                jabatan = ass.Job_Title_Name2__c;
                                picName = ass.Employee_Name_Formula__c;
                                ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                                ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
                            }
                        }
                /*surat kuasa*/
                positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
                system.debug('positionNameLetter '+positionNameLetter);
         		system.debug('lokasi '+positionNameLetter);
                assignmentObj = 		[SELECT Id, 
                                            Job_Title_Name2__c,
                                            Employee_Name_Formula__c,
                                            Work_Location_Name__c 
                                        FROM 	HREMPASSIGNMENT__c 
                                        WHERE 	Position_Name__c = :positionNameLetter
                                        /*  AND 	Work_Location_Name__c = :lokasi 
		                                WHERE Position_Level__c = 'Division Head'
                                        <!AND Organization_Name2__c = :organizationGroup*/
                                        AND 	Is_Primary__c = true 
                                        AND 	Start_Date__c <= today 
                                        AND 	End_Date__c >= today];
                         if(assignmentObj.size()>0){
                             for(HREMPASSIGNMENT__c ass : assignmentObj){
                                  system.debug('Employee_Name_Formula__c '+ass.Employee_Name_Formula__c);
                                suratKuasaName = ass.Employee_Name_Formula__c;
                                suratKuasaPosition = ass.Job_Title_Name2__c;
                             }
                         }  
                            
    } else  if(level == 'Department Head') {
        positionNameLetter =  settingObj.PIC_HO_PA_Dept_Head__c;
        system.debug('masuk sini Department Head'+positionNameLetter);
        assignmentObj = [SELECT Id, 
                                    Job_Title_Name2__c,
                                    Employee_Name_Formula__c,
                                    Work_Location_Name__c,
			                        Employee_No__r.Name
                                FROM 	HREMPASSIGNMENT__c 
                             /* WHERE 	Position_Name__c = :positionNameLetter */
		                        WHERE 	Position_Name__c = :positionNameLetter
                              /*    AND 	Work_Location_Name__c = :lokasi */
                                AND 	Is_Primary__c = true 
                                AND 	Start_Date__c <= today 
                                AND 	End_Date__c >= today];
      			system.debug('xxx'+assignmentObj.size());
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       jabatan = ass.Job_Title_Name2__c;
                       picName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaName = ass.Employee_Name_Formula__c;
                       ttdPihakPertamaPosition = ass.Job_Title_Name2__c;
                       nodeptHC = ass.Employee_No__r.Name;
                   }
               }
          /*surat kuasa*/
			 system.debug('directPosition'+positionNameLetter);
        	AssignObjDirect = new list<HREMPINFO__c>();
        	AssignObjDirect = [SELECT Name 
                               FROM HREMPINFO__c 
                               /*WHERE Id = :directPosition];*/
					           WHERE Id = :directPosition];
        
        	if(AssignObjDirect.size()>0){
                for (HREMPINFO__c HREMP : AssignObjDirect) {
                    directSupervisorDept = HREMP.Name ;
                    system.debug('directSupervisorDept'+directSupervisorDept);
                }
        	}
        	
           AssignObj = new list<HREMPASSIGNMENT__c>();
           AssignObj = [SELECT Direct_Supervisor__c, Direct_Supervisor_Formula__c 
                        FROM HREMPASSIGNMENT__c 
                        WHERE Employee_No__r.Name = :nodeptHC];
        
           if(AssignObj.size()>0){
                for (HREMPASSIGNMENT__c HREMP : AssignObj) {
                    directSupervisorBod = HREMP.Direct_Supervisor__c ;
                    suratKuasaName = HREMP.Direct_Supervisor_Formula__c;
                    /*suratKuasaPosition = HREMP.Position_Name__r.Name;*/
                }
        	}
        
        
        
        	AssignObjDirect = new list<HREMPINFO__c>();
        	AssignObjDirect = [SELECT Name 
                               FROM HREMPINFO__c 
                               WHERE Id = :directSupervisorBod];
        
        	if(AssignObjDirect.size()>0){
                for (HREMPINFO__c HREMP : AssignObjDirect) {
                    directSupervisorDept = HREMP.Name ;
                }
        	}
        	
        	AssignObjDirectBod = new list<HREMPASSIGNMENT__c>();
        	AssignObjDirectBod = [SELECT Job_Title_Name2__c 
                        			FROM HREMPASSIGNMENT__c 
                        			WHERE Employee_No__r.Name = :directSupervisorDept
                                 	AND 	Is_Primary__c = true 
                                    AND 	Start_Date__c <= today 
                                    AND 	End_Date__c >= today
                                 ];
        
        	if(AssignObjDirectBod.size()>0){
                for (HREMPASSIGNMENT__c HREMPS : AssignObjDirectBod) {                    
                    suratKuasaPosition = HREMPS.Job_Title_Name2__c;
                }
            }
        	system.debug('suratKuasaPosition '+suratKuasaPosition);
        	/*END*/
                positionName =  settingObj.PIC_SK_Dept_Head_2__c;
       system.debug('positionNameHOooooooooo '+positionName);
           assignmentObj = [SELECT Id, 
                                   Job_Title_Name2__c,
                                   Employee_Name_Formula__c,
                                   Work_Location_Name__c 
                            FROM 	HREMPASSIGNMENT__c 
                            WHERE 	Position_Name__c = :positionName 
                            AND 	Is_Primary__c = true 
                            AND 	Start_Date__c <= today 
                            AND 	End_Date__c >= today];
               if(assignmentObj.size()>0){
                   for(HREMPASSIGNMENT__c ass : assignmentObj){
                       suratKuasaPosition = ass.Job_Title_Name2__c;
                       suratKuasaName = ass.Employee_Name_Formula__c;
                   }
               }
    }
}
}
        
        /*assignmentObj = [SELECT Id, Job_Title_Name2__c,Employee_Name_Formula__c,Work_Location_Name__c FROM HREMPASSIGNMENT__c 
                         WHERE Job_Title_Name2__c = :positionName AND Work_Location_Name__c = :lokasi
                                          AND Is_Primary__c = true AND Start_Date__c <= today AND End_Date__c >= today];
                if(assignmentObj.size()>0){
                for(HREMPASSIGNMENT__c ass : assignmentObj){
                        jabatan = ass.Job_Title_Name2__c;
                        picName = ass.Employee_Name_Formula__c;
                }
                }*/
        
        if(letterDate==''){
            letterDate = '...............';   
        }
        if(letterCity==''){
            letterCity = '...............';
        }
    }
    public list<Wrapper> getSalary() {
        wrapperList = new list<Wrapper>();
        Wrapper wrap = null;
        if(EmploymentObj.size()>0) {
            	 System.debug('aye aye aye');
            for(PYEMPELEMENT__c PYEMP : EmploymentObj) {
                PYEMPELEMENTMAP.put(PYEMP.Element_Name__r.Element_Code__c,PYEMP);
                wrap = new Wrapper();
                wrap.Element = PYEMP.Element_Name__r.Name;
                System.debug('empNo '+ PYEMP.Element_Name__r.Element_Code__c);
                IF(PYEMP.Element_Name__r.Element_Code__c.contains('T010')) {
                    //PYEMPELEMENTMAP.get('T010');
                    wrap.Values = PYEMP.Element_Value__c.setScale(0);
                }
                else {
                    wrap.Values = PYEMP.Value_Result__c.setScale(0);
                }
                wrapperList.add(wrap);
            }
        }
        else if(EmploymentDet.size()>0) {
            for(PYEMPELEMENTDETAIL__c EMPDET : EmploymentDet) {
                PYEMPELEMENTDET.put(EMPDET.Element_Name__r.Element_Code__c,EMPDET);
                wrap = new Wrapper();
                wrap.Element = EMPDET.Element_Name__r.Name;
                wrap.Values = EMPDET.Element_Value_Full__c.setScale(0);
                wrapperList.add(wrap);
            }
        }
        return wrapperList;
    }
    
    public void getLetterNumberPusat(){
        date startDt = null;
        integer tahun = 0;
        string bulan = '';
        string letterNo = '';
        currentLetterNo = '';
        string empNo = '';
        string orgCode = '';
        string orgName = '';
        string branchCode = '';
        string branchName = '';
        HREMPASSIGNMENT__c asgn = new HREMPASSIGNMENT__c();
        asgn = [SELECT Id, Start_Date__c, Letter_No__c,Employee_No__r.Name FROM HREMPASSIGNMENT__c WHERE Id = :recId];
        empNo = asgn.Employee_No__r.Name;
        System.debug('empNo '+empNo);
        System.debug('rec '+asgn.Letter_No__c);
        if(asgn.Letter_No__c != null && asgn.Letter_No__c != '') {
            System.debug('tes');
            currentLetterNo = asgn.Letter_No__c;
        }
        else {
            System.debug('tis');
        
            list<Letter_Number_Sequence__c> lnsList = [SELECT Name FROM Letter_Number_Sequence__c WHERE Letter_Type__c IN ('PKWT Kantor Pusat','PKWT Kantor Cabang') order by Name desc];
            
            integer letterNumObjSize = lnsList.size();        
            
            if(letterNumObjSize<10){
                    letterNo = '0000'+ string.valueOf(letterNumObjSize);
            }else if(letterNumObjSize>=10 && letterNumObjSize<100){
                    letterNo = '000'+ string.valueOf(letterNumObjSize);
            }else if(letterNumObjSize>=100 && letterNumObjSize<1000){
                    letterNo = '00'+ string.valueOf(letterNumObjSize);
            }else if(letterNumObjSize>=1000 && letterNumObjSize<10000){
                    letterNo = '0'+ string.valueOf(letterNumObjSize);
            }else if(letterNumObjSize>=10000 && letterNumObjSize<100000){
                    letterNo = string.valueOf(letterNumObjSize);
            }
            
            list<HREMPASSIGNMENT__c> assignmentList = [SELECT Id, Start_Date__c, Letter_No__c, Organization_Group__c, Work_Location_Name_Formula__c FROM HREMPASSIGNMENT__c WHERE Id = :recId];
            
            if(assignmentList.size()>0){
                for(HREMPASSIGNMENT__c ass : assignmentList){
                    startDt = date.valueOf(letterDt);
                    tahun = startDt.year();
                    bulan = bulanInRomawiMap.get(startDt.month());
					orgName =  ass.Organization_Group__c;       
                    branchName = ass.Work_Location_Name_Formula__c;
                    System.debug('tes ' +branchName);
                    if(orgName == 'Accounting & Tax Management'){
                       orgCode = 'ACT';
                    }else if (orgName == 'AR Management') {
                       orgCode = 'ARM';
                    }else if (orgName == 'Corporate Secretary & Legal Compliance') {
                       orgCode = 'CLC'; 
                    }else if (orgName == 'Corporate Audit') {
                       orgCode = 'CPA'; 
                    }else if (orgName == 'Kredit Multiguna') {
                       orgCode = 'MTG'; 
                    }else if (orgName == 'KKB Mandiri & BSM OTO') {
                       orgCode = 'KKB';
                    }else if (orgName == 'Treasury & Finance') {
                       orgCode = 'TRF';
                    }else if (orgName == 'Risk Management') {
                       orgCode = 'RMN';
                    }else if (orgName == 'Operation Support Management') {
                       orgCode = 'OPS';
                    }else if (orgName == 'Strategic Marketing & Communication') {
                       orgCode = 'SMC';
                    }else if (orgName == 'Marketing') {
                       orgCode = 'MKT';
                    }else if (orgName == 'Corporate Fleet') {
                       orgCode = 'CPF';
                    }else if (orgName == 'Recovery Management') {
                       orgCode = 'RCM';
                    }else if (orgName == 'redit Management') {
                       orgCode = 'CRM';
                    }else if (orgName == 'Strategic Business Initiative') {
                       orgCode = 'SBI';
                    }else if (orgName == 'Information Technology') {
                       orgCode = 'ITE';
                    }else if (orgName == 'Human Capital') {
                       orgCode = 'HCP';
                    }else if (orgName == 'Regional 1') {
                       orgCode = 'REG-1'; 
                    }else if (orgName == 'Regional 2') {
                       orgCode = 'REG-2';
                    }else if (orgName == 'Regional 3') {
                       orgCode = 'REG-3';
                    }else if (orgName == 'Regional 4') {
                       orgCode = 'REG-4';
                    }else if (orgName == 'Regional 5') {
                       orgCode = 'REG-5';
                    }else if (orgName == 'Regional 6') {
                       orgCode = 'REG-6';
                    }else if (orgName == 'Regional 7') {
                       orgCode = 'REG-7';
                    }else if (orgName == 'Regional 8') {
                       orgCode = 'REG-8';
                    }else if (orgName == 'Regional 9') {
                       orgCode = 'REG-9';
                    }
                    
                    if(branchName == 'BANDA ACEH - MOBIL'){
                       branchCode = 'BAC';
                    }else if (branchName == 'BATAM - MOBIL') {
                       branchCode = 'BTM';
                    }else if (branchName == 'BUKIT TINGGI - MOBIL') {
                       branchCode = 'BKT';
                    }else if (branchName == 'Head Office') {
                       branchCode = 'HO';
                    }else if (branchName == 'DURI - MOBIL') {
                       branchCode = 'DUR';
                    }else if (branchName == 'MEDAN - MOBIL') {
                       branchCode = 'MDN';
                    }else if (branchName == 'PADANG - MOBIL') {
                       branchCode = 'PDG';
                    }else if (branchName == 'PEKANBARU - MOBIL') {
                       branchCode = 'PKB';
                    }else if (branchName == 'RANTAU PRAPAT - MOBIL') {
                       branchCode = 'RPT';
                    }else if (branchName == 'TANJUNG PINANG - MOBIL') {
                       branchCode = 'TJP ';
                    }else if (branchName == 'UJUNG BATU - MOBIL') {
                       branchCode = 'UJB';
                    }else if (branchName == 'BANDAR JAYA - MOBIL') {
                       branchCode = 'BJY';
                    }else if (branchName == 'BATURAJA - MOBIL') {
                       branchCode = 'BRJ';
                    }else if (branchName == 'BENGKULU - MOBIL') {
                       branchCode = 'BKL';
                    }else if (branchName == 'LAMPUNG - MOBIL') {
                       branchCode = 'LMP';
                    }else if (branchName == 'LAMPUNG - MOTOR') {
                       branchCode = 'LMP2';
                    }else if (branchName == 'LUBUK LINGGAU - MOBIL') {
                       branchCode = 'LBL';
                    }else if (branchName == 'PALEMBANG - MOBIL') {
                       branchCode = 'PLB';
                    }else if (branchName == 'PALEMBANG 2 - MOBIL') {
                       branchCode = 'PLB2';
                    }else if (branchName == 'PANGKAL PINANG - MOBIL') {
                       branchCode = 'PKP';
                    }else if (branchName == 'TANGGAMUS - MOTOR') {
                       branchCode = 'TGS';
                    }else if (branchName == 'TULANG BAWANG - MOTOR') {
                       branchCode = 'TLB';
                    }else if (branchName == 'JAMBI - MOBIL') {
                       branchCode = 'JMB';
                    }else if (branchName == 'MUARA BUNGO - MOBIL') {
                       branchCode = 'MBG';
                    }else if (branchName == 'BEKASI - MOBIL') {
                       branchCode = 'BKS';
                    }else if (branchName == 'BSD - MOBIL') {
                       branchCode = 'BSD';
                    }else if (branchName == 'CIBINONG - MOBIL') {
                       branchCode = 'CBG';
                    }else if (branchName == 'CIBUBUR - MOBIL') {
                       branchCode = 'CBB';
                    }else if (branchName == 'CIKARANG - MOBIL') {
                       branchCode = 'CKR';
                    }else if (branchName == 'FATMAWATI - MOBIL') {
                       branchCode = 'FAT';
                    }else if (branchName == 'KEBON JERUK - MOBIL') {
                       branchCode = 'KBJ';
                    }else if (branchName == 'KELAPA GADING - MOBIL') {
                       branchCode = 'KLP';
                    }else if (branchName == 'KEMAYORAN - MOBIL') {
                       branchCode = 'KMY';
                    }else if (branchName == 'MATRAMAN - MOBIL') {
                       branchCode = 'MTN';
                    }else if (branchName == 'TANGERANG 2 - MOBIL') {
                       branchCode = 'TGR2';
                    }else if (branchName == 'TANJUNG DUREN - MOBIL') {
                       branchCode = 'TJD';
                    }else if (branchName == 'CILEGON - MOBIL') {
                       branchCode = 'CLG';
                    }else if (branchName == 'Duren Tiga 2 - Mobil') {
                       branchCode = 'DRT';
                    }else if (branchName == 'LEBAK BULUS - MOBIL') {
                       branchCode = 'LBL';
                    }else if (branchName == 'PECENONGAN - MOBIL') {
                       branchCode = 'PCN';
                    }else if (branchName == 'PONDOK GEDE - MOBIL') {
                       branchCode = 'PGD';
                    }else if (branchName == 'RANGKAS BITUNG - MOBIL') {
                       branchCode = 'RKB';
                    }else if (branchName == 'SERANG - MOBIL') {
                       branchCode = 'SRG';
                    }else if (branchName == 'TANGERANG 1 - MOBIL') {
                       branchCode = 'TGR';
                    }else if (branchName == 'BANDUNG - MOBIL') {
                       branchCode = 'BDG';
                    }else if (branchName == 'BANDUNG 2 - MOBIL') {
                       branchCode = 'BDG2';
                    }else if (branchName == 'BOGOR - MOBIL') {
                       branchCode = 'BGR';
                    }else if (branchName == 'CIREBON - MOBIL') {
                       branchCode = 'CRB';
                    }else if (branchName == 'GARUT - MOBIL') {
                       branchCode = 'GRT';
                    }else if (branchName == 'KARAWANG - MOBIL') {
                       branchCode = 'KRG';
                    }else if (branchName == 'SUBANG - MOBIL') {
                       branchCode = 'SUB';
                    }else if (branchName == 'SUKABUMI - MOBIL') {
                       branchCode = 'SUK';
                    }else if (branchName == 'TASIKMALAYA - MOBIL') {
                       branchCode = 'TSK';
                    }else if (branchName == 'BANDUNG 3 - MOBIL') {
                       branchCode = 'BDG3';
                    }else if (branchName == 'KUDUS - MOBIL') {
                       branchCode = 'KDS';
                    }else if (branchName == 'MAGELANG - MOBIL') {
                       branchCode = 'MGL';
                    }else if (branchName == 'PEKALONGAN - MOBIL') {
                       branchCode = 'PEK';
                    }else if (branchName == 'PURWOKERTO - MOBIL') {
                       branchCode = 'PWO';
                    }else if (branchName == 'SEMARANG - MOBIL') {
                       branchCode = 'SMG';
                    }else if (branchName == 'SOLO - MOBIL') {
                       branchCode = 'SOL';
                    }else if (branchName == 'TEGAL - MOBIL') {
                       branchCode = 'TGL ';
                    }else if (branchName == 'YOGYAKARTA - MOBIL') {
                       branchCode = 'YGY';
                    }else if (branchName == 'DENPASAR - MOBIL') {
                       branchCode = 'DPS';
                    }else if (branchName == 'GIANYAR - MOBIL') {
                       branchCode = 'GIA';
                    }else if (branchName == 'GRESIK - MOBIL') {
                       branchCode = 'GRE';
                    }else if (branchName == 'JEMBER - MOBIL') {
                       branchCode = 'JEM';
                    }else if (branchName == 'KEDIRI - MOBIL') {
                       branchCode = 'KED';
                    }else if (branchName == 'MADIUN - MOBIL') {
                       branchCode = 'MAD';
                    }else if (branchName == 'MALANG - MOBIL') {
                       branchCode = 'MLG';
                    }else if (branchName == 'MATARAM - MOBIL') {
                       branchCode = 'MTM';
                    }else if (branchName == 'MOJOKERTO - MOBIL') {
                       branchCode = 'MJO';
                    }else if (branchName == 'SURABAYA 1 - MOBIL') {
                       branchCode = 'SBY';
                    }else if (branchName == 'SURABAYA 2 - MOBIL') {
                       branchCode = 'SBY2';
                    }else if (branchName == 'TUBAN - MOBIL') {
                       branchCode = 'TUB';
                    }else if (branchName == 'KUPANG - MOBIL') {
                       branchCode = 'KPG';
                    }else if (branchName == 'BANYUWANGI - MOBIL') {
                       branchCode = 'BYW';
                    }else if (branchName == 'BALIKPAPAN - MOBIL') {
                       branchCode = 'BLP';
                    }else if (branchName == 'BANJAR BARU - MOBIL') {
                       branchCode = 'BJB';
                    }else if (branchName == 'BANJARMASIN - MOBIL') {
                       branchCode = 'BJM';
                    }else if (branchName == 'BONTANG - MOBIL') {
                       branchCode = 'BON';
                    }else if (branchName == 'PALANGKARAYA - MOBIL') {
                       branchCode = 'PLK';
                    }else if (branchName == 'PONTIANAK - MOBIL') {
                       branchCode = 'PON';
                    }else if (branchName == 'SAMARINDA 1 - MOBIL') {
                       branchCode = 'SAM';
                    }else if (branchName == 'TARAKAN - MOBIL') {
                       branchCode = 'TAR';
                    }else if (branchName == 'SAMPIT - MOBIL') {
                       branchCode = 'SPT';
                    }else if (branchName == 'SINTANG - MOBIL') {
                       branchCode = 'SIN';
                    }else if (branchName == 'KETAPANG - MOBIL') {
                       branchCode = 'KTP';
                    }else if (branchName == 'GORONTALO - MOBIL') {
                       branchCode = 'GOR';
                    }else if (branchName == 'KENDARI - MOBIL') {
                       branchCode = 'KEN';
                    }else if (branchName == 'MAKASSAR - MOBIL') {
                       branchCode = 'MKS';
                    }else if (branchName == 'MANADO - MOBIL') {
                       branchCode = 'MDO';
                    }else if (branchName == 'PALU - MOBIL') {
                       branchCode = 'PAL';
                    }else if (branchName == 'PARE-PARE - MOBIL') {
                       branchCode = 'PRE';
                    }else if (branchName == 'KOTAMOBAGU - MOBIL') {
                       branchCode = 'KTG';
                    }else if (branchName == 'MAMUJU - MOBIL') {
                       branchCode = 'MJU';
                    }else if (branchName == 'MAKASSAR 2 - MOBIL') {
                       branchCode = 'MKS2';
                    }else if (branchName == 'LUWUK - MOBIL') {
                       branchCode = 'LWK';
                    }else if (branchName == 'JAYAPURA - MOBIL') {
                       branchCode = 'JAP';
                    }else if (branchName == 'SORONG - MOBIL') {
                       branchCode = 'SON';
                    }else if (branchName == 'AMBON - MOBIL') {
                       branchCode = 'AMB';
                    }else if (branchName == 'HO-COP FLEET - MOBIL') {
                       branchCode = 'CFT';
                    }else if (branchName == 'FLEET SURABAYA') {
                       branchCode = 'FRM.SBY';
                    }
                    
                    system.debug('branchCode'+branchCode);
                    ass.Letter_No__c = letterNo+'/PKWT/'+orgCode+'/'+branchCode +'/'+ bulan+'/'+tahun;
                    currentLetterNo = ass.Letter_No__c;
                }
                update assignmentList;
            }
        }
        list<HREMPINFO__c> HR = new list<HREMPINFO__c>();
        HR = [SELECT Letter_No__c FROM HREMPINFO__c WHERE Name = :empNo];
        if(HR.size()>0) {
            for(HREMPINFO__c info : HR) {
                info.Letter_No__c = currentLetterNo;
                System.debug('letter '+info.Letter_No__c);
            }
            update HR;
        }
        list<TMTRANREQUEST__c> TR = new list<TMTRANREQUEST__c>();
        TR = [SELECT Id, Start_Date__c, Letter_No__c FROM TMTRANREQUEST__c WHERE Employee_No__r.Name = :empNo];
        if(TR.size()>0) {
            for(TMTRANREQUEST__c trReq : TR) {
                trReq.Letter_No__c = currentLetterNo;
                System.debug('letter '+trReq.Letter_No__c);
            }
            update TR;
        }
    }
    
    public void getLetterNumberCabang(){
        date startDt = null;
        integer tahun = 0;
        string bulan = '';
        string letterNo = '';
        string empNo = '';
        currentLetterNo = '';
        HREMPASSIGNMENT__c asgn = new HREMPASSIGNMENT__c();
        asgn = [SELECT Id, Start_Date__c, Letter_No__c,Employee_No__r.Name FROM HREMPASSIGNMENT__c WHERE Id = :recId];
        empNo = asgn.Employee_No__r.Name;
        System.debug('empNo '+empNo);
        System.debug('rec '+asgn.Letter_No__c);
        if(asgn.Letter_No__c != null && asgn.Letter_No__c != '') {
            System.debug('tes');
            currentLetterNo = asgn.Letter_No__c;
        }
        else {
            System.debug('tis');
            list<Letter_Number_Sequence__c> lnsList = [SELECT Name FROM Letter_Number_Sequence__c WHERE Letter_Type__c IN ('PKWT Kantor Pusat','PKWT Kantor Cabang') order by Name desc];
            
            integer letterNumObjSize = lnsList.size();        
            
            if(letterNumObjSize<10){
                    letterNo = '0000'+ string.valueOf(letterNumObjSize);
            }else if(letterNumObjSize>=10 && letterNumObjSize<100){
                    letterNo = '000'+ string.valueOf(letterNumObjSize);
            }else if(letterNumObjSize>=100 && letterNumObjSize<1000){
                    letterNo = '00'+ string.valueOf(letterNumObjSize);
            }else if(letterNumObjSize>=1000 && letterNumObjSize<10000){
                    letterNo = '0'+ string.valueOf(letterNumObjSize);
            }else if(letterNumObjSize>=10000 && letterNumObjSize<100000){
                    letterNo = string.valueOf(letterNumObjSize);
            }
            
            list<HREMPASSIGNMENT__c> assignmentList = [SELECT Id, Start_Date__c, Letter_No__c,Organization_Group__c FROM HREMPASSIGNMENT__c WHERE Id = :recId];
            string regional = '';
            string s1 = '';
            string s2 = '';
            if(assignmentList.size()>0){
                for(HREMPASSIGNMENT__c ass : assignmentList){
                    startDt = date.valueOf(letterDt);
                    tahun = startDt.year();
                    bulan = bulanInRomawiMap.get(startDt.month());
                    regional = ass.Organization_Group__c;
                    s1 = regional.substring(0,3);
					s2 = regional.substring(9, 10);
                    ass.Letter_No__c = letterNo+'/PKWT/HRD '+s1+' - '+s2+'/'+bulan+'/'+tahun;
                    currentLetterNo = ass.Letter_No__c;
                }
                update assignmentList;
            }
        }
        list<HREMPINFO__c> HR = new list<HREMPINFO__c>();
        HR = [SELECT Letter_No__c FROM HREMPINFO__c WHERE Name = :empNo];
        if(HR.size()>0) {
            for(HREMPINFO__c info : HR) {
                info.Letter_No__c = currentLetterNo;
                System.debug('letter '+info.Letter_No__c);
            }
            update HR;
        }
        list<TMTRANREQUEST__c> TR = new list<TMTRANREQUEST__c>();
        TR = [SELECT Id, Start_Date__c, Letter_No__c FROM TMTRANREQUEST__c WHERE Employee_No__r.Name = :empNo];
        if(TR.size()>0) {
            for(TMTRANREQUEST__c trReq : TR) {
                trReq.Letter_No__c = currentLetterNo;
                System.debug('letter '+trReq.Letter_No__c);
            }
            update TR;
        }
    }
    
    public class Wrapper{
        public string Element{get;set;}
        public decimal Values{get;set;}
    }
}