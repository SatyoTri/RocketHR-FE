public class FormSuratController {
    public list<Wrapper> wrapperList {get;set;}
    public list<SelectOption> subTypeList {get;set;}
    public list<HREMPDISCIPLINE__c> disciplineList {get;set;}
    public list<TMTRANREQUEST__c> trxRequestList {get;set;}
    public list<HREMPASSIGNMENT__c> assignmentList {get;set;}
    public list<HREMPASSIGNMENT__c> assignmentTwoList {get;set;}
    public HREMPINFO__c person{get;set;}
    public HREMPINFO__c person2{get;set;}
    public HREMPINFO__c selectedNIK{get;set;}
    public TMTRANREQUEST__c inputData {get;set;}
    public string selectedType{get;set;}
    public string selectedSubType{get;set;}
    public string selectedFilter {get;set;}
    public string article {get;set;}
    public string section {get;set;}
    public string part {get;set;}
    public string content {get;set;}
    public string letterCity {get;set;}
    public string letterPIC {get;set;}
    public string letterPIC2 {get;set;}
    public string nik {get;set;}
    public string recId {get;set;}
    public string trxEmpNo {get;set;}
    public string trxEmpStatus {get;set;}
    public string trxStartDate {get;set;}
    public string letterDateStr{get;set;}
    public string lettersurat {get;set;}
    public string letterno {get;set;}
    public string letternofs {get;set;}
    public integer gapok {get;set;}
    public integer Tspesial {get;set;}
    public integer Tkhusus {get;set;}
    public integer bantuanpenugasan {get;set;}
    public integer bantuantempat {get;set;}
    public date lettertgl {get;set;}
    public date letterDate {get;set;}
    public date startDate {get;set;}
    public date endDate {get;set;}
    public date processDate {get;set;}
    public boolean isDisplayed{get;set;}
    public boolean isChecked{get;set;}
    public boolean displayComp{get;set;}
    public boolean displayCompReg{get;set;}
    public boolean displayOtherInfo{get;set;}
    public boolean displayDiscipline {get;set;}
    public boolean displayTransaction {get;set;}
    public boolean displayAssignment {get;set;}
    public boolean displayAssignment2 {get;set;}
    public boolean displayPIC {get;set;}
    public boolean displayDate {get;set;}
    public boolean displayNIK {get;set;}
    public boolean displayUpperMessage {get;set;}
    public boolean displayLowerMessage {get;set;}
    public boolean displayPayroll {get;set;}
    public boolean displayPayroll2 {get;set;}
    public boolean displayPayroll3 {get;set;}
    public map<string,string> personalNameMap {get;set;}
    public map<integer,string> monthMap = new map<integer,string>{1 => 'Januari', 2 => 'Februari', 3 => 'Maret', 4 => 'April', 5 => 'Mei', 6 => 'Juni', 7 => 'Juli',
                                                                  8 => 'Agustus', 9 => 'September', 10 => 'Oktober', 11 => 'November', 12 => 'Desember'};     
    public FormSuratController(){
        gapok = null;
        Tspesial = null;
        Tkhusus = null;
        bantuanpenugasan = null;
        bantuantempat = null;
        isDisplayed = false;
        isChecked = false;
        displayCompReg = false;
        displayOtherInfo = false;
        displayDiscipline = false;
        displayTransaction = false;
        displayAssignment = false;
        displayAssignment2 = false;
        displayPIC = false;
        displayDate = false;
        displayNIK = false;
        displayUpperMessage = false;
        displayLowerMessage = false;
        displayComp = false;
        displayPayroll = false;
        displayPayroll2 = false;
        displayPayroll3 = false;
        letterDateStr = '';
        person = new HREMPINFO__c();
        person2 = new HREMPINFO__c();
        selectedNIK = new HREMPINFO__c();
        inputData = new TMTRANREQUEST__c();
        disciplineList = new list<HREMPDISCIPLINE__c>();
        trxRequestList = new list<TMTRANREQUEST__c>();
        assignmentList = new list<HREMPASSIGNMENT__c>();
        assignmentTwoList = new list<HREMPASSIGNMENT__c>();
        personalNameMap = new map<string,string>();
        wrapperList = new list<Wrapper>();
    }
    
    public list<SelectOption> getTypeList(){
        list<SelectOption> tipe = new list<SelectOption>();
        tipe.add(new SelectOption('None','--None--'));
        tipe.add(new SelectOption('Surat Peringatan','Surat Peringatan'));
        tipe.add(new SelectOption('Surat Keputusan','Surat Keputusan'));
        tipe.add(new SelectOption('Surat Perjanjian Kerja','Surat Perjanjian Kerja')); 
        tipe.add(new SelectOption('Surat Keterangan','Surat Keterangan'));
        tipe.add(new SelectOption('Surat Addendum','Surat Addendum'));
        return tipe;
    }
    
    public list<SelectOption> getFilterByList(){
        list<SelectOption> tipe = new list<SelectOption>();
        tipe.add(new SelectOption('None','--None--'));
        tipe.add(new SelectOption('Date','Date'));
        tipe.add(new SelectOption('NIP','NIP'));
        return tipe;
    }
    
    public void changeSubType(){
        subTypeList = new list<SelectOption>();
        
        if(selectedType == 'Surat Peringatan'){
            subTypeList.add(new selectOption('STT','Surat Teguran Tertulis'));
            subTypeList.add(new selectOption('SP I','Surat Peringatan I'));
            subTypeList.add(new selectOption('SP II','Surat Peringatan II'));
            subTypeList.add(new selectOption('SP III','Surat Peringatan III'));
            isDisplayed = false;
        }else if(selectedType == 'Surat Keputusan'){
            subTypeList.add(new selectOption('Demotion','Demosi'));
            subTypeList.add(new selectOption('Promotion','Promosi'));
            //subTypeList.add(new selectOption('Mutation','Mutasi Perubahan Salary'));
            subTypeList.add(new selectOption('Mutasi Tanpa Perubahan Salary','Mutasi'));
            subTypeList.add(new selectOption('Rangkap Pegawai','Rangkap Pegawai'));
            subTypeList.add(new selectOption('Promosi Grade','Promosi Grade'));
            subTypeList.add(new selectOption('Pengangkatan Karyawan','Pengangkatan Karyawan'));
            isDisplayed = false;
        }else if(selectedType == 'Surat Perjanjian Kerja'){
            subTypeList.add(new selectOption('PKWT Kantor Pusat','PKWT'));
            //subTypeList.add(new selectOption('PKWT Kantor Cabang','PKWT Kantor Cabang'));
            subTypeList.add(new selectOption('PKWTT Kantor Pusat','PKWTT'));
            subTypeList.add(new selectOption('PKWTT untuk MT','PKWTT untuk MT'));
            subTypeList.add(new selectOption('Perjanjian Program Pendidikan','Perjanjian Program Pendidikan'));
            isDisplayed = false;
        }else if(selectedType == 'Surat Keterangan'){
            subTypeList.add(new selectOption('Reference Letter','Surat Pengajuan'));
            subTypeList.add(new selectOption('Surat Resign PHK','Surat Resign PHK'));
            subTypeList.add(new selectOption('Surat Resign Normal','Surat Resign Normal')); 
            isDisplayed = true;
        }else if(selectedType == 'Surat Addendum'){
            //subTypeList.add(new selectOption('Addendum PKWT Dengan Perubahan Salary','Perpanjangan Kontrak Dengan Perubahan Salary'));
            subTypeList.add(new selectOption('Addendum PKWT Tanpa Perubahan Salary','Perpanjangan Kontrak'));
            //subTypeList.add(new selectOption('Rotasi Dengan Perubahan Salary','Rotasi Dengan Perubahan Salary')); 
            subTypeList.add(new selectOption('Rotasi Tanpa Perubahan Salary','Rotasi'));
            isDisplayed = false;
        }
    }
    
    public void changeSubType2() {
        if(selectedSubType == 'Reference Letter') {
            isDisplayed = true;
        }else{
            isDisplayed = false;
        }
    }

    public void changeSubType3() {
        if(selectedFilter=='None'){
            displayDate = false;
            displayNIK = false;
        }else if(selectedFilter=='Date'){
            displayDate = true;
            displayNIK = false;
        }else{
            displayDate = false;
            displayNIK = true;
        }
    }
    
    public PageReference showList(){
        set<Id> empNameIdSet = new set<Id>();
        list<HRPERINFO__c> personalObjList = new list<HRPERINFO__c>();
        date defaultDate = date.ValueOf('4000-12-31');
        wrapperList = new list<Wrapper>();
        Wrapper wrap = null;
        
        if(displayDate == true){
            if(startDate == null){
                displayUpperMessage = true;
                displayLowerMessage = false;
                ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,'FROM wajib diisi'));   
                return null;
            }
        }
        System.debug('selectedSubType '+selectedSubType);
        system.debug('defaultDate: '+defaultDate);
        system.debug('startDate: '+startDate);
        system.debug('endDate: '+endDate);
        
        if(selectedType == 'Surat Peringatan'){
            displayComp = false;
            string choose = '';
            if(selectedSubType == 'STT') {
                choose = 'Surat Teguran Tertulis';
            }
            else if(selectedSubType == 'SP I') {
                choose = 'Surat Peringatan I';
            }
            else if(selectedSubType == 'SP II') {
                choose = 'Surat Peringatan II';
            }
            else if(selectedSubType == 'SP III') {
                choose = 'Surat Peringatan III';
            }
            if(selectedFilter=='Date'){
                if(endDate != null){
                    disciplineList = [SELECT Id, Reference_No__c, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Warning_Level__r.Name, Discipline_Description__c, Start_Date__c, End_Date__c, Discipline_Period_Month__c
                                     FROM HREMPDISCIPLINE__c WHERE Warning_Level__r.Name = :choose AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate order by Employee_No__c];
                }else{
                    disciplineList = [SELECT Id, Reference_No__c, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Warning_Level__r.Name, Discipline_Description__c, Start_Date__c, End_Date__c, Discipline_Period_Month__c
                                     FROM HREMPDISCIPLINE__c WHERE Warning_Level__r.Name = :choose AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate order by Employee_No__c];
                }
            }else{
                disciplineList = [SELECT Id, Reference_No__c, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Warning_Level__r.Name, Discipline_Description__c, Start_Date__c, End_Date__c, Discipline_Period_Month__c
                                  FROM HREMPDISCIPLINE__c WHERE Warning_Level__r.Name = :choose AND Employee_No__c = :selectedNIK.LookupSelf__c order by Employee_No__c];
            }
            
            //Discipline object
            if(disciplineList.size()>0){
                displayDiscipline = true;
                displayCompReg = true;
                displayOtherInfo = true;
                displayTransaction = false;
                displayAssignment = false;
                displayAssignment2 = false;
                displayPIC = false;
                
                for(HREMPDISCIPLINE__c dis : disciplineList){
                    empNameIdSet.add(dis.Employee_No__r.Full_Name__c);
                    wrap = new Wrapper();
                    wrap.Id = dis.Employee_No__r.Full_Name__c;
                    //wrap.isSelected = false;
                    wrap.refNo = dis.Reference_No__c;
                    wrap.empNo = dis.Employee_No__r.Name;
                    wrap.theId = dis.Id;
                    wrap.dType = dis.Warning_Level__r.Name;
                    wrap.Description = dis.Discipline_Description__c;
                    wrap.period = dis.Discipline_Period_Month__c+' bulan';
                    wrap.sDate = dis.Start_Date__c;
                    wrap.eDate = dis.End_Date__c;
                    wrapperList.add(wrap);
                }
                
                personalObjList = [SELECT Id, Name, Profile_Picture__c, Birthplace__c, Date_of_Birth__c, Marital_Status__c, Religion__c, Gender__c, Nationality__c, 
                                    Home_Phone__c, Office_Email__c, NRIC_No__c, Family_Card_No__c, NRIC_Date__c, NRIC_Expiration_Date__c
                                    FROM HRPERINFO__c WHERE Id IN :empNameIdSet];
                                    
                for(HRPERINFO__c personal : personalObjList){
                    personalNameMap.put(personal.Id, personal.Name);
                }
            }else{
                displayDiscipline = true;
                displayCompReg = false;
                displayOtherInfo = false;
                displayTransaction = false;
                displayAssignment = false;
                displayAssignment2 = false;
                displayPIC = false;
            }
        }else if(selectedType == 'Surat Keterangan' || selectedType == 'Surat Keputusan'){
            displayComp = false;
            string selectedSub = '';
            string selectedSub2 = '';
                
            if(selectedSubType == 'Surat Resign PHK'){
                selectedSub = 'Terminate Employee';
                selectedSub2 = 'Diberhentikan';
                //modified by Todi
                if(selectedFilter=='Date'){
                    if(endDate != null){
                        assignmentTwoList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, 
                                            Start_Date__c, End_Date__c FROM HREMPASSIGNMENT__c WHERE Action_Type__c = :selectedSub AND Employee_No__r.Resignation__c = :selectedSub2 AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate
                                            order by Employee_No__c];   
                    }else{
                        assignmentTwoList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, 
                                            Start_Date__c, End_Date__c FROM HREMPASSIGNMENT__c WHERE Action_Type__c = :selectedSub AND Employee_No__r.Resignation__c = :selectedSub2 AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate
                                            order by Employee_No__c];   
                    }
                }else{  //selectedFilter = NIP
                    assignmentTwoList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, 
                                        Start_Date__c, End_Date__c FROM HREMPASSIGNMENT__c WHERE Action_Type__c = :selectedSub AND Employee_No__r.Resignation__c = :selectedSub2 AND Employee_No__c = :selectedNIK.LookupSelf__c
                                        order by Employee_No__c];   
                }
                
                if(assignmentTwoList.size()>0){
                    displayAssignment2 = true;
                    displayOtherInfo = true;
                    displayCompReg = false;
                    displayDiscipline = false;
                    displayTransaction = false;
                    displayAssignment = false;
                    displayPIC = false;
                }else{
                    displayAssignment2 = true;
                    displayOtherInfo = false;
                    displayCompReg = false;
                    displayDiscipline = false;
                    displayTransaction = false;
                    displayAssignment = false;
                    displayPIC = false;
                }
            }else if(selectedSubType == 'Surat Resign Normal'){
                selectedSub = 'Terminate Employee';
                selectedSub2 = 'Mengundurkan Diri';
                //modified by Todi
                if(selectedFilter=='Date'){
                    if(endDate != null){
                        assignmentTwoList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, 
                                            Start_Date__c, End_Date__c FROM HREMPASSIGNMENT__c WHERE Action_Type__c = :selectedSub AND Employee_No__r.Resignation__c = :selectedSub2 AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate
                                            order by Employee_No__c];   
                    }else{
                        assignmentTwoList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, 
                                            Start_Date__c, End_Date__c FROM HREMPASSIGNMENT__c WHERE Action_Type__c = :selectedSub AND Employee_No__r.Resignation__c = :selectedSub2 AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate
                                            order by Employee_No__c];   
                    }
                }else{  //selectedFilter = NIP
                    assignmentTwoList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, 
                                        Start_Date__c, End_Date__c FROM HREMPASSIGNMENT__c WHERE Action_Type__c = :selectedSub AND Employee_No__r.Resignation__c = :selectedSub2 AND Employee_No__c = :selectedNIK.LookupSelf__c
                                        order by Employee_No__c];   
                }
                
                if(assignmentTwoList.size()>0){
                    displayAssignment2 = true;
                    displayOtherInfo = true;
                    displayCompReg = false;
                    displayDiscipline = false;
                    displayTransaction = false;
                    displayAssignment = false;
                    displayPIC = false;
                }else{
                    displayAssignment2 = true;
                    displayOtherInfo = false;
                    displayCompReg = false;
                    displayDiscipline = false;
                    displayTransaction = false;
                    displayAssignment = false;
                    displayPIC = false;
                }
            }else if(selectedSubType == 'Demotion' || selectedSubType == 'Promotion' || selectedSubType == 'Mutation' || selectedSubType == 'Mutasi Tanpa Perubahan Salary'){
                displayPayroll = false;
                displayPayroll2 = false;
                if(selectedFilter=='Date'){
                    if(endDate != null){
                        if(selectedSubType == 'Mutasi Tanpa Perubahan Salary'){
                            System.debug('kesana');
                            displayPayroll = false;
                            displayPayroll2 = false;
                            selectedSub = 'Mutation';
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                             FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSub AND New_Status_Kepegawaian__c = 'Permanent' AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate
                                             order by Employee_No__c];  
                        }else{
                            displayPayroll2 = false;
                            displayPayroll3 = false;
                            System.debug('kesini');
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                             FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSubType AND New_Status_Kepegawaian__c = 'Permanent' AND Start_Date__c >= :startDate AND Start_Date__c <= :defaultDate
                                             order by Employee_No__c];  
                        }
                    }else{
                        if(selectedSubType == 'Mutasi Tanpa Perubahan Salary'){
                            System.debug('kesana');
                            displayPayroll = false;
                            displayPayroll2 = false;
                            selectedSub = 'Mutation';
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                              FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSub AND New_Status_Kepegawaian__c = 'Permanent' AND Start_Date__c >= :startDate AND Start_Date__c <= :defaultDate
                                              order by Employee_No__c];
                        }else{
                            displayPayroll2 = false;
                            displayPayroll3 = false;
                            System.debug('kesini');
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                              FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSubType AND New_Status_Kepegawaian__c = 'Permanent' AND Start_Date__c >= :startDate AND Start_Date__c <= :defaultDate
                                              order by Employee_No__c];
                        }
                    }
                }else{  //selectedFilter = NIP
                    if(selectedSubType == 'Mutasi Tanpa Perubahan Salary'){
                        displayPayroll = false;
                        displayPayroll2 = false;
                        selectedSub = 'Mutation';
                        System.debug('kesini');
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                          FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSub AND New_Status_Kepegawaian__c = 'Permanent' AND Employee_No__c = :selectedNIK.LookupSelf__c
                                          order by Employee_No__c];
                    }else{
                        displayPayroll2 = false;
                        displayPayroll3 = false;
                        System.debug('kesini');
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                          FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSubType AND New_Status_Kepegawaian__c = 'Permanent' AND Employee_No__c = :selectedNIK.LookupSelf__c
                                          order by Employee_No__c];
                    }
                }
                
                //Transaction Request object
                if(trxRequestList.size()>0){
                    displayTransaction = true;
                    displayOtherInfo = true;
                    displayCompReg = false;
                    displayDiscipline = false;
                    displayAssignment = false;
                    displayAssignment2 = false;
                    
                    for(TMTRANREQUEST__c trx : trxRequestList){
                        empNameIdSet.add(trx.Employee_No__r.Full_Name__c);
                    }
                    System.debug('empNameIdSet '+empNameIdSet);
                    
                    personalObjList = [SELECT Id, Name, Profile_Picture__c, Birthplace__c, Date_of_Birth__c, Marital_Status__c, Religion__c, Gender__c, Nationality__c, 
                                        Home_Phone__c, Office_Email__c, NRIC_No__c, Family_Card_No__c, NRIC_Date__c, NRIC_Expiration_Date__c
                                        FROM HRPERINFO__c WHERE Id IN :empNameIdSet];
                                        
                    for(HRPERINFO__c personal : personalObjList){
                        personalNameMap.put(personal.Id, personal.Name);
                    }
                }else{
                    displayTransaction = true;
                    displayOtherInfo = false;
                    displayCompReg = false;
                    displayDiscipline = false;
                    displayAssignment = false;
                    displayAssignment2 = false;
                }
            }else{
                if(selectedFilter=='Date'){
                    if(endDate != null){
                        if(selectedSubType == 'Promosi Grade') {
                            System.debug('kesini');
                            selectedSub = 'Adjust Employee Grade';
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                             FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSub AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate
                                             order by Employee_No__c];
                        }else{
                            System.debug('kesini');
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                             FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSubType AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate
                                             order by Employee_No__c];  
                        }
                    }else{
                        /*
                        if(selectedSubType == 'Mutasi Tanpa Perubahan Salary'){
                            selectedSub = 'Mutation';
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                              FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSub AND Start_Date__c >= :startDate AND Start_Date__c <= :defaultDate
                                              order by Employee_No__c];
                        }
                        */
                        if(selectedSubType == 'Promosi Grade') {
                            System.debug('kesini');
                            selectedSub = 'Adjust Employee Grade';
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                              FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSub AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate
                                              order by Employee_No__c];
                        }else{
                            displayPayroll = false;
                            displayPayroll2 = false;
                            displayPayroll3 = false;
                            System.debug('kesini');
                            trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                              FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSubType AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate
                                              order by Employee_No__c];
                        }
                    }
                }else{  //selectedFilter = NIP
                    /*
                    if(selectedSubType == 'Mutasi Tanpa Perubahan Salary'){
                        selectedSub = 'Mutation';
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                          FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSub AND Employee_No__c = :selectedNIK.LookupSelf__c
                                          order by Employee_No__c];
                    }
                    */
                    if(selectedSubType == 'Promosi Grade') {
                        System.debug('kesini');
                        selectedSub = 'Adjust Employee Grade';
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                          FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSub AND Employee_No__c = :selectedNIK.LookupSelf__c
                                          order by Employee_No__c];
                    }else{
                        displayPayroll = false;
						displayPayroll2 = false;
                        displayPayroll3 = false;
                        System.debug('kesini');
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                          FROM TMTRANREQUEST__c WHERE Transaction_Type__c = :selectedSubType AND Employee_No__c = :selectedNIK.LookupSelf__c
                                          order by Employee_No__c];
                    }
                }
                
                //Transaction Request object
                if(trxRequestList.size()>0){
                    displayTransaction = true;
                    displayOtherInfo = true;
                    displayCompReg = false;
                    displayDiscipline = false;
                    displayAssignment = false;
                    displayAssignment2 = false;
                    
                    /*
                    if(selectedSubType == 'Reference Letter'){
                        displayPIC = false;
                    }else{
                        displayPIC = true;
                    }
                    */
                    
                    for(TMTRANREQUEST__c trx : trxRequestList){
                        empNameIdSet.add(trx.Employee_No__r.Full_Name__c);
                    }
                    
                    personalObjList = [SELECT Id, Name, Profile_Picture__c, Birthplace__c, Date_of_Birth__c, Marital_Status__c, Religion__c, Gender__c, Nationality__c, 
                                        Home_Phone__c, Office_Email__c, NRIC_No__c, Family_Card_No__c, NRIC_Date__c, NRIC_Expiration_Date__c
                                        FROM HRPERINFO__c WHERE Id IN :empNameIdSet];
                                        
                    for(HRPERINFO__c personal : personalObjList){
                        personalNameMap.put(personal.Id, personal.Name);
                    }
                }else{
                    displayTransaction = true;
                    displayOtherInfo = false;
                    displayCompReg = false;
                    displayDiscipline = false;
                    displayAssignment = false;
                    displayAssignment2 = false;
                    /*
                    if(selectedSubType == 'Reference Letter'){
                        displayPIC = false;
                    }else{
                        displayPIC = true;
                    }
                    */
                }
            }
        }else if(selectedType == 'Surat Perjanjian Kerja'){
            displayComp = true;
            if(selectedFilter=='Date'){
                if(endDate != null){
                    if(selectedSubType == 'PKWT Kantor Pusat' || selectedSubType == 'PKWT Kantor Cabang'){
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Contract 1' AND Action_Type__c = '-' AND End_Of_Period__c != null AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate order by Employee_No__c]; 
                    }
                    /*
                    else if(selectedSubType == 'Addendum PKWT Dengan Perubahan Salary' || selectedSubType == 'Addendum PKWT Tanpa Perubahan Salary'){
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Contract 2' AND Action_Type__c = 'Extend Contract Employee' AND End_Of_Period__c != null AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate order by Employee_No__c];  
                    }
                    */
                    else if(selectedSubType == 'PKWTT Kantor Pusat') {
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Probation' AND Action_Type__c = '-' AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate order by Employee_No__c];  
                    }
                    else if(selectedSubType == 'PKWTT untuk MT'){
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Permanent' AND Action_Type__c = 'Permanent Employee' AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate order by Employee_No__c];  
                    }else if(selectedSubType == 'Perjanjian Program Pendidikan'){
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Trainee' AND Action_Type__c = '-' AND End_Of_Period__c != null AND Start_Date__c >= :startDate AND Start_Date__c <= :endDate order by Employee_No__c];    
                    }
                }else{
                    if(selectedSubType == 'PKWT Kantor Pusat' || selectedSubType == 'PKWT Kantor Cabang'){
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Contract 1' AND Action_Type__c = '-' AND End_Of_Period__c != null AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate order by Employee_No__c];  
                    }
                    /*
                    else if(selectedSubType == 'Addendum PKWT Dengan Perubahan Salary' || selectedSubType == 'Addendum PKWT Tanpa Perubahan Salary'){
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Contract 2' AND Action_Type__c = 'Extend Contract Employee' AND End_Of_Period__c != null AND Start_Date__c >= :startDate AND Start_Date__c <= :defaultDate order by Employee_No__c];   
                    }
                    */
                    else if(selectedSubType == 'PKWTT Kantor Pusat') {
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Probation' AND Action_Type__c = '-' AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate order by Employee_No__c];   
                    }
                    else if(selectedSubType == 'PKWTT untuk MT'){
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Permanent' AND Action_Type__c = 'Permanent Employee' AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate order by Employee_No__c];   
                    }else if(selectedSubType == 'Perjanjian Program Pendidikan'){
                        assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                          FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Trainee' AND Action_Type__c = '-' AND End_Of_Period__c != null AND Start_Date__c >= :startDate AND /* Start_Date__c <= :system.today() */ Start_Date__c <= :defaultDate order by Employee_No__c]; 
                    }
                }
            }else{
                if(selectedSubType == 'PKWT Kantor Pusat' || selectedSubType == 'PKWT Kantor Cabang'){
                    assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                      FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Contract 1' AND Action_Type__c = '-' AND End_Of_Period__c != null AND Employee_No__c = :selectedNIK.LookupSelf__c order by Employee_No__c];  
                }
                /*
                else if(selectedSubType == 'Addendum PKWT Dengan Perubahan Salary' || selectedSubType == 'Addendum PKWT Tanpa Perubahan Salary'){
                    assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                      FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Contract 2' AND Action_Type__c = 'Extend Contract Employee' AND End_Of_Period__c != null AND Employee_No__c = :selectedNIK.LookupSelf__c order by Employee_No__c];   
                }
                */
                else if(selectedSubType == 'PKWTT Kantor Pusat') {
                    assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                      FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Probation' AND Action_Type__c = '-' AND Employee_No__c = :selectedNIK.LookupSelf__c order by Employee_No__c];   
                }
                else if(selectedSubType == 'PKWTT untuk MT'){
                    assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                      FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Permanent' AND Action_Type__c = 'Permanent Employee' AND Employee_No__c = :selectedNIK.LookupSelf__c order by Employee_No__c];   
                }else if(selectedSubType == 'Perjanjian Program Pendidikan'){
                    assignmentList = [SELECT Id, Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, Employee_Name_Formula__c, Position_Name__r.Name, Grade_Name__r.Name, Work_Location_Name__r.Name, Employee_Status__c, Start_Date__c 
                                      FROM HREMPASSIGNMENT__c WHERE Employee_Status__c = 'Trainee' AND Action_Type__c = '-' AND End_Of_Period__c != null AND Employee_No__c = :selectedNIK.LookupSelf__c order by Employee_No__c]; 
                }
            }

            //Assignment object
            if(assignmentList.size()>0){
                displayAssignment = true;
                displayOtherInfo = true;
                displayCompReg = false;
                displayDiscipline = false;
                displayTransaction = false;
                displayAssignment2 = false;
                displayPIC = false;
            }else{
                displayAssignment = true;
                displayOtherInfo = false;
                displayCompReg = false;
                displayDiscipline = false;
                displayTransaction = false;
                displayAssignment2 = false;
                displayPIC = false;
            }
        }else if(selectedType == 'Surat Addendum'){
            displayComp = true;
            if(selectedSubType == 'Rotasi Dengan Perubahan Salary' || selectedSubType == 'Rotasi Tanpa Perubahan Salary'){
                if(selectedFilter=='Date'){
                    if(endDate != null){
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                         FROM TMTRANREQUEST__c WHERE Transaction_Type__c IN ('Demotion', 'Promotion', 'Mutation') AND New_Status_Kepegawaian__c IN ('Contract 1', 'Contract 2', 'Contract 3', 'Contract 4', 'Contract 5', 'Contract 6', 'Contract 7', 'Contract 8', 'Contract 9', 'Contract 10') AND Start_Date__c >= :startDate 
                                         AND Start_Date__c <= :endDate order by Employee_No__c];  
                    }else{
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                          FROM TMTRANREQUEST__c WHERE Transaction_Type__c IN ('Demotion', 'Promotion', 'Mutation') AND New_Status_Kepegawaian__c IN ('Contract 1', 'Contract 2', 'Contract 3', 'Contract 4', 'Contract 5', 'Contract 6', 'Contract 7', 'Contract 8', 'Contract 9', 'Contract 10')
                                          AND Start_Date__c >= :startDate AND Start_Date__c <= :defaultDate order by Employee_No__c];
                    }
                }else{
                    trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                      FROM TMTRANREQUEST__c WHERE Transaction_Type__c IN ('Demotion', 'Promotion', 'Mutation') AND New_Status_Kepegawaian__c IN ('Contract 1', 'Contract 2', 'Contract 3', 'Contract 4', 'Contract 5', 'Contract 6', 'Contract 7', 'Contract 8', 'Contract 9', 'Contract 10')
                                      AND Employee_No__c = :selectedNIK.LookupSelf__c order by Employee_No__c];
                }
            }else if(selectedSubType == 'Addendum PKWT Dengan Perubahan Salary' || selectedSubType == 'Addendum PKWT Tanpa Perubahan Salary'){
                if(selectedFilter=='Date'){
                    if(endDate != null){
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                         FROM TMTRANREQUEST__c WHERE Transaction_Type__c = 'Extend Contract' AND New_Status_Kepegawaian__c  IN ('Contract 1', 'Contract 2', 'Contract 3', 'Contract 4', 'Contract 5', 'Contract 6', 'Contract 7', 'Contract 8', 'Contract 9', 'Contract 10') AND Start_Date__c >= :startDate 
                                         AND Start_Date__c <= :endDate order by Employee_No__c];  
                    }else{
                        trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                          FROM TMTRANREQUEST__c WHERE Transaction_Type__c = 'Extend Contract' AND New_Status_Kepegawaian__c IN ('Contract 1', 'Contract 2', 'Contract 3', 'Contract 4', 'Contract 5', 'Contract 6', 'Contract 7', 'Contract 8', 'Contract 9', 'Contract 10')
                                          AND Start_Date__c >= :startDate AND Start_Date__c <= :defaultDate order by Employee_No__c];
                    }
                }else{
                    trxRequestList = [SELECT Employee_No__c, Employee_No__r.Name, Employee_No__r.Full_Name__c, New_Position__c, New_Job_Grade__c, New_Division_Region__c, New_Status_Kepegawaian__c, Start_Date__c 
                                      FROM TMTRANREQUEST__c WHERE Transaction_Type__c = 'Extend Contract' AND New_Status_Kepegawaian__c IN ('Contract 1', 'Contract 2', 'Contract 3', 'Contract 4', 'Contract 5', 'Contract 6', 'Contract 7', 'Contract 8', 'Contract 9', 'Contract 10')
                                      AND Employee_No__c = :selectedNIK.LookupSelf__c order by Employee_No__c];
                }
            }
            
            if(trxRequestList.size()>0){
                displayTransaction = true;
                displayOtherInfo = true;
                displayCompReg = false;
                displayDiscipline = false;
                displayAssignment = false;
                displayAssignment2 = false;
                
                for(TMTRANREQUEST__c trx : trxRequestList){
                    empNameIdSet.add(trx.Employee_No__r.Full_Name__c);
                }
                
                personalObjList = [SELECT Id, Name, Profile_Picture__c, Birthplace__c, Date_of_Birth__c, Marital_Status__c, Religion__c, Gender__c, Nationality__c, 
                                    Home_Phone__c, Office_Email__c, NRIC_No__c, Family_Card_No__c, NRIC_Date__c, NRIC_Expiration_Date__c
                                    FROM HRPERINFO__c WHERE Id IN :empNameIdSet];
                                    
                for(HRPERINFO__c personal : personalObjList){
                    personalNameMap.put(personal.Id, personal.Name);
                }
            }else{
                displayTransaction = true;
                displayOtherInfo = false;
                displayCompReg = false;
                displayDiscipline = false;
                displayAssignment = false;
                displayAssignment2 = false;
            }
        }
        return null;
    }
    
     public PageReference getSelected(){
        system.debug('Radio button selected');
        recId = ApexPages.currentPage().getParameters().get('discId');
        system.debug('recId in getSelected(): '+recId);
        list<TMTRANREQUEST__c> trxRequest_List = [SELECT Id, Employee_No__c, New_Status_Kepegawaian__c, Start_Date__c FROM TMTRANREQUEST__c WHERE Id = :recId];
        if(trxRequest_List.size()>0){
            for(TMTRANREQUEST__c trx : trxRequest_List){
                trxEmpNo = trx.Employee_No__c;
                trxEmpStatus = trx.New_Status_Kepegawaian__c;
                trxStartDate = string.valueOf(trx.Start_Date__c);
            }
        }
        return null;
    }
    
    
    public PageReference preview(){
        string page = '';
        string month = '';
        string srtbln = '';
        PageReference pageRef;
        
        if(letterDate != null){
            month = monthMap.get(letterDate.month());
            letterDateStr = letterDate.day()+' '+month+' '+letterDate.year();   
        }
        
        if(selectedSubType == 'Demotion'){
            page = 'DemosiPerubahanSalary';
        }else if(selectedSubType == 'Promotion'){
            page = 'PromosidenganPerubahanSalary';
        }else if(selectedSubType == 'Mutation'){
            page = 'MutasiPerubahanSalary';
        }else if(selectedSubType == 'Mutasi Tanpa Perubahan Salary'){
            page = 'MutasiTanpaPerubahanSalary';
        }else if(selectedSubType == 'Rangkap Pegawai'){
            page = 'RangkapPegawai';
        }else if(selectedSubType == 'Pengangkatan Karyawan'){
            page = 'SuratPengangkatanKaryawan';
        }else if(selectedSubType == 'Promosi Grade'){
            page = 'Surat_Promosi_Grade';
        }else if(selectedSubType == 'STT'){
            page = 'STT';
        }else if(selectedSubType == 'SP I'){
            page = 'SP1';
        }else if(selectedSubType == 'SP II'){
            page = 'SPII';
        }else if(selectedSubType == 'SP III'){
            page = 'SPIII';
        }else if(selectedSubType == 'Addendum PKWT Tanpa Perubahan Salary'){
            page = 'AddendumPKWTWithoutSalary';
        }else if(selectedSubType == 'PKWT Kantor Pusat'){
            page = 'PKWT';
        }else if(selectedSubType == 'PKWT Kantor Cabang'){
            page = 'PKWT_Cabang';
        }else if(selectedSubType == 'PKWTT Kantor Pusat'){
            page = 'PKWTT';
        }else if(selectedSubType == 'PKWTT untuk MT'){
            page = 'PKWTT_MKT';
        }else if(selectedSubType == 'Perjanjian Program Pendidikan'){
            page = 'ProgramPendidikan';
        }else if(selectedSubType == 'Reference Letter'){
            page = 'SK_Kerja_Kepentingan';
        }else if(selectedSubType == 'Surat Resign PHK'){
            page = 'SK_Resign_PHK';
        }else if(selectedSubType == 'Surat Resign Normal'){
            page = 'SK_Resign_Normal';
        }else if(selectedSubType == 'Rotasi Tanpa Perubahan Salary'){
            page = 'AddendumPKWTWithoutSalary';
        }
        
        if(lettertgl != null){
            srtbln = monthMap.get(integer.valueOf(lettertgl.month()));
        }
        system.debug('recId in preview(): '+recId);
        string letnum;
        string letnumAsgn;
        date tglNow = System.today();
        integer bulanNow = tglNow.month();
        System.debug('bulanNow '+bulanNow);
        PYSETTING__c sett = [SELECT Month_Letter_No__c FROM PYSETTING__c WHERE Name = 'Setting Personal'];
        integer currBln = integer.valueOf(sett.Month_Letter_No__c);
        System.debug('currBln '+currBln);
        list<Letter_Number_Sequence__c> letterNumSeq = [SELECT Name FROM Letter_Number_Sequence__c WHERE Letter_Type__c IN ('Pengangkatan Karyawan', 'Rangkap Pegawai', 'Demotion', 'Promosi Grade', 'Promotion', 'Mutation', 'Mutasi Tanpa Perubahan Salary',
                                                                                                                           'SP I', 'SP II', 'SP III', 'PKWT Kantor Pusat', 'PKWT Kantor Cabang', 'PKWTT untuk MT', 'PKWTT Kantor Pusat', 'Reference Letter', 'Surat Resign PHK', 'Surat Resign Normal',
                                                                                                                           'Addendum PKWT Dengan Perubahan Salary', 'Addendum PKWT Tanpa Perubahan Salary', 'Rotasi Dengan Perubahan Salary', 'Rotasi Tanpa Perubahan Salary')];
        
        if(bulanNow != currBln) {
            delete letterNumSeq;
            currBln++;
            sett.Month_Letter_No__c = currBln;
            update sett;
            System.debug('currBln '+currBln);
            if(currBln == 13) {
                currBln = 1;
                sett.Month_Letter_No__c = currBln;
                update sett;
            }
        }
        /* creating letter auto number */
        System.debug('selectedSubType '+selectedSubType);
        list<Letter_Number_Sequence__c> lnsList = [SELECT ID, Letter_Type__c FROM Letter_Number_Sequence__c WHERE Letter_Type__c = :selectedSubType];
        
        /*Validate Letter Number IN SURAT PERJANJIAN KERJA*/
        list<HREMPASSIGNMENT__c> asgnList = [SELECT Id, Start_Date__c, Letter_No__c,Employee_No__r.Name FROM HREMPASSIGNMENT__c WHERE Id = :recId];
        for(HREMPASSIGNMENT__c asgl : asgnList) {
            letnumAsgn = asgl.Letter_No__c;
        }
        if(letnumAsgn == '') {
            letnumAsgn = null;
        }
        list<TMTRANREQUEST__c> trxList = [SELECT Id, Start_Date__c, Letter_No__c FROM TMTRANREQUEST__c WHERE Id = :recId];
        for(TMTRANREQUEST__c trxListing : trxList) {
            letnum = trxListing.Letter_No__c;
        }
        if(letnum == '') {
            letnum = null;
        }
        System.debug('letnum '+letnum+' letnumAsgn '+letnumAsgn);
        if(letnum == null && letnumAsgn == null) {
            if(lnsList.size()==0 || lnsList.size()>0){
                Letter_Number_Sequence__c lns = new Letter_Number_Sequence__c();
                lns.Letter_Type__c = selectedSubType;
                insert lns;
            }
        }
        
        if(person.LookupSelf__c!=null){
            person = [SELECT Id, Name, LookupSelf__c FROM HREMPINFO__C WHERE Id = :person.LookupSelf__c];
            letterPIC = person.Id;
        }
        if(person2.LookupSelf__c!=null){
            person2 = [SELECT Id, Name, LookupSelf__c FROM HREMPINFO__C WHERE Id = :person2.LookupSelf__c];
            letterPIC2 = person2.Id;
        }
        /*
        if(selectedNIK.LookupSelf__c!=null){
           selectedNIK = [SELECT Id, Name, LookupSelf__c FROM HREMPINFO__C WHERE Id = :selectedNIK.LookupSelf__c];
            nik = selectedNIK.Id;
        }
        */
         
        if(recId == null || recId == ''){
            displayLowerMessage = true;
            displayUpperMessage = false;
            ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,'Tidak ada data yang dipilih. Silahkan pilih satu data di dalam tabel'));   
            return null; 
        }
        
        /*creating insert gapok dkk*/
        if(selectedSubType == 'Demotion' || selectedSubType == 'Promotion' || selectedSubType == 'Mutation' || selectedSubType == 'Rangkap Pegawai') {
            updateTransaction();
            updateOldElement();
        }
        
        
        if(letterCity == null || letterCity == ''){
            displayLowerMessage = true;
            displayUpperMessage = false;
            ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,'Letter City wajib diisi!'));   
            return null; 
        }
        if(letterDate == null){
            displayLowerMessage = true;
            displayUpperMessage = false;
            ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,'Letter Date wajib diisi!'));   
            return null; 
        }
        if(selectedType == 'Surat Addendum' || selectedType == 'Surat Perjanjian Kerja'){
            if(lettersurat == null || lettersurat == ''){
                displayLowerMessage = true;
                displayUpperMessage = false;
                ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,'Surat Kuasa Name wajib diisi!'));   
                return null; 
            }
            if(letternofs == null || letternofs == ''){
                displayLowerMessage = true;
                displayUpperMessage = false;
                ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,'Surat Kuasa No wajib diisi!'));   
                return null; 
            }
            if(lettertgl == null){
                displayLowerMessage = true;
                displayUpperMessage = false;
                ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,'Surat Kuasa Date wajib diisi!'));   
                return null; 
            }
        }
        /*Tambahan Input utk surat perjanjian kerja*/
        /*
        if(letterPIC == null || letterPIC == ''){
            displayLowerMessage = true;
            displayUpperMessage = false;
            ApexPages.addMessage(new ApexPages.message(ApexPages.severity.ERROR,'Letter PIC wajib diisi!'));   
            return null; 
        }
        */
        pageRef = new PageReference('/apex/'+page+'?');
        
        if(selectedType == 'Surat Peringatan'){
            pageRef.getParameters().put('Atc', article);
            pageRef.getParameters().put('Sect', section);
            pageRef.getParameters().put('Part', part);
            pageRef.getParameters().put('Content', content);
        }
        //sebelumnya ada validasi ini -> selectedType == 'Surat Keterangan' ||
        if(selectedType == 'Surat Perjanjian Kerja') {
            pageRef.getParameters().put('PIC2', letterPIC2);
            pageRef.getParameters().put('lettersurat', lettersurat);
            pageRef.getParameters().put('letterno', letterno);
            pageRef.getParameters().put('lettertgl', lettertgl.day()+' '+srtbln+' '+lettertgl.year());
        }
        pageRef.getParameters().put('Id', recId);
        pageRef.getParameters().put('Cty', letterCity);
        pageRef.getParameters().put('Dt', letterDateStr);
        pageRef.getParameters().put('PIC', letterPIC);
        pageRef.getParameters().put('date', string.valueOf(letterDate));
        pageRef.getParameters().put('thnrangkap', string.valueOf(letterDate.year()));
        if((selectedSubType == 'Reference Letter')) {
            pageRef.getParameters().put('ceklis', string.valueOf(isChecked));
        }
        if(selectedSubType == 'Addendum PKWT Dengan Perubahan Salary' || selectedSubType == 'Addendum PKWT Tanpa Perubahan Salary'){
            pageRef.getParameters().put('empNo', trxEmpNo);
            pageRef.getParameters().put('empStat', trxEmpStatus);
            pageRef.getParameters().put('sDate', string.valueOf(trxStartDate));
            pageRef.getParameters().put('flag', 'addendum');
            pageRef.getParameters().put('lettersurat', lettersurat);
            pageRef.getParameters().put('letternofs', letternofs);
            pageRef.getParameters().put('lettertgl', lettertgl.day()+' '+srtbln+' '+lettertgl.year());
			pageRef.getParameters().put('letterno', letterno != null ? letterno : '');
        }
        if(selectedSubType == 'Rotasi Dengan Perubahan Salary' || selectedSubType == 'Rotasi Tanpa Perubahan Salary'){
            pageRef.getParameters().put('empNo', trxEmpNo);
            pageRef.getParameters().put('empStat', trxEmpStatus);
            pageRef.getParameters().put('sDate', string.valueOf(trxStartDate));
            pageRef.getParameters().put('flag', 'rotation');
            pageRef.getParameters().put('lettersurat', lettersurat);
			pageRef.getParameters().put('letternofs', letternofs);
            pageRef.getParameters().put('letterno', letterno);
            pageRef.getParameters().put('lettertgl', lettertgl.day()+' '+srtbln+' '+lettertgl.year());
        }
        pageRef.setRedirect(true);
        return pageRef; 
    }
    
    public void updateOldElement() {
        map<string, string> EMPMAP = new map<string, string>();
        map<string, string> setEMPMAP = new map<string, string>();
        string pay = '';
        integer gapok = 0;
        integer Tspesial = 0;
        integer Tkhusus = 0;
        integer Tservis = 0;
        integer Tjabatan = 0;
        integer Ttransport = 0;
        integer Tkehadiran = 0;
        integer Tkemahalan = 0;
        integer Tbantuan = 0;
        integer Trumah = 0;
        //PYSETELEMENT
        string v1 = '';
        string v2 = '';
        string v3 = '';
        string v4 = '';
        string v5 = '';
        string v6 = '';
        string v7 = '';
        string v8 = '';
        string v9 = '';
        string v10 = '';
        list<PYSETELEMENT__c> setEMP = new list<PYSETELEMENT__c>();
        setEMP = [SELECT Name,Payroll_Information__c,Element_Code__c FROM PYSETELEMENT__c WHERE Payroll_Information__c != null];
        for(PYSETELEMENT__c loopEMP : setEMP) {
            setEMPMAP.put(loopEMP.Payroll_Information__c, loopEMP.Payroll_Information__c);
            if(setEMPMAP.containsKey(loopEMP.Payroll_Information__c)) {                
                if(loopEMP.Payroll_Information__c == 'Value 1') {
                    v1 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 2') {
                    v2 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 3') {
                    v3 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 4') {
                    v4 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 5') {
                    v5 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 6') {
                    v6 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 7') {
                    v7 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 8') {
                    v8 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 9') {
                    v9 = loopEMP.Name;
                }
                if(loopEMP.Payroll_Information__c == 'Value 10') {
                    v10 = loopEMP.Name;
                }
            }
        }
        
        //
        list<TMTRANREQUEST__c> trxRequestObjUp = new list<TMTRANREQUEST__c>();
        trxRequestObjUp = [SELECT Employee_No__c,Previous_Element_Value_1__c,Previous_Element_Value_2__c,Previous_Element_Value_3__c FROM TMTRANREQUEST__c where Id = :recId];
        System.debug('trxRequestObjUp '+trxRequestObjUp);
        
        list<PYEMPELEMENT__c> payEmp = new list<PYEMPELEMENT__c>();
        payEmp = [SELECT Value_Result__c,Element_Name__r.Name,Employee_No__c FROM PYEMPELEMENT__c where Employee_No__c = :trxEmpNo /*AND Element_Name__r.Name in ('Gaji Pokok','Tunjangan Specialist','Tunjangan Khusus')*/];
        for(PYEMPELEMENT__c empList : payEmp) {
            EMPMAP.put(empList.Element_Name__r.Name, empList.Element_Name__r.Name);
            if(EMPMAP.containsKey(empList.Element_Name__r.Name)) {
                pay = EMPMAP.get(empList.Element_Name__r.Name);
                if(empList.Element_Name__r.Name == v1) {
                    gapok = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v2) {
                    Tspesial = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v3) {
                    Tkhusus = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v4) {
                    Tservis = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v5) {
                    Tjabatan = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v6) {
                    Ttransport = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v7) {
                    Tkehadiran = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v8) {
                    Tkemahalan = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v9) {
                    Tbantuan = integer.valueOf(empList.Value_Result__c);
                }
                if(empList.Element_Name__r.Name == v10) {
                    Trumah = integer.valueOf(empList.Value_Result__c);
                }
            }
        }
        System.debug('gapok '+gapok);
        System.debug('payEmp '+payEmp);
        System.debug('EMPMAP '+EMPMAP);
        System.debug('pay '+pay);
        
        if(payEmp.size()>0) {
            for(TMTRANREQUEST__c trxUp : trxRequestObjUp) {
                trxUp.Previous_Element_Value_1__c = gapok;
                trxUp.Previous_Element_Value_2__c = Tspesial;
                trxUp.Previous_Element_Value_3__c = Tkhusus;
                trxUp.Previous_Element_Value_4__c = Tservis;
                trxUp.Previous_Element_Value_5__c = Tjabatan;
                trxUp.Previous_Element_Value_6__c = Ttransport;
                trxUp.Previous_Element_Value_7__c = Tkehadiran;
                trxUp.Previous_Element_Value_8__c = Tkemahalan;
                trxUp.Previous_Element_Value_9__c = Tbantuan;
                trxUp.Previous_Element_Value_10__c = Trumah;
            }
			update trxRequestObjUp;
		}
    }
    public void updateTransaction(){
        if(selectedSubType == 'Demotion' || selectedSubType == 'Promotion' || selectedSubType == 'Mutation' || selectedSubType == 'Rangkap Pegawai') {
            inputData = [SELECT id,New_Element_Value_1__c,New_Element_Value_2__c,New_Element_Value_3__c,New_Element_Value_9__c,New_Element_Value_10__c,Employee_no__c,Start_date__c FROM TMTRANREQUEST__c where Id = :recId];
            PYPACKAGEHEADER__c packageHeader = [select id,Payment_Start_Date__c from PYPACKAGEHEADER__c where name='Payroll G' limit 1];
            Date paymentStartDate = packageHeader.Payment_Start_Date__c;
            HREMPASSIGNMENT__c assignment = new HREMPASSIGNMENT__c();
            List<HREMPASSIGNMENT__c> assignments = [select id,Company_Office2__r.Group_Location__r.Group_Level__c,Home_Base__r.Group_Location__r.Group_Level__c,
                                Company_Office2__r.Group_Location__r.name,Home_Base__r.Group_Location__r.Name,
                                Company_Office2__r.Group_Location__r.Group_Location_Parent__r.name,
                                Home_Base__r.Group_Location__r.Group_Location_Parent__r.Name,
                                Employee_No__r.Full_Name__r.Pension_Date__c,
                                Job_Title_Name2__c,Company_Office2__r.Name,Position_Level__c,
                                Work_Location_Name__r.Branch_Class2__c,
                                Assignment_Type__c,Organization_Name2__c,Work_Location_Name__r.name,
                                Employee_Status__c,Position_Name__r.Name,Grade_Name__r.Name,Employee_No__r.Full_Name__r.Religion__c,
                                Employee_No__r.Full_Name__r.Marital_Status__c,Employee_No__r.Effective_Date__c,
        						Employee_No__r.Full_Name__r.Hire_Date__c
                         		from HREMPASSIGNMENT__c where Employee_no__c =:inputData.Employee_no__c and Start_Date__c=:inputData.Start_date__c limit 1];
            if(assignments.size()>0){
                assignment = assignments[0];
            }
            Map<String,List<PYSETELECODEVALUE__c>> mapElementValueCode = new Map<String,List<PYSETELECODEVALUE__c>>();
            System.debug('inputData '+inputData);
            System.debug('gapok '+gapok);
            if(gapok != null || string.valueOf(gapok) != '') {
                inputData.New_Element_Value_1__c = gapok;
            }
            if(Tspesial != null || string.valueOf(Tspesial) != '') {
                inputData.New_Element_Value_2__c = Tspesial;
            }
            if(Tkhusus != null || string.valueOf(Tkhusus) != '') {
                inputData.New_Element_Value_3__c = Tkhusus;
            }
            if(bantuanpenugasan != null || string.valueOf(bantuanpenugasan) != '') {
                inputData.New_Element_Value_9__c = bantuanpenugasan;
            }
            if(bantuantempat != null || string.valueOf(bantuantempat) != '') {
                inputData.New_Element_Value_10__c = bantuantempat;
            }
            if(assignments.size()>0){
                for(PYSETELECODEVALUE__c eleCode:[select id,Component_Value__c,Element_Name__r.Name,
                                                Element_Name__r.Payroll_Information__c,Job_Title_Name__r.Name,Company_Office__r.Name,Position_Level__c,Branch_Class__r.Name,
                                                Assignment_Type__c,Organization_Name__r.Name,Work_Location_Name__r.Name,
                                                Home_Base_Name__r.Name,Employee_Status__c,Position_Name__r.Name,Grade__r.Name,
                                                Religion__c,Marital_Status__c,Length_of_Service__c,
                                                Length_of_Service_Group__c,Exclude_Employee_Status__c,Element_Name__r.Element_Code__c
                                              from PYSETELECODEVALUE__c where recordtype.name='Benefit']){
                    List<PYSETELECODEVALUE__c> eleCodes = new List<PYSETELECODEVALUE__c>();
                    if(mapElementValueCode.get(eleCode.Element_Name__r.Element_Code__c) != null){
                        eleCodes = mapElementValueCode.get(eleCode.Element_Name__r.Element_Code__c);
                    }
                    eleCodes.add(eleCode);
                    mapElementValueCode.put(eleCode.Element_Name__r.Element_Code__c,eleCodes);
                }	
                for(String elementCode:mapElementValueCode.keySet()){
                    List<PYSETELECODEVALUE__c> listValue = mapElementValueCode.get(elementCode);
                    inputData = fillFieldElementName(inputData,listValue);
                    System.debug(listValue);
                    if(listValue.size()>0){
                        for(PYSETELECODEVALUE__c eleVal:listValue){
                            if(eleVal.Component_Value__c<=0){
                                continue;
                            }
                            Boolean isEleValueValid = true;
                            if(elementCode.equalsIgnoreCase('B_Penugasan')){
                                if(assignment.Company_Office2__r.Group_Location__r.Group_Level__c == assignment.Home_Base__r.Group_Location__r.Group_Level__c){
                                    if(assignment.Company_Office2__r.Group_Location__r.name == assignment.Home_Base__r.Group_Location__r.Name){
                                        isEleValueValid=false;
                                    }
                                }else{
                                    if(assignment.Company_Office2__r.Group_Location__r.Group_Level__c =='1'){
                                        if(assignment.Company_Office2__r.Group_Location__r.Group_Location_Parent__r.name == assignment.Home_Base__r.Group_Location__r.Name){
                                            isEleValueValid=false;	   
                                        }
                                    }else{
                                        if(assignment.Company_Office2__r.Group_Location__r.name == assignment.Home_Base__r.Group_Location__r.Group_Location_Parent__r.Name){
                                            isEleValueValid=false;
                                        }
                                    }
                                }
                            }
                            
                            if(isEleValueValid){
                                Boolean checkJobTitle = (eleVal.Job_Title_Name__r.Name!=null)?true:false;
                                Boolean checkCompanyOffice = (eleVal.Company_Office__r.Name!=null)?true:false;
                                Boolean checkPositionLevel = (eleval.Position_Level__c!=null)?true:false;
                                Boolean checkBranchClass = (eleval.Branch_Class__r.Name!=null)?true:false;
                                Boolean checkAssignmentType = (eleval.Assignment_Type__c!=null)?true:false;
                                Boolean checkOrganizationName = (eleval.Organization_Name__r.Name!=null)?true:false;
                                Boolean checkWorkLocationName = (eleval.Work_Location_Name__r.Name!=null)?true:false;
                                Boolean checkHomeBaseName = (eleval.Home_Base_Name__r.Name!=null)?true:false;
                                Boolean checkEmployeeStatus = (eleval.Employee_Status__c!=null)?true:false;
                                Boolean checkPositionName = (eleval.Position_Name__r.Name!=null)?true:false;
                                Boolean checkGrade = (eleval.Grade__r.Name!=null)?true:false;
                                Boolean checkReligion = (eleval.Religion__c!=null)?true:false;
                                Boolean checkMaritalStatus = (eleval.Marital_Status__c!=null)?true:false;
                                Boolean checkLOS = (eleval.Length_of_Service__c!=null)?true:false;
                                Boolean checkLOSGroup = (eleval.Length_of_Service_Group__c!=null)?true:false;
                                Boolean checkExcludeEmployeeStatus = (eleval.Exclude_Employee_Status__c!=null)?true:false;
                                
                                Boolean isGetResult=true;
                                if(checkJobTitle&&isGetResult){
                                    isGetResult = (eleVal.Job_Title_Name__r.Name==assignment.Job_Title_Name2__c)?true:false;
                                }
                                if(checkCompanyOffice&&isGetResult){
                                    isGetResult = (eleVal.Company_Office__r.Name==assignment.Company_Office2__r.Name)?true:false;
                                }
                                if(checkPositionLevel&&isGetResult){
                                    isGetResult = (eleVal.Position_Level__c==assignment.Position_Level__c)?true:false;
                                }
                                if(checkBranchClass&&isGetResult){
                                    isGetResult = (eleval.Branch_Class__r.Name==assignment.Work_Location_Name__r.Branch_Class2__c)?true:false;
                                }
                                if(checkAssignmentType&&isGetResult){
                                    isGetResult = (eleVal.Assignment_Type__c == assignment.Assignment_Type__c)?true:false;
                                }
                                if(checkOrganizationName&&isGetResult){
                                    isGetResult = (eleVal.Organization_Name__r.Name == assignment.Organization_Name2__c)?true:false;
                                }
                                if(checkWorkLocationName&&isGetResult){
                                    isGetResult = (eleVal.Work_Location_Name__r.Name == assignment.Work_Location_Name__r.name)?true:false;
                                }
                                if(checkHomeBaseName&&isGetResult){
                                    isGetResult = (eleVal.Home_Base_Name__r.Name == assignment.Home_Base__r.Group_Location__r.Name)?true:false;
                                }
                                if(checkEmployeeStatus&&isGetResult){
                                    isGetResult = (eleVal.Employee_Status__c == assignment.Employee_Status__c)?true:false;
                                }
                                if(checkPositionName&&isGetResult){
                                    isGetResult = (eleVal.Position_Name__r.Name == assignment.Position_Name__r.Name)?true:false;
                                }
                                if(checkGrade&&isGetResult){
                                    isGetResult = (eleVal.Grade__r.Name == assignment.Grade_Name__r.Name)?true:false;
                                }
                                if(checkReligion&&isGetResult){
                                    isGetResult = (eleVal.Religion__c == assignment.Employee_No__r.Full_Name__r.Religion__c)?true:false;
                                }
                                if(checkMaritalStatus&&isGetResult){
                                    isGetResult = (eleVal.Marital_Status__c == assignment.Employee_No__r.Full_Name__r.Marital_Status__c)?true:false;
                                }
                                if(checkLOS&&isGetResult){
                                    Integer assignmentService = assignment.Employee_No__r.Effective_Date__c.daysBetween(paymentStartDate);
                                    isGetResult = (eleVal.Length_of_Service__c<=assignmentService)?true:false;
                                }
                                if(checkLOSGroup&&isGetResult){
                                    Integer assignmentService = assignment.Employee_No__r.Full_Name__r.Hire_Date__c.daysBetween(paymentStartDate);
                                    isGetResult = (eleVal.Length_of_Service_Group__c<=assignmentService)?true:false;
                                }
                                if(checkExcludeEmployeeStatus&&isGetResult){
                                    isGetResult = (eleVal.Exclude_Employee_Status__c != assignment.Employee_Status__c)?true:false;
                                }
                                
                                
                                if(isGetResult){
                                    System.debug('Get '+eleVal.Element_Name__r.Name+' Rp.'+eleVal.Component_Value__c);
                                    inputData = fillFieldValue(inputData,eleVal.Component_Value__c,eleVal.Element_Name__r.Payroll_Information__c);
                                }   
                            }
                            
                        }
                    }
                }
            }
            
            
            update inputData;
            
        }
    }
	public TMTRANREQUEST__c fillFieldValue(TMTRANREQUEST__c request,Decimal result,String fieldInfo){
        if(fieldInfo.equalsIgnoreCase('Value 1')){
            request.New_Element_Value_1__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 2')){
            request.New_Element_Value_2__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 3')){
            request.New_Element_Value_3__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 4')){
            request.New_Element_Value_4__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 5')){
            request.New_Element_Value_5__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 6')){
            request.New_Element_Value_6__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 7')){
            request.New_Element_Value_7__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 8')){
            request.New_Element_Value_8__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 9')){
            request.New_Element_Value_9__c = result;
        }else if(fieldInfo.equalsIgnoreCase('Value 10')){
            request.New_Element_Value_10__c = result;
        }
        return request;
    }
    public TMTRANREQUEST__c fillFieldElementName(TMTRANREQUEST__c request,List<PYSETELECODEVALUE__c> listValue){
        for(PYSETELECODEVALUE__c eleVal:listValue){
            String fieldInfo = eleVal.Element_Name__r.Payroll_Information__c;
            String eleName = eleVal.Element_Name__r.Name;
            if(fieldInfo.equalsIgnoreCase('Value 1')){
                request.Element_Name_1__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 2')){
                request.Element_Name_2__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 3')){
                request.Element_Name_3__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 4')){
                request.Element_Name_4__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 5')){
                request.Element_Name_5__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 6')){
                request.Element_Name_6__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 7')){
                request.Element_Name_7__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 8')){
                request.Element_Name_8__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 9')){
                request.Element_Name_9__c = eleName;
            }else if(fieldInfo.equalsIgnoreCase('Value 10')){
                request.Element_Name_10__c = eleName;
            }
            return request;
        }
        return request;
    }
    public class Wrapper{
        public string id{get;set;} 
        public string refNo {get;set;}
        public string empNo {get;set;}
        public string theId {get;set;}
        public string dType {get;set;}
        public string description {get;set;}
        public string period {get;set;}
        public date sDate {get;set;}
        public date eDate {get;set;}
        //public boolean isSelected{get;set;}
    }
}