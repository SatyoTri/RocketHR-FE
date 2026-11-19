public class PKWTTController {
    public HRPERADDRESS__c AddrObj {get;set;}
    public list<HREMPASSIGNMENT__c> AssignObj {get;set;}
    public list<HREMPASSIGNMENT__c> AssignObj2 {get;set;}
    public list<HREMPASSIGNMENT__c> NPIC {get;set;}
    public list<PYEMPELEMENT__c> EmploymentObj {get;set;}
    public list<PYEMPELEMENTDETAIL__c> EmploymentDet {get;set;}
    public list<HREMPINFO__c> AssignObjDirect {get;set;}
    public list<HREMPASSIGNMENT__c> AssignObjDirectBod {get;set;}
    public PYSETTING__c SettObj {get;set;}
    public list<Wrapper> wrapperList {get;set;}
    public string recId {get;set;}
    public string letterCity {get;set;}
    public string letterPIC {get;set;}
    public string jobTitle {get;set;}
    public integer period {get;set;}
    public string strtgl {get;set;}
    public string systemToday {get;set;}
    public string letterDate {get;set;}
	public string letterDt {get;set;}
    public string startDateStr{get;set;}
    public string endDateStr{get;set;}    
    public string place_DOB {get;set;}
    public string Address {get;set;}
    public string currentLetterNo {get;set;}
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
    public string empNo2 {get;set;}
    public string status {get;set;}
    public string posisi {get;set;}
    public string jobgrade {get;set;}
    public string unitkrj {get;set;}
    public string tempat {get;set;}
    public integer periode {get;set;}
    public date startDate {get;set;}
    public string terbilang {get;set;}
    public string lettersurat {get;set;}
    public string letterno {get;set;}
    public string lettertgl {get;set;}
    public string orgName {get;set;}
    public string orgCode {get;set;}
    public string branchName {get;set;}
    public string branchCode {get;set;}
    public string dayinWord {get;set;}
    public string dayinIndonesia {get;set;}
    public string lokasi {get;set;}
    public string lokasiName {get;set;}
    public string lokasiType {get;set;}
    public string level {get;set;}
    public string jabatan {get;set;}
    public string picName {get;set;}
    public string ttdPihakPertamaName {get;set;}
    public string ttdPihakPertamaPosition {get;set;}
    public string suratKuasaName {get;set;}
    public string suratKuasaPosition {get;set;}
    public string directPosition {get;set;}
    public string directSupervisorDept {get;set;}
    public string directSupervisorBod {get;set;}
    public string directSupervisorBodName {get;set;}
    public string organizationName {get;set;}
	public string organizationGroup {get;set;}
    public string nodeptHC {get;set;}
    public string jobTitles {get;set;}
    public string workLocationEmp {get;set;}
    /*
    public string organizationName {get;set;}
    public string organizationGroup {get;set;}
	*/
    
    map<string, PYEMPELEMENT__c> PYEMPELEMENTMAP = new map<string, PYEMPELEMENT__c>();
    map<string, PYEMPELEMENTDETAIL__c> PYEMPELEMENTDET = new map<string, PYEMPELEMENTDETAIL__c>();
    public map<string,string> dayMap = new map<string,string>{'Monday' => 'Senin', 'Tuesday' => 'Selasa', 'Wednesday' => 'Rabu', 'Thursday' => 'Kamis', 'Friday' => 'Jumat', 'Saturday' => 'Sabtu', 'Sunday' => 'Minggu'};                                                                                                                         
    public map<integer,string> monthMap = new map<integer,string>{1 => 'Januari', 2 => 'Februari', 3 => 'Maret', 4 => 'April', 5 => 'Mei', 6 => 'Juni', 7 => 'Juli',
                                                                                                                                  8 => 'Agustus', 9 => 'September', 10 => 'Oktober', 11 => 'November', 12 => 'Desember'};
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
            return huruf[math.mod(integer.valueOf(angka),10)] +'belas ';
        }
        if(angka>=20 && angka <100)
        {
            return huruf[integer.valueOf(angka)/10] +' Puluh '+huruf[math.mod(integer.valueOf(angka),10)];
        }
        if(angka < 200) {
            return 'Seratus '+angkaToTerbilang(math.mod(integer.valueOf(angka),100));
        }
        if(angka < 1000) {
            return huruf[integer.valueOf(angka)/100] +' Ratus '+angkaToTerbilang(math.mod(integer.valueOf(angka),100));
        }
        if(angka < 2000) {
            return 'seribu '+angkaToTerbilang(math.mod(integer.valueOf(angka),1000));
        }
        if(angka < 1000000) {
            return angkaToTerbilang(integer.valueOf(angka)/1000)+' Ribu '+ angkaToTerbilang(math.mod(integer.valueOf(angka),1000));
        }
        return '';
    }
    
    public PKWTTController() {
        EmploymentObj = new list<PYEMPELEMENT__c>();
        integer bulan = integer.valueOf(system.now().month());
        string strmonth = monthMap.get(bulan);
        strtgl = string.valueOf(system.now().day())+' '+strmonth+' '+string.valueOf(system.now().year());
//        integer month;
        string month = '';
        integer monthday;
        integer monthyear;
        string month1;
        string monthend;
        integer monthendday;
        integer monthendyear;
        string monthend1;
        integer tahun;
        integer periodmth;
        date endperiod;
        /*period = '';*/
        letterDate      = '............';
        letterCity      = '............';
        //letterPIC     = '............';//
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
        NPIC = new list<HREMPASSIGNMENT__c>();
        NPIC = [SELECT Employee_Name_Formula__c,Job_Title_Name2__c FROM HREMPASSIGNMENT__c WHERE Employee_No__c=:LetterPIC AND Is_Primary__c = true AND Start_Date__c <= :system.today() AND End_Date__c >= :system.today()];
        
        for(HREMPASSIGNMENT__c ASGN : NPIC) {
                        LetterPIC = ASGN.Employee_Name_Formula__c;
        }
        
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
                    WHERE Id = :recId ];
					/*
            		[SELECT Letter_No__c,Employee_No__r.Full_Name__r.Name,Employee_No__r.Full_Name__r.Gender_Convert_Name__c,Start_Date__c,End_Of_Period__c,Contract_Period_Month__c,
                    Employee_No__r.Full_Name__r.Place_Date_of_Birth__c,Employee_No__r.Full_Name__r.NRIC_No__c,Position_Name__r.Name,Grade_Name__r.Name,Employee_Status__c,
                    Organization_Group__c,Company_Office__c,Employee_Name_Formula__c FROM HREMPASSIGNMENT__c WHERE Id = :recId ];
        			*/
        if(AssignObj.size()>0){
                for (HREMPASSIGNMENT__c HREMP : AssignObj) {
                    /*letter = HREMP.Letter_No__c;
                    namakry = HREMP.Employee_No__r.Full_Name__r.Name;
                    gender = HREMP.Employee_No__r.Full_Name__r.Gender_Convert_Name__c;
                    ktp = HREMP.Employee_No__r.Full_Name__r.NRIC_No__c;
                    tgl_lhr = HREMP.Employee_No__r.Full_Name__r.Place_Date_of_Birth__c;
                    empNo = HREMP.Employee_No__c;
                    status = HREMP.Employee_Status__c;
                    periode = integer.valueOf(HREMP.Contract_Period_Month__c);
                    period = string.valueOf(HREMP.Contract_Period_Month__c);
                    monthday = integer.valueOf(HREMP.Start_Date__c.day());
                    month = integer.valueOf(HREMP.Start_Date__c.month());
                    monthyear = integer.valueOf(HREMP.Start_Date__c.year());
                    monthendday = integer.valueOf(HREMP.End_of_Period__c.day());
                    monthend = integer.valueOf(HREMP.End_of_Period__c.month());
                    monthendyear = integer.valueOf(HREMP.End_of_Period__c.year());
                    LetterPIC = HREMP.Employee_Name_Formula__c;
                    tempat = HREMP.Company_Office__c;
                    level = HREMP.Position_Level__c;
                    lokasi = HREMP.Work_Location_Name__c;
                    lokasiName = HREMP.Work_Location_Name__r.Name;
                    lokasiType = HREMP.Work_Location_Type__c;
                    directPosition = HREMP.Direct_Supervisor__c;
                    organizationName = HREMP.Organization_Name2__c;
                    organizationGroup = HREMP.Organization_Group__c;*/
                    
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
                    jobTitles = HREMP.Job_Title_Name2__c;
                }
        }
        
        terbilang = angkaToTerbilang(integer.valueOf(periode));
        
        AssignObj2 = new list<HREMPASSIGNMENT__c>();
        AssignObj2 = [SELECT Employee_No__c,Position_Name__r.Name,Grade_Name__r.Name,Organization_Group__c,Start_Date__c
                      FROM HREMPASSIGNMENT__c WHERE Id = :recId AND Employee_Status__c = 'Probation' AND Action_Type__c = '-'];
        
        if(AssignObj2.size()>0){
                for(HREMPASSIGNMENT__c HREMP2 : AssignObj2) {
                    empNo2 = HREMP2.Employee_No__c;
                    posisi = HREMP2.Position_Name__r.Name;
                    jobgrade = HREMP2.Grade_Name__r.Name;
                    unitkrj = HREMP2.Organization_Group__c;
                    startDate = HREMP2.Start_Date__c;
                }
        }
        
        system.debug('startDate : '+startDate);
        system.debug('EmpNo2 : '+empNo2);
        system.debug('status : '+status);
        map<string, PYEMPELEMENT__c> PYEMPELEMENTMAP = new map<string, PYEMPELEMENT__c>();
                EmploymentObj = [SELECT Element_Name__r.Name, Value_Result__c,Employee_No__c,Start_Date__c,Element_Value__c,End_Date__c,Element_Name__r.Element_Code__c
                             FROM PYEMPELEMENT__c WHERE Employee_No__c = :empNo2 AND Element_Name__r.Show_on_Letter__c = '1' 
                             AND Start_Date__c <= :startDate AND End_Date__c >= :startDate];
                EmploymentDet = [SELECT Element_Name__r.Name,Element_Value_Full__c,Payment_Start_Date__c FROM PYEMPELEMENTDETAIL__c WHERE Pre_MTD_Header_Id__r.Employee_No__c = :empNo2 AND Element_Name__r.Show_on_Letter__c = '1'
                             AND CALENDAR_MONTH(Payment_Start_Date__c) = :bulan AND CALENDAR_YEAR(Payment_Start_Date__c) = :tahun];
                //urut = PYEMPELEMENTList;
        //for(PYEMPELEMENT__c PYEMP : EmploymentObj) {
        //    PYEMPELEMENTMAP.put(PYEMP.Employee_No__c,PYEMP);
        //}
        
        map<string, HRPERADDRESS__c> ADDRESSMAP = new map<string, HRPERADDRESS__c>();
                List<HRPERADDRESS__c> HRPERADDRESSList = [SELECT Full_Name__r.Name,Address__c, Address_Status__c FROM HRPERADDRESS__c WHERE Address_Status__c = 'Yes'];
        for(HRPERADDRESS__c ADDR : HRPERADDRESSList) {
            ADDRESSMAP.put(ADDR.Full_Name__r.Name,ADDR);
        }
        if(ADDRESSMAP.containsKey(namakry))
        {
            HRPERADDRESS__c ADDRESS1 = ADDRESSMAP.get(namakry);
            Address = ADDRESS1.Address__c;
        }
        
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
        
        /*
        period = periodMap.get(integer.valueOf(periode));
        System.debug('period :'+period);
        month = monthMap.get(integer.valueOf(startDate.month()));
        month1 = monthMap.get(integer.valueOf(month));
        system.debug('month : '+month1);
                startDateStr = startDate.day()+' '+month+' '+startDate.year();
                monthend1 = monthMap.get(integer.valueOf(monthend));
                endDateStr = monthendday+' '+monthend1+' '+monthendyear;
		        Datetime myDT = startDate;	
		        String dayinWord = myDT.format('EEEE');
        		dayinIndonesia = dayMap.get(dayinWord);*/
        
        /* get the name and position of the signaturer in the left side */
        /*
        PYSETTING__c settingObj = [SELECT PIC_BO_PA_BM__c FROM PYSETTING__c WHERE RecordType.Name = 'Setting Personal'];
        */
        PYSETTING__c settingObj = [SELECT PIC_SK_Dept_Head_2__c, PIC_BO_PA_BM__c, PIC_HO_PA_Div_Head__c, PIC_HO_PA_Dept_Head__c,PIC_HO_PA_Staff_Section__c,PIC_BO_PA_Staff__r.Name,PIC_BO_PA_Section_Head__r.Name FROM PYSETTING__c WHERE RecordType.Name = 'Setting Personal'];

        string positionName =  settingObj.PIC_BO_PA_BM__c;
        string positionNameLetter = '';
        list<HREMPASSIGNMENT__c> assignmentLetterObj = new list<HREMPASSIGNMENT__c>();
        list<HREMPASSIGNMENT__c> assignmentObj = new list<HREMPASSIGNMENT__c>();
        assignmentObj = [SELECT Id, Job_Title_Name2__c, Employee_Name_Formula__c FROM HREMPASSIGNMENT__c WHERE Position_Name__c = :positionName 
                                          AND Is_Primary__c = true AND Start_Date__c <= today AND End_Date__c >= today];
        
        if(assignmentObj.size()>0){
            for(HREMPASSIGNMENT__c ass : assignmentObj){
                jobTitle = ass.Job_Title_Name2__c;
                letterPIC = ass.Employee_Name_Formula__c;
            }
        }
    if (lokasiName == 'Head Office'){
            workLocationEmp = 'Kantor Pusat';
		}else{
			workLocationEmp = lokasiName ;
	}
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

        
        if(letterDate==''){
            letterDate = '...............';   
        }
        if(letterPIC==''){
            letterPIC = '...............';
        }
        if(letterCity==''){
            letterCity = '...............';
        }
        /*
        if(jobTitle==''){
            jobTitle = '...............';
        }
        */
        //today = systemToday.day()+' '+month1;
    }
    
    public list<Wrapper> getSalary() {
        wrapperList = new list<Wrapper>();
        Wrapper wrap = null;
        if(EmploymentObj.size()>0) {
            for(PYEMPELEMENT__c PYEMP : EmploymentObj) {
                PYEMPELEMENTMAP.put(PYEMP.Element_Name__r.Element_Code__c,PYEMP);
                wrap = new Wrapper();
                wrap.Element = PYEMP.Element_Name__r.Name;
                IF(PYEMP.Element_Name__r.Element_Code__c.contains('T010')) {
                    //PYEMPELEMENTMAP.get('T010');
                    wrap.Values = PYEMP.Element_Value__c;
                }
                else {
                    wrap.Values = PYEMP.Value_Result__c;
                }
                wrapperList.add(wrap);
            }
        }
        else if(EmploymentDet.size()>0) {
            for(PYEMPELEMENTDETAIL__c EMPDET : EmploymentDet) {
                PYEMPELEMENTDET.put(EMPDET.Element_Name__r.Element_Code__c,EMPDET);
                wrap = new Wrapper();
                wrap.Element = EMPDET.Element_Name__r.Name;
                wrap.Values = EMPDET.Element_Value_Full__c;
                wrapperList.add(wrap);
            }
        }
        system.debug('test '+PYEMPELEMENTMAP);
        return wrapperList;
    }
        
        public void getLetterNumber(){
        date startDt = null;
        integer tahun = 0;
        string bulan = '';
        string letterNo = '';
        currentLetterNo = '';
		HREMPASSIGNMENT__c asgn = new HREMPASSIGNMENT__c();
        asgn = [SELECT Id, Start_Date__c, Letter_No__c,Employee_No__c FROM HREMPASSIGNMENT__c WHERE Id = :recId];
        System.debug('rec '+asgn.Letter_No__c);
        if(asgn.Letter_No__c != null && asgn.Letter_No__c != '') {
            System.debug('tes');
            currentLetterNo = asgn.Letter_No__c;
        }
        else {
            System.debug('tis');
            list<Letter_Number_Sequence__c> lnsList = [SELECT Name FROM Letter_Number_Sequence__c WHERE Letter_Type__c IN ('PKWTT untuk MT', 'PKWTT Kantor Pusat')];
            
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
            
            list<HREMPASSIGNMENT__c> assignmentList = [SELECT Id, Start_Date__c, Letter_No__c, Organization_Group__c, Work_Location_Name_Formula__c  FROM HREMPASSIGNMENT__c WHERE Id = :recId];
            
            if(assignmentList.size()>0){
                for(HREMPASSIGNMENT__c ass : assignmentList){
                    startDt = date.valueOf(letterDt);
                    tahun = startDt.year();
                    bulan = bulanInRomawiMap.get(startDt.month());
                    orgName =  ass.Organization_Group__c;
                    branchName = ass.Work_Location_Name_Formula__c;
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
                    system.debug('branchName : '+branchName);
                    if(branchName == 'Banda Aceh - Mobil'){
                       branchCode = 'BAC';
                    }else if (branchName == 'Batam - Mobil') {
                       branchCode = 'BTM';
                    }else if (branchName == 'Head Office') {
                       branchCode = 'HO';
                    }else if (branchName == 'Bukit Tinggi - Mobil') {
                       branchCode = 'BKT';
                    }else if (branchName == 'Duri - Mobil') {
                       branchCode = 'DUR';
                    }else if (branchName == 'Medan - Mobil') {
                       branchCode = 'MDN';
                    }else if (branchName == 'Padang - Mobil') {
                       branchCode = 'PDG';
                    }else if (branchName == 'Pekanbaru - Mobil') {
                       branchCode = 'PKB';
                    }else if (branchName == 'Rantau Prapat - Mobil') {
                       branchCode = 'RPT';
                    }else if (branchName == 'Tanjung Pinang - Mobil') {
                       branchCode = 'TJP ';
                    }else if (branchName == 'Ujung Batu - Mobil') {
                       branchCode = 'UJB';
                    }else if (branchName == 'Bandar Jaya - Mobil') {
                       branchCode = 'BJY';
                    }else if (branchName == 'Baturaja - Mobil') {
                       branchCode = 'BRJ';
                    }else if (branchName == 'Bengkulu - Mobil') {
                       branchCode = 'BKL';
                    }else if (branchName == 'Lampung - Mobil') {
                       branchCode = 'LMP';
                    }else if (branchName == 'Lampung - Motor') {
                       branchCode = 'LMP2';
                    }else if (branchName == 'Lubuk Linggau - Mobil') {
                       branchCode = 'LBL';
                    }else if (branchName == 'Palembang - Mobil') {
                       branchCode = 'PLB';
                    }else if (branchName == 'Palembang 2 - Mobil') {
                       branchCode = 'PLB2';
                    }else if (branchName == 'Pangkal Pinang - Mobil') {
                       branchCode = 'PKP';
                    }else if (branchName == 'Tanggamus - Motor') {
                       branchCode = 'TGS';
                    }else if (branchName == 'Tulang Bawang - Motor') {
                       branchCode = 'TLB';
                    }else if (branchName == 'JAMBI - Mobil') {
                       branchCode = 'JMB';
                    }else if (branchName == 'MUARA BUNGO - Mobil') {
                       branchCode = 'MBG';
                    }else if (branchName == 'BEKASI - Mobil') {
                       branchCode = 'BKS';
                    }else if (branchName == 'BSD - Mobil') {
                       branchCode = 'BSD';
                    }else if (branchName == 'CIBINONG - Mobil') {
                       branchCode = 'CBG';
                    }else if (branchName == 'CIBUBUR - Mobil') {
                       branchCode = 'CBB';
                    }else if (branchName == 'CIKARANG - Mobil') {
                       branchCode = 'CKR';
                    }else if (branchName == 'FATMAWATI - Mobil') {
                       branchCode = 'FAT';
                    }else if (branchName == 'KEBON JERUK - Mobil') {
                       branchCode = 'KBJ';
                    }else if (branchName == 'KELAPA GADING - Mobil') {
                       branchCode = 'KLP';
                    }else if (branchName == 'KEMAYORAN - Mobil') {
                       branchCode = 'KMY';
                    }else if (branchName == 'MATRAMAN - Mobil') {
                       branchCode = 'MTN';
                    }else if (branchName == 'TANGERANG 2 - Mobil') {
                       branchCode = 'TGR2';
                    }else if (branchName == 'TANJUNG DUREN - Mobil') {
                       branchCode = 'TJD';
                    }else if (branchName == 'CILEGON - Mobil') {
                       branchCode = 'CLG';
                    }else if (branchName == 'DUREN TIGA 2 - Mobil') {
                       branchCode = 'DRT';
                    }else if (branchName == 'LEBAK BULUS - Mobil') {
                       branchCode = 'LBL';
                    }else if (branchName == 'PECENONGAN - Mobil') {
                       branchCode = 'PCN';
                    }else if (branchName == 'PONDOK GEDE - Mobil') {
                       branchCode = 'PGD';
                    }else if (branchName == 'RANGKAS BITUNG - Mobil') {
                       branchCode = 'RKB';
                    }else if (branchName == 'SERANG - Mobil') {
                       branchCode = 'SRG';
                    }else if (branchName == 'TANGERANG 1 - Mobil') {
                       branchCode = 'TGR';
                    }else if (branchName == 'BANDUNG - Mobil') {
                       branchCode = 'BDG';
                    }else if (branchName == 'BANDUNG 2 - Mobil') {
                       branchCode = 'BDG2';
                    }else if (branchName == 'BOGOR - Mobil') {
                       branchCode = 'BGR';
                    }else if (branchName == 'CIREBON - Mobil') {
                       branchCode = 'CRB';
                    }else if (branchName == 'GARUT - Mobil') {
                       branchCode = 'GRT';
                    }else if (branchName == 'KARAWANG - Mobil') {
                       branchCode = 'KRG';
                    }else if (branchName == 'SUBANG - Mobil') {
                       branchCode = 'SUB';
                    }else if (branchName == 'SUKABUMI - Mobil') {
                       branchCode = 'SUK';
                    }else if (branchName == 'TASIKMALAYA - Mobil') {
                       branchCode = 'TSK';
                    }else if (branchName == 'BANDUNG 3 - Mobil') {
                       branchCode = 'BDG3';
                    }else if (branchName == 'KUDUS - Mobil') {
                       branchCode = 'KDS';
                    }else if (branchName == 'MAGELANG - Mobil') {
                       branchCode = 'MGL';
                    }else if (branchName == 'PEKALONGAN - Mobil') {
                       branchCode = 'PEK';
                    }else if (branchName == 'PURWOKERTO - Mobil') {
                       branchCode = 'PWO';
                    }else if (branchName == 'SEMARANG - Mobil') {
                       branchCode = 'SMG';
                    }else if (branchName == 'SOLO - Mobil') {
                       branchCode = 'SOL';
                    }else if (branchName == 'TEGAL - Mobil') {
                       branchCode = 'TGL ';
                    }else if (branchName == 'YOGYAKARTA - Mobil') {
                       branchCode = 'YGY';
                    }else if (branchName == 'DENPASAR - Mobil') {
                       branchCode = 'DPS';
                    }else if (branchName == 'GIANYAR - Mobil') {
                       branchCode = 'GIA';
                    }else if (branchName == 'GRESIK - Mobil') {
                       branchCode = 'GRE';
                    }else if (branchName == 'JEMBER - Mobil') {
                       branchCode = 'JEM';
                    }else if (branchName == 'KEDIRI - Mobil') {
                       branchCode = 'KED';
                    }else if (branchName == 'MADIUN - Mobil') {
                       branchCode = 'MAD';
                    }else if (branchName == 'MALANG - Mobil') {
                       branchCode = 'MLG';
                    }else if (branchName == 'MATARAM - Mobil') {
                       branchCode = 'MTM';
                    }else if (branchName == 'MOJOKERTO - Mobil') {
                       branchCode = 'MJO';
                    }else if (branchName == 'SURABAYA 1 - Mobil') {
                       branchCode = 'SBY';
                    }else if (branchName == 'SURABAYA 2 - Mobil') {
                       branchCode = 'SBY2';
                    }else if (branchName == 'TUBAN - Mobil') {
                       branchCode = 'TUB';
                    }else if (branchName == 'KUPANG - Mobil') {
                       branchCode = 'KPG';
                    }else if (branchName == 'BANYUWANGI - Mobil') {
                       branchCode = 'BYW';
                    }else if (branchName == 'BALIKPAPAN - Mobil') {
                       branchCode = 'BLP';
                    }else if (branchName == 'BANJAR BARU - Mobil') {
                       branchCode = 'BJB';
                    }else if (branchName == 'BANJARMASIN - Mobil') {
                       branchCode = 'BJM';
                    }else if (branchName == 'Bontang - Mobil') {
                       branchCode = 'BON';
                    }else if (branchName == 'Palangkaraya - Mobil') {
                       branchCode = 'PLK';
                    }else if (branchName == 'Pontianak - Mobil') {
                       branchCode = 'PON';
                    }else if (branchName == 'Samarinda 1 - Mobil') {
                       branchCode = 'SAM';
                    }else if (branchName == 'Tarakan - Mobil') {
                       branchCode = 'TAR';
                    }else if (branchName == 'Sampit - Mobil') {
                       branchCode = 'SPT';
                    }else if (branchName == 'Sintang - Mobil') {
                       branchCode = 'SIN';
                    }else if (branchName == 'Ketapang - Mobil') {
                       branchCode = 'KTP';
                    }else if (branchName == 'Gorontalo - Mobil') {
                       branchCode = 'GOR';
                    }else if (branchName == 'Kendari - Mobil') {
                       branchCode = 'KEN';
                    }else if (branchName == 'Makasar - Mobil') {
                       branchCode = 'MKS';
                    }else if (branchName == 'Manado - Mobil') {
                       branchCode = 'MDO';
                    }else if (branchName == 'Palu - Mobil') {
                       branchCode = 'PAL';
                    }else if (branchName == 'Pare-Pare - Mobil') {
                       branchCode = 'PRE';
                    }else if (branchName == 'Kotamubagu - Mobil') {
                       branchCode = 'KTG';
                    }else if (branchName == 'Mamuju - Mobil') {
                       branchCode = 'MJU';
                    }else if (branchName == 'Makasar 2 - Mobil') {
                       branchCode = 'MKS2';
                    }else if (branchName == 'Luwuk - Mobil') {
                       branchCode = 'LWK';
                    }else if (branchName == 'Jayapura - Mobil') {
                       branchCode = 'JAP';
                    }else if (branchName == 'Sorong - Mobil') {
                       branchCode = 'SON';
                    }else if (branchName == 'Ambon - Mobil') {
                       branchCode = 'AMB';
                    }else if (branchName == 'HO-COP FLEET - Mobil') {
                       branchCode = 'CFT';
                    }else if (branchName == 'FLEET SURABAYA') {
                       branchCode = 'FRM.SBY';
                    }
            
                    ass.Letter_No__c = letterNo+'/PKWTT/'+orgCode+'/'+branchCode+'/'+bulan+'/'+tahun;
                    currentLetterNo = ass.Letter_No__c;
                }
                update assignmentList;
            }
        }
    }
       
    public class Wrapper {
        public string Element{get;set;}
        public decimal Values{get;set;}

    }
}