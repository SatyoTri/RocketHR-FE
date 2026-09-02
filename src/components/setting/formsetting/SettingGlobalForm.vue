<template>
  <DatePicker
    label="Medical Limit Start Date"
    type="date"
    v-model="form.medicalLimitStartDate"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <DatePicker
    label="Medical Limit End Date"
    type="date"
    v-model="form.medicalLimitEndDate"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Max View Page"
    v-model="form.maxViewPage"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Max View Page SPT"
    v-model="form.maxViewPageSpt"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Pension Age"
    v-model="form.pensionAge"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Pre Pension Age"
    v-model="form.prePensionAge"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Dependent Age Limit"
    v-model="form.dependentAgeLimit"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="No Of Dependent"
    v-model="form.noOfDependent"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Jumlah Tanggungan Max"
    v-model="form.jumlahTanggunganMax"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CheckBox
    label="Display Birthday"
    v-model="form.displayBirthday"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CompactField
    label="Email Admin Alert"
    v-model="form.emailAdminAlert"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Email Alert Period 1"
    v-model="form.emailAlertPeriod1"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Email Alert Period 2"
    v-model="form.emailAlertPeriod2"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Email Alert Period 3"
    v-model="form.emailAlertPeriod3"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="End Of Probation Months"
    v-model="form.endOfProbationMonths"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">
      Email & WhatsApp Template
    </h2>
  </div>

  <CompactField
    label="Email Template Alert"
    v-model="form.emailTemplateAlert"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <CompactField
    label="Email Template Contract"
    v-model="form.emailTemplateContract"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <CompactField
    label="Email Template Permanent"
    v-model="form.emailTemplatePermanent"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <CompactField
    label="WhatsApp Template Contract"
    v-model="form.whatsappTemplateContract"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <CompactField
    label="WhatsApp Template Permanent"
    v-model="form.whatsappTemplatePermanent"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Company Configuration</h2>
  </div>

  <CompactField
    label="Company Name"
    v-model="form.companyName"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Company Account Name"
    v-model="form.companyAccountName"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Company Bank"
    v-model="form.companyBank"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Company Bank Account"
    v-model="form.companyBankAccount"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Company Tax File Number (NPWP)"
    v-model="form.companyTaxFileNumberNpwp"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Company Tax Location Name"
    v-model="form.companyTaxLocationName"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Bank & Payroll</h2>
  </div>

  <CompactField
    label="Account Name BN"
    v-model="form.accountNameBn"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Bank Name BN"
    v-model="form.bankNameBn"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Bank Account BN"
    v-model="form.bankAccountBn"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Assignment Payroll Name"
    v-model="form.assignmentPayrollName"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Benefit Print By"
    v-model="form.benefitPrintBy"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Astekable Element"
    v-model="form.astekableElement"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Attendance Configuration</h2>
  </div>

  <CheckBox
    label="Attendance Process"
    v-model="form.attendanceProcess"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CompactField
    label="Early In Limit Hour"
    v-model="form.earlyInLimitHour"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Early In Limit Minute"
    v-model="form.earlyInLimitMinute"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Early Out Limit Hour"
    v-model="form.earlyOutLimitHour"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Early Out Limit Minute"
    v-model="form.earlyOutLimitMinute"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Late In Limit Hour"
    v-model="form.lateInLimitHour"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Late In Limit Minute"
    v-model="form.lateInLimitMinute"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Late Out Limit Hour"
    v-model="form.lateOutLimitHour"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Late Out Limit Minute"
    v-model="form.lateOutLimitMinute"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Grace In Late Minutes"
    v-model="form.graceInLateMinutes"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Grace Out Early Minutes"
    v-model="form.graceOutEarlyMinutes"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="In Out Interval"
    v-model="form.inOutInterval"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Productive Time Hour"
    v-model="form.productiveTimeHour"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Work Schedule Hour"
    v-model="form.workScheduleHour"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Work Schedule Minute"
    v-model="form.workScheduleMinute"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Scan Code In"
    v-model="form.scanCodeIn"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Scan Code Out"
    v-model="form.scanCodeOut"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Scan Code Break In"
    v-model="form.scanCodeBreakIn"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Scan Code Break Out"
    v-model="form.scanCodeBreakOut"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Overtime Configuration</h2>
  </div>

  <CheckBox
    label="Overtime Automatic Full"
    v-model="form.overtimeAutomaticFull"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CompactField
    label="Overtime Automatic Minimum"
    v-model="form.overtimeAutomaticMinimum"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Overtime Automatic Total Hour"
    v-model="form.overtimeAutomaticTotalHour"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Overtime Grade Eligible"
    v-model="form.overtimeGradeEligible"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Job Title Eligible"
    v-model="form.jobTitleEligible"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Overtime Limit"
    v-model="form.overtimeLimit"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Overtime Limit Other"
    v-model="form.overtimeLimitOther"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Overtime Lock Day"
    v-model="form.overtimeLockDay"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Overtime Lock Hour"
    v-model="form.overtimeLockHour"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Summary Overtime Automatic Maximum"
    v-model="form.summaryOfOvertimeAutomaticMaximum"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CheckBox
    label="Overtime Round"
    v-model="form.isOvertimeRound"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CheckBox
    label="Overtime Summary"
    v-model="form.isOvertimeSummary"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Pension Configuration</h2>
  </div>

  <CompactField
    label="Pension Reminder Days"
    v-model="form.pensionReminderDays"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Pension Reminder Months"
    v-model="form.pensionReminderMonths"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Pension Reminder Years"
    v-model="form.pensionReminderYears"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Pension Company Element"
    v-model="form.elementPensiunCompany"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Pension Employee Element"
    v-model="form.elementPensiunEmployee"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Back Pay Configuration</h2>
  </div>

  <CompactField
    label="Back Pay Fixed Gross"
    v-model="form.backPayComponentFixedGross"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Back Pay Fixed Nett"
    v-model="form.backPayComponentFixedNett"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Back Pay Non Taxable"
    v-model="form.backPayComponentNonTaxable"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Back Pay Variable Gross"
    v-model="form.backPayComponentVarGross"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Back Pay Variable Nett"
    v-model="form.backPayComponentVarNett"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Back Pay Period"
    v-model="form.backPayPeriod"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Process & Schedule</h2>
  </div>

  <CompactField
    label="Process Journal"
    v-model="form.processJournal"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Loop Schedule Process"
    v-model="form.loopScheduleProcess"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <DatePicker
    label="Start Schedule Process"
    type="date"
    v-model="form.startScheduleProcess"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <DatePicker
    label="Last Attendance Process"
    type="date"
    v-model="form.lastAttendanceProcess"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <DatePicker
    label="Last Leave Process"
    type="date"
    v-model="form.lastLeaveProcess"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <DatePicker
    label="Last Date Transfer Data Machine"
    type="datetime"
    v-model="form.lastDateTransferDataMachine"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Last NIP Non Outsource"
    v-model="form.lastNipNonOutsource"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Last NIP Outsource"
    v-model="form.lastNipOutsource"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Auto Number"
    v-model="form.autoNumber"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Batch Empty Ext ID"
    v-model="form.batchEmptyExtid"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Massive Leave"
    v-model="form.massiveLeave"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Medical Dependent"
    v-model="form.medicalDependent"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="No Days"
    v-model="form.noDays"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Synchronization</h2>
  </div>

  <CompactField
    label="Month Letter No"
    v-model="form.monthLetterNo"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactFieldVue
    label="Year Letter No"
    v-model="form.yearLetterNo"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CheckBox
    label="Include Previous Tax KPP"
    v-model="form.includePreviousTaxKpp"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CheckBox
    label="Email To Employee & SPV"
    v-model="form.emailToEmployeeAndSpv"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CheckBox
    label="Debug"
    v-model="form.isDebug"
    column-class="is-4"
    :disabled="!isEditMode"
  />
</template>

<script setup lang="ts">
import CheckBox from '@/components/~global/CheckBox.vue';
import CompactField from '@/components/~global/CompactField.vue';
import type { HASettingDTO } from '../setting';
import DatePicker from '@/components/~global/DatePicker.vue';

defineProps<{
  form: HASettingDTO;
  isEditMode: boolean;
}>();
</script>
