<template>
  <AppForm id="year-to-date-header-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <div class="column is-12">
        <h2 class="title is-6 has-text-weight-bold mb-2">Information</h2>
      </div>

      <SingleSelect
        label="Company Name"
        v-model="form.companyId"
        url="/api/hcadmin/companies"
        label-key="name"
        value-key="id"
        placeholder="Type to search company..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isEmploymentLocked"
        :initial-label="form.company?.name"
      />

      <CompactField
        label="Effective Month"
        v-model="form.effectiveMonth2Digit"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Row 2 -->
      <SingleSelect
        label="Employee No"
        v-model="form.employmentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search employee no..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.employment?.name"
      />

      <CompactField
        label="Current Month"
        v-model="form.currentMonth2Digit"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Row 3 -->
      <Dropdown
        label="Tax Status"
        v-model="form.taxStatus"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="taxStatusOptions"
      />

      <CompactField
        label="Current Period"
        v-model="form.currentPeriod"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Row 4 -->
      <Dropdown
        label="Tax Type"
        v-model="form.taxType"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="taxTypeOptions"
      />

      <CompactField
        label="Current Year"
        v-model="form.currentYear"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Row 5 -->
      <SingleSelect
        label="Tax Location Name"
        v-model="form.taxLocationId"
        url="/api/hcadmin/tax-locations"
        label-key="name"
        value-key="id"
        placeholder="Type to search tax location..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.taxLocation?.name"
      />

      <!-- Row 6 -->
      <CompactField
        label="Effective Month (MMM)"
        v-model="form.effectiveMonthText"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="Marital Status"
        v-model="form.maritalStatus"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="maritalStatusOptions"
      />

      <!-- Row 7 -->
      <CompactField
        label="Tax File No"
        v-model="form.taxFileNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Job Title Name"
        v-model="form.jobTitleName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Row 8 -->
      <CompactField
        label="Current Month (MMM)"
        v-model="form.currentMonthText"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <SingleSelect
        label="Job Title"
        v-model="form.jobTitleId"
        url="/api/hcadmin/job-titles"
        label-key="name"
        value-key="id"
        placeholder="Type to search job title..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.jobTitle?.name"
        />
        
        <!-- Row 9 -->
      <SingleSelect
      label="Position"
      v-model="form.positionId"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      placeholder="Type to search position..."
      column-class="is-6"
      :searchable="true"
      :disabled="!isEditMode"
      :initial-label="formatPositionLabel(form.position)"
      />

      <SingleSelect
        label="Organization"
        v-model="form.organizationId"
        url="/api/hcadmin/organizations"
        label-key="name"
        value-key="id"
        placeholder="Type to search organization..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="formatOrganizationLabel(form.organization)"
      />

      <!-- ========================================================= -->
      <!-- CURRENT TAX INFORMATION -->
      <!-- ========================================================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Current Tax Information
        </h2>
      </div>

      <CompactField
        label="Total Allowance"
        v-model="form.totalAllowance"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Tax Gross"
        v-model="form.currentTaxGross"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Total Deduction"
        v-model="form.totalDeduction"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Tax Penalty"
        v-model="form.currentTaxPenalty"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- ========================================================= -->
      <!-- KOMPONEN PERHITUNGAN PAJAK -->
      <!-- ========================================================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Komponen Perhitungan Pajak
        </h2>
      </div>

      <CompactField
        label="Current BJBT"
        v-model="form.currentBjbtFormula"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Other PTKP"
        v-model="form.currentOtherPtkp"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- ========================================================= -->
      <!-- CURRENT INCOME INFORMATION -->
      <!-- ========================================================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Current Income Information
        </h2>
      </div>

      <CompactField
        label="Current Regular Gross"
        v-model="form.currentRegularGross"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Take Home Pay"
        v-model="form.currentTakeHomePay"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Irregular Gross"
        v-model="form.currentIrregularGross"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Regular Net"
        v-model="form.currentRegularNet"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Tax Saving"
        v-model="form.currentTaxSaving"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Irregular Net"
        v-model="form.currentIrregularNet"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- ========================================================= -->
      <!-- PREVIOUS TAX INFORMATION -->
      <!-- ========================================================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Previous Tax Information
        </h2>
      </div>

      <!-- Row 1 -->
      <CompactField
        label="Previous Period"
        v-model="form.previousPeriod"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Previous Tax Penalty"
        v-model="form.previousTaxPenalty"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 2 -->
      <CompactField
        label="KPP Mutation"
        v-model="form.kppMutation"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Jumlah Penghasilan Neto Setahun Prorate"
        v-model="form.jumlahPenghasilanNoteSetahunProrate"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 3 -->
      <CompactField
        label="Previous PPh21 Yearly"
        v-model="form.previousPph21Yearly"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Pengali SPT 14"
        v-model="form.pengaliSpt14"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 4 -->
      <CompactField
        label="Previous Other PTKP"
        v-model="form.previousOtherPtkp"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="PKP Setahun Prorate"
        v-model="form.pkpSetahunProrate"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 5 -->
      <CompactField
        label="Previous KPTKP"
        v-model="form.previousKptkp"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CheckBox
        label="Terminate Process"
        v-model="form.terminateProcess"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Row 6 -->
      <CompactField
        label="Previous BJBT"
        v-model="form.previousBjbpt"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- ========================================================= -->
      <!-- CURRENT TAX DETAIL INFORMATION -->
      <!-- ========================================================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Current Tax Detail Information
        </h2>
      </div>

      <!-- Row 1 -->
      <CompactField
        label="Current Tax RegGross"
        v-model="form.currentTaxReggross"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Tax RegNet"
        v-model="form.currentTaxRegnet"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 2 -->
      <CompactField
        label="Current Tax IrregGross"
        v-model="form.currentTaxIrregross"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Tax IrregNet"
        v-model="form.currentTaxIrregnet"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 3 -->
      <CompactField
        label="Current Tax Allowance Ex-Employee"
        v-model="form.currentTaxAllowanceExEmployee"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CheckBox
        label="Payroll Process Flag"
        v-model="form.payrollProcessFlag"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ========================================================= -->
      <!-- SPT -->
      <!-- ========================================================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">SPT</h2>
      </div>

      <!-- Row 1 -->
      <CompactField
        label="SPT No"
        v-model="form.sptNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="11. Jumlah Pengurangan"
        v-model="form.jumlahPengurangan"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 2 -->
      <CompactField
        label="1. Gaji Pensiun JHT"
        v-model="form.gajiPensiunJht"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="12. Jumlah Penghasilan Neto"
        v-model="form.jumlahPenghasilanNeto"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 3 -->
      <CompactField
        label="Current Tax Allowance"
        v-model="form.currentTaxAllowance"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous Net Income"
        v-model="form.previousNetIncome"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 4 -->
      <CompactField
        label="3. Tunjangan Lainnya"
        v-model="form.tunjanganLainnya"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="14. Jumlah Penghasilan Neto Setahun"
        v-model="form.jumlahPenghasilanNetoSetahun"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 5 -->
      <CompactField
        label="4. Honorarium"
        v-model="form.honorarium"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current KPTKP"
        v-model="form.currentKptkp"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 6 -->
      <CompactField
        label="5. Premi Asuransi"
        v-model="form.premiAsuransi"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="16. PKP Setahun"
        v-model="form.pkpSetahun"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 7 -->
      <CompactField
        label="6. Penerimaan Natura"
        v-model="form.penerimaanNatura"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="17. PPh Pasal 21 PKP Setahun"
        v-model="form.pphPasal21PkpSetahun"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 8 -->
      <CompactField
        label="7. Tantiem Bonus"
        v-model="form.tantiemBonus"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous Tax"
        v-model="form.previousTax"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 9 -->
      <CompactField
        label="8. Jumlah Ph. Bruto (1 s.d 7)"
        v-model="form.jumlahPhBruto"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="PPh 21 Terhutang"
        v-model="form.pph21Terhutang"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 10 -->
      <CompactField
        label="Current BJBT Formula"
        v-model="form.currentBjbtFormula"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="PPh 21 Telah Dipotong dan Dilunasi"
        v-model="form.pph21TelahDipotongDanDilunasi"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 11 -->
      <CompactField
        label="10. Iuran Pensiun"
        v-model="form.iuranPensiun"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- ========================================================= -->
      <!-- SYSTEM INFORMATION -->
      <!-- ========================================================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">System Information</h2>
      </div>

      <!-- Row 1 -->
      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <CompactField
        v-if="!isEditMode"
        label="Page Report SPT"
        v-model="form.pageReportSpt"
        :disabled="true"
        column-class="is-6"
        numeric-only
      />

      <!-- Row 2 -->
      <DatePicker
        label="Effective Date"
        type="datetime"
        v-model="form.effectiveDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isEditMode"
        label="Ext ID"
        v-model="form.extId"
        :disabled="true"
        column-class="is-6"
      />

      <!-- Row 3 -->
      <SystemInfo
        v-if="!isEditMode"
        label="Last Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="year_to_date"
    label="Year To Date Header History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { YearToDateHeader } from './year-to-date-header';
import DatePicker from '@/components/~global/DatePicker.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import { TaxStatus, TaxType } from '../employee-payroll/employee-payroll';
import Dropdown from '@/components/~global/Dropdown.vue';
import { MaritalStatus } from '@/components/payroll/element-value-code/element-value-code';
import HistoryTable from '@/components/history/HistoryTable.vue';
import {
  formatOrganizationLabel,
  formatPositionLabel,
} from '@/utils/dropdownLabelFormatter';

defineProps<{
  form: YearToDateHeader;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const taxStatusOptions = Object.values(TaxStatus).map((value) => ({
  label: value,
  value,
}));

const taxTypeOptions = Object.values(TaxType).map((value) => ({
  label: value,
  value,
}));

const maritalStatusOptions = Object.values(MaritalStatus).map((value) => ({
  label: value,
  value,
}));
</script>
