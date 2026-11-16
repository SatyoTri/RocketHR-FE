<apex:page controller="FormSuratController" sidebar="false" showHeader="true" docType="html-5.0" >
    <head>
        <apex:stylesheet value="https://fonts.googleapis.com/css?family=Exo:600"/>
    </head>
    
    <style>
        body .bPageTitle .ptBody .pageType{
            font-family: 'Exo', sans-serif;
        }
        #wrapper{
            width: 1400px;
            margin: 0 auto; 
        }
    </style>
 
    <body>
        <apex:form id="form">
            <apex:sectionHeader title="Form Surat" />
            
            <apex:pagemessages rendered="{!displayUpperMessage}"/>
            
            <div id="wrapper">
                <apex:pageBlock >
                    <apex:pageBlockSection columns="2" title="Filter Record" id="firstSection">
                        <apex:pageblocksectionItem >
                            <apex:outputLabel value="Type" />
                            <apex:selectList size="1" multiselect="false" value="{!selectedType}" style="width:200px" >
                                <apex:selectOptions value="{!typeList}"/>
                                <apex:actionSupport event="onchange" reRender="form" action="{!changeSubType}" />
                            </apex:selectList>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        
                        <apex:pageblocksectionItem >    <!-- <apex:pageblocksectionItem rendered="{!isDisplayed}"> -->
                            <apex:outputLabel value="Sub Type " />
                            <apex:selectList size="1" multiselect="false" value="{!selectedSubType}" style="width:200px" >
                                <apex:selectOptions value="{!subTypeList}"/>
                                <apex:actionSupport event="onchange" reRender="form" action="{!changeSubType2}" />
                            </apex:selectList>
                        </apex:pageblocksectionItem>
                        <apex:pageBlockSectionItem ></apex:pageBlockSectionItem>
                        <apex:pageblocksectionItem > 
                            <apex:outputLabel value="Filter By" />
                            <apex:selectList size="1" multiselect="false" value="{!selectedFilter}" style="width:200px" >
                                <apex:selectOptions value="{!filterByList}"/>
                                <apex:actionSupport event="onchange" reRender="form" action="{!changeSubType3}" />
                            </apex:selectList>
                        </apex:pageblocksectionItem>
                        <apex:pageBlockSectionItem ></apex:pageBlockSectionItem>
                        <apex:pageblocksectionItem rendered="{!displayNIK}">
                            <apex:outputLabel value="NIP" for="NIP" styleClass="form"/>
                            <apex:inputfield id="NIP" value="{!selectedNIK.LookupSelf__c}" style="width:250px"/>                                      
                        </apex:pageblocksectionItem>                
                        <apex:pageBlockSectionItem rendered="{!displayNIK}"></apex:pageBlockSectionItem>
                        <apex:pageblocksectionItem rendered="{!displayDate}">
                            <apex:outputpanel style="margin-left:200px;">
                                <apex:outputLabel value="From" style="padding-right:20px; font-weight:bolder; font-size:11px;"/>
                                <apex:input type="date" value="{!startDate}" /> 
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem rendered="{!displayDate}">
                            <!--  <apex:outputLabel value="To" /><apex:input type="date" value="{!endDate}"/>   -->
                            <apex:outputpanel style="margin-left:0px;">
                                <apex:outputLabel value="To" style="padding-right:20px; font-weight:bolder; font-size:11px;"/>
                                <apex:input type="date" value="{!endDate}" />   
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem rendered="{!isDisplayed}">
                            <apex:outputlabel value="Show on Address" styleClass="form" />
                            <apex:inputCheckbox value="{!isChecked}" />
                        </apex:pageblocksectionItem>
                        <apex:pageBlockSectionItem rendered="{!isDisplayed}"></apex:pageBlockSectionItem>
                        
                        <!-- 
                        <apex:pageblocksectionItem rendered="{!isDisplayed}">
                            <apex:outputLabel value="Employee No" /><apex:outputText value="{!startDate}" />    
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        -->
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        
                        <apex:pageblocksectionItem >        <!--  <div align="center">  -->
                            <apex:commandButton value="Show Data" action="{!showList}" style="letter-spacing: 1.6px; margin-left:530px;" />
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                    </apex:pageBlockSection>
                    
                    <br/>
                    <apex:variable var="rowNum" value="{!1}"/>
                    
                    <apex:pageBlockSection rendered="{!displayDiscipline}">
                        <apex:pageblocktable value="{!wrapperList}" var="dis" style="width:1260px; overflow: auto; font-family: 'Exo', sans-serif;">
                            <apex:column headerValue="">
                                 <!-- <input type="radio" name="radioBtn" value="{!dis.isSelected}" />   -->
                                 <input type="radio" name="selectRadio" id= "radio">
                                    <apex:actionSupport event="onclick" action="{!getSelected}" reRender="firstSection">
                                        <apex:param name="discId" value="{!dis.theId}"/>
                                    </apex:actionSupport>
                                </input>
                            </apex:column>
                            <apex:column headerValue="No.">
                                <apex:outputText value="{!FLOOR(rowNum)}"> 
                                    <apex:variable var="rowNum" value="{!rowNum+1}" />
                                </apex:outputText>
                            </apex:column>
                            <!-- 
                            <apex:column headerValue="Reference No">
                                <apex:outputText value="{!dis.refNo}" /> 
                            </apex:column>
                            -->
                            <apex:column headerValue="Employee No">
                                <apex:outputText value="{!dis.empNo}" /> 
                            </apex:column>
                            <apex:column headerValue="Employee Name">
                                <apex:outputText value="{!personalNameMap[dis.Id]}" /> 
                            </apex:column>
                            <apex:column headerValue="Warning Level">
                                <apex:outputText value="{!dis.dType}" /> 
                            </apex:column>
                            <apex:column headerValue="Description" style="word-wrap: break-word; width:500px;">
                                <apex:outputText value="{!dis.description   }" /> 
                            </apex:column>
                            <!--<apex:column headerValue="Period">
                                <apex:outputText value="{!dis.period}" /> 
                            </apex:column>-->
                            <apex:column headerValue="Start Date">
                                <apex:outputText value="{0,date,dd' 'MMM' 'yyyy}">
                                    <apex:param value="{!dis.sDate}" /> 
                                </apex:outputText>
                            </apex:column>
                            <!--<apex:column headerValue="End Date">
                                <apex:outputText value="{0,date,dd' 'MMM' 'yyyy}">
                                    <apex:param value="{!dis.eDate}" /> 
                                </apex:outputText>
                            </apex:column>-->
                        </apex:pageblocktable> 
                    </apex:pageBlockSection>
                    
                    <apex:pageBlockSection rendered="{!displayTransaction}">
                        <apex:pageblocktable value="{!trxRequestList}" var="trx" style="width:1260px; overflow: auto; font-family: 'Exo', sans-serif;">
                            <apex:column headerValue="">
                                 <!-- <input type="radio" name="radioBtn" value="{!dis.isSelected}" />   -->
                                 <input type="radio" name="selectRadio" id= "radio">
                                    <apex:actionSupport event="onclick" action="{!getSelected}" reRender="firstSection">
                                        <apex:param name="discId" value="{!trx.Id}"/>
                                    </apex:actionSupport>
                                </input>
                            </apex:column>
                            <apex:column headerValue="No.">
                                <apex:outputText value="{!FLOOR(rowNum)}"> 
                                    <apex:variable var="rowNum" value="{!rowNum+1}" />
                                </apex:outputText>
                            </apex:column>
                            <apex:column headerValue="Employee No">
                                <apex:outputText value="{!trx.Employee_No__r.Name}" /> 
                            </apex:column>
                            <apex:column headerValue="Employee Name">
                                <apex:outputText value="{!personalNameMap[trx.Employee_No__r.Full_Name__c]}" /> 
                            </apex:column>
                            <apex:column headerValue="Position">
                                <apex:outputText value="{!trx.New_Position__c}" /> 
                            </apex:column>
                            <!--<apex:column headerValue="Job Grade">
                                <apex:outputText value="{!trx.New_Job_Grade__c}" /> 
                            </apex:column>-->
                            <apex:column headerValue="Division/Region">
                                <apex:outputText value="{!trx.New_Division_Region__c}" /> 
                            </apex:column>
                            <apex:column headerValue="Employee Status">
                                <apex:outputText value="{!trx.New_Status_Kepegawaian__c}" /> 
                            </apex:column>
                            <apex:column headerValue="Start Date">
                                <apex:outputText value="{0,date,dd' 'MMM' 'yyyy}">
                                    <apex:param value="{!trx.Start_Date__c}" /> 
                                </apex:outputText>
                            </apex:column>
                        </apex:pageblocktable> 
                    </apex:pageBlockSection>
                
                    <apex:pageBlockSection rendered="{!displayAssignment}">
                        <apex:pageblocktable value="{!assignmentList}" var="ass" style="width:1260px; overflow: auto; font-family: 'Exo', sans-serif;">
                            <apex:column headerValue="">
                                 <!-- <input type="radio" name="radioBtn" value="{!dis.isSelected}" />   -->
                                 <input type="radio" name="selectRadio" id= "radio">
                                    <apex:actionSupport event="onclick" action="{!getSelected}" reRender="firstSection">
                                        <apex:param name="discId" value="{!ass.Id}"/>
                                    </apex:actionSupport>
                                </input>
                            </apex:column>
                            <apex:column headerValue="No.">
                                <apex:outputText value="{!FLOOR(rowNum)}"> 
                                    <apex:variable var="rowNum" value="{!rowNum+1}" />
                                </apex:outputText>
                            </apex:column>
                            <apex:column headerValue="Employee No">
                                <apex:outputText value="{!ass.Employee_No__r.Name}" /> 
                            </apex:column>
                            <apex:column headerValue="Employee Name">
                                <apex:outputText value="{!ass.Employee_Name_Formula__c}" /> 
                            </apex:column>
                            <apex:column headerValue="Position">
                                <apex:outputText value="{!ass.Position_Name__r.Name}" /> 
                            </apex:column>
                        	<!--<apex:column headerValue="Grade">
                                <apex:outputText value="{!ass.Grade_Name__r.Name}" /> 
                        	</apex:column>-->
                            <apex:column headerValue="Work Location">
                                <apex:outputText value="{!ass.Work_Location_Name__r.Name}" /> 
                            </apex:column>
                            <apex:column headerValue="New Employee Status">
                                <apex:outputText value="{!ass.Employee_Status__c}" /> 
                            </apex:column>
                            <apex:column headerValue="Start Date">
                                <apex:outputText value="{0,date,dd' 'MMM' 'yyyy}">
                                    <apex:param value="{!ass.Start_Date__c}" /> 
                                </apex:outputText>
                            </apex:column>
                        </apex:pageblocktable> 
                    </apex:pageBlockSection>
                    
                    <apex:pageBlockSection rendered="{!displayAssignment2}">
                        <apex:pageblocktable value="{!assignmentTwoList}" var="ass" style="width:1260px; overflow: auto; font-family: 'Exo', sans-serif;">
                            <apex:column headerValue="">
                                 <input type="radio" name="selectRadio" id= "radio">
                                    <apex:actionSupport event="onclick" action="{!getSelected}" reRender="firstSection">
                                        <apex:param name="discId" value="{!ass.Id}"/>
                                    </apex:actionSupport>
                                </input>
                            </apex:column>
                            <apex:column headerValue="No.">
                                <apex:outputText value="{!FLOOR(rowNum)}"> 
                                    <apex:variable var="rowNum" value="{!rowNum+1}" />
                                </apex:outputText>
                            </apex:column>
                            <apex:column headerValue="Employee No">
                                <apex:outputText value="{!ass.Employee_No__r.Name}" /> 
                            </apex:column>
                            <apex:column headerValue="Employee Name">
                                <apex:outputText value="{!ass.Employee_Name_Formula__c}" /> 
                            </apex:column>
                            <apex:column headerValue="Position">
                                <apex:outputText value="{!ass.Position_Name__r.Name}" /> 
                            </apex:column>
                            <!--<apex:column headerValue="Grade">
                                <apex:outputText value="{!ass.Grade_Name__r.Name}" /> 
                            </apex:column>-->
                            <apex:column headerValue="Work Location">
                                <apex:outputText value="{!ass.Work_Location_Name__r.Name}" /> 
                            </apex:column>
                            <apex:column headerValue="Employee Status">
                                <apex:outputText value="{!ass.Employee_Status__c}" /> 
                            </apex:column>
                            <apex:column headerValue="Start Date">
                                <apex:outputText value="{0,date,dd' 'MMM' 'yyyy}">
                                    <apex:param value="{!ass.Start_Date__c}" /> 
                                </apex:outputText>
                            </apex:column>
                            <apex:column headerValue="End Date">
                                <apex:outputText value="{0,date,dd' 'MMM' 'yyyy}">
                                    <apex:param value="{!ass.End_Date__c}" /> 
                                </apex:outputText>
                            </apex:column>
                        </apex:pageblocktable> 
                    </apex:pageBlockSection>
                    
                    <apex:pagemessages rendered="{!displayLowerMessage}" />
                    
                    <!--
                    <apex:pageBlockSection columns="2" title=" Company Regulation" rendered="{!displayCompReg}">
                        <apex:pageblocksectionItem >
                            <apex:outputpanel style="margin-left:190px;">
                                <apex:outputLabel value="Article" style="padding-right:20px;"/>
                                <apex:inputText value="{!article}" />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem >
                            <apex:outputpanel style="margin-left:50px;">
                                <apex:outputLabel value="Section" style="padding-right:20px; font-weight:bolder; font-size:11px;"/>
                                <apex:inputText value="{!section}" />
                                <apex:outputLabel value="Part" style="padding-left:230px; padding-right:20px; font-weight:bolder; font-size:11px;"/>
                                <apex:inputText value="{!part}" />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem >
                            <apex:outputpanel style="margin-left:183px;">
                                <apex:outputLabel value="Content" style="padding-right:20px;"/>
                            <apex:inputTextarea value="{!content}" cols="40" rows="5" />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                    </apex:pageBlockSection>
                    -->
    
                    <apex:pageBlockSection columns="1" title="Payroll Information" id="otherinfo1" rendered="{!displayPayroll}">
                        <apex:pageblocksectionItem rendered="{!displayPayroll3}">
                            <apex:outputpanel style="margin-left:172px;">
                                <apex:outputLabel value="Gaji Pokok" style="padding-right:17px;"/>
                                <apex:inputText value="{!gapok}"/>
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageBlockSectionItem rendered="{!displayPayroll3}">
                            <apex:outputpanel style="margin-left:172px;">
                                <apex:outputLabel value="T. Specialist" style="padding-right:10px;"/>
                                <apex:inputText value="{!Tspesial}"/>
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageBlockSectionItem>
                        <apex:pageBlockSectionItem rendered="{!displayPayroll3}">
                            <apex:outputpanel style="margin-left:172px;">
                                <apex:outputLabel value="T. Khusus" style="padding-right:20px;"/>
                                <apex:inputText value="{!Tkhusus}"/>
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageBlockSectionItem>
                        <apex:pageBlockSectionItem rendered="{!displayPayroll2}">
                            <apex:outputpanel style="margin-left:172px;">
                                <apex:outputLabel value="B. Penugasan" style="padding-right:20px;"/>
                                <apex:inputText value="{!bantuanpenugasan}"/>
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageBlockSectionItem>
                        <apex:pageBlockSectionItem >
                            <apex:outputpanel style="margin-left:172px;">
                                <apex:outputLabel value="B. Tempat Tinggal" style="padding-right:20px;"/>
                                <apex:inputText value="{!bantuantempat}"/>
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageBlockSectionItem>
                    </apex:pageBlockSection>
                    
                    <apex:pageBlockSection columns="3" title=" Other Information" id="otherinfo" rendered="{!displayOtherInfo}">
                        <apex:pageblocksectionItem >
                            <apex:outputpanel style="margin-left:172px;">
                                <apex:outputLabel value="Letter City" style="padding-right:20px;"/>
                                <apex:inputText value="{!letterCity}" />
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        
                        <apex:pageblocksectionItem >
                            <apex:outputpanel style="margin-left:168px;">
                                <apex:outputLabel value="Letter Date" style="padding-right:20px;"/>
                                <apex:input type="date" value="{!letterDate}" style="width:160px;"/>
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        
                        <apex:pageblocksectionItem rendered="{!displayComp}">
                            <apex:outputpanel style="margin-left:126px;">
                                <apex:outputLabel value="Surat Kuasa Name" style="padding-right:20px;"/>
                                <apex:inputText value="{!lettersurat}" />
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem rendered="{!displayComp}"></apex:pageblocksectionItem>
                        <apex:pageblocksectionItem rendered="{!displayComp}"></apex:pageblocksectionItem>
                        
                        <apex:pageblocksectionItem rendered="{!displayComp}">
                            <apex:outputpanel style="margin-left:139px;">
                                <apex:outputLabel value="Surat Kuasa No." style="padding-right:20px;"/>
                                <apex:inputText value="{!letternofs}" />
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem rendered="{!displayComp}"></apex:pageblocksectionItem>
                        <apex:pageblocksectionItem rendered="{!displayComp}"></apex:pageblocksectionItem>
                        
                        <apex:pageblocksectionItem rendered="{!displayComp}">
                            <apex:outputpanel style="margin-left:132px;">
                                <apex:outputLabel value="Surat Kuasa Date" style="padding-right:20px;"/>
                                <apex:input type="date" value="{!lettertgl}" style="width:160px;"/>
                                <apex:outputLabel value="*" style="color:red; font-weight:bold; font-size:16px; padding-left:5px; " />
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem rendered="{!displayComp}"></apex:pageblocksectionItem>
                        <apex:pageblocksectionItem rendered="{!displayComp}"></apex:pageblocksectionItem>
                        
                        <!--
                        <apex:pageblocksectionItem >
                            <apex:outputpanel style="margin-left:172px;">
                                <apex:outputLabel value="Letter PIC" style="padding-right:20px;"/>
                                <apex:inputField value="{!person.LookupSelf__c}"/> <!--  <apex:inputText value="{!letterPIC}" /> --
                            </apex:outputpanel>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem >
                            <apex:outputLabel value="Letter PIC 2" rendered="{!displayPIC}" />
                            <apex:inputField value="{!person2.LookupSelf__c}" rendered="{!displayPIC}" />
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        -->
                        
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                        <apex:pageblocksectionItem >
                            <apex:commandlink action="{!preview}" style="text-decoration:none;" target="_blank">
                                <apex:commandButton value="Preview" style="width:70px; letter-spacing: 1.6px; font-size:12px; margin-right:230px;" />
                            </apex:commandLink>
                            <apex:actionSupport event="onclick" reRender="ErrorField"/>
                        </apex:pageblocksectionItem>
                        <apex:pageblocksectionItem ></apex:pageblocksectionItem>
                    </apex:pageBlockSection>
                 </apex:pageBlock>
             </div>
        </apex:form>
    </body>   
</apex:page>