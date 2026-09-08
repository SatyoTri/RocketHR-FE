<template>
  <AppForm id="year-to-date-header-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <div class="column is-12">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          General & Employment Information
        </h2>
      </div>

      <CompactField
        v-if="!isCreateMode"
        label="No"
        v-model="form.name"
        :disabled="true"
        column-class="is-6"
      />

      <SingleSelect
        label="Employment"
        v-model="form.employmentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search employment..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.employment?.name"
        redirect-route-name="employment-detail"
        :rules="[required]"
      />

      <CompactField
        label="SPT No"
        v-model="form.sptNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CheckBox
        label="Is Final SPT No"
        v-model="form.isFinalSptNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Current Year"
        v-model="form.currentYear"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Current Month 2 Digit"
        v-model="form.currentMonth2Digit"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Current Month Text"
        v-model="form.currentMonthText"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Current Period"
        v-model="form.currentPeriod"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Effective Month 2 Digit"
        v-model="form.effectiveMonth2Digit"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Effective Month Text"
        v-model="form.effectiveMonthText"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ================= SECTION 2: Company & Tax Details ================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Company & Tax Details
        </h2>
      </div>

      <SingleSelect
        label="Company"
        v-model="form.companyId"
        url="/api/hcadmin/companies"
        label-key="name"
        value-key="id"
        placeholder="Type to search company..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.company?.name"
      />

      <CompactField
        label="Company Name"
        v-model="form.companyName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Company NPWP"
        v-model="form.companyNpwp"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="NPWP No"
        v-model="form.npwpNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <SingleSelect
        label="Tax Location"
        v-model="form.taxLocationId"
        url="/api/hcadmin/tax-locations"
        label-key="name"
        value-key="id"
        placeholder="Type to search tax location..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
      />

      <CompactField
        label="Tax File No"
        v-model="form.taxFileNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Tax Status"
        v-model="form.taxStatus"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Tax Type"
        v-model="form.taxType"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ================= SECTION 3: Position & Job Title ================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Position & Organization
        </h2>
      </div>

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

      <CompactField
        label="Job Title Name"
        v-model="form.jobTitleName"
        :disabled="!isEditMode"
        column-class="is-6"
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
        :initial-label="form.organization?.name"
      />

      <!-- ================= SECTION 4: Income & Allowances Components ================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Income & Allowances Components
        </h2>
      </div>

      <CompactField
        label="Gaji Pensiun JHT"
        v-model="form.gajiPensiunJht"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Current Tax Allowance"
        v-model="form.currentTaxAllowance"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Tunjangan Lainnya"
        v-model="form.tunjanganLainnya"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Honorarium"
        v-model="form.honorarium"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Premi Asuransi"
        v-model="form.premiAsuransi"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Penerimaan Natura"
        v-model="form.penerimaanNatura"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Tantiem Bonus"
        v-model="form.tantiemBonus"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Jumlah Ph Bruto"
        v-model="form.jumlahPhBruto"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Total Allowance"
        v-model="form.totalAllowance"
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
        label="Current Tax Gross"
        v-model="form.currentTaxGross"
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

      <CompactField
        label="Current Regular Gross"
        v-model="form.currentRegularGross"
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
        label="Current Tax Saving"
        v-model="form.currentTaxSaving"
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
        label="Current Regular Net"
        v-model="form.currentRegularNet"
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

      <!-- ================= SECTION 5: Tax Calculation & Reductions ================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Tax Calculation & Reductions
        </h2>
      </div>

      <CompactField
        label="Current BJBT Formula"
        v-model="form.currentBjbtFormula"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Iuran Pensiun"
        v-model="form.iuranPensiun"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Jumlah Pengurangan"
        v-model="form.jumlahPengurangan"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Jumlah Penghasilan Neto"
        v-model="form.jumlahPenghasilanNeto"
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
      <CompactField
        label="Jumlah Penghasilan Neto Setahun"
        v-model="form.jumlahPenghasilanNetoSetahun"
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
      <CompactField
        label="PKP Setahun"
        v-model="form.pkpSetahun"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="PPh Pasal 21 PKP Setahun"
        v-model="form.pphPasal21PkpSetahun"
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

      <CompactField
        label="Previous Tax Penalty"
        v-model="form.previousTaxPenalty"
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

      <CompactField
        label="PPh 21 Telah Dipotong & Dilunasi"
        v-model="form.pph21TelahDipotongDanDilunasi"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- ================= SECTION 6: Previous & Prorate Information ================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Previous & Prorate Information
        </h2>
      </div>

      <CompactField
        label="Previous Period"
        v-model="form.previousPeriod"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />
      <CompactField
        label="Previous PPh21 Yearly"
        v-model="form.previousPph21Yearly"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous Other PTKP"
        v-model="form.previousOtherPtkp"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Previous KPTKP"
        v-model="form.previousKptkp"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous BJBT"
        v-model="form.previousBjbpt"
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

      <CompactField
        label="Jumlah Penghasilan Neto Setahun Prorate"
        v-model="form.jumlahPenghasilanNoteSetahunProrate"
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

      <CompactTextArea
        label="KPP Mutation"
        v-model="form.kppMutation"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <!-- ================= SECTION 7: Current Tax Breakdown & Flags ================= -->
      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">
          Current Tax Breakdown & Flags
        </h2>
      </div>

      <CompactField
        label="Current Tax RegGross"
        v-model="form.currentTaxReggross"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Current Tax IrregGross"
        v-model="form.currentTaxIrregross"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Current Tax Allowance Ex-Employee"
        v-model="form.currentTaxAllowanceExEmployee"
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

      <CompactField
        label="Current Tax IrregNet"
        v-model="form.currentTaxIrregnet"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Page Report SPT"
        v-model="form.pageReportSpt"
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
      <CheckBox
        label="Payroll Process Flag"
        v-model="form.payrollProcessFlag"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Effective Date"
        type="datetime"
        v-model="form.effectiveDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <div class="column is-12 mt-4">
        <h2 class="title is-6 has-text-weight-bold mb-2">System Information</h2>
      </div>

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <CompactField
        v-if="!isEditMode"
        label="Ext ID"
        v-model="form.extId"
        :disabled="true"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Last Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { YearToDateHeader } from './year-to-date-header';
import DatePicker from '@/components/~global/DatePicker.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import CheckBox from '@/components/~global/CheckBox.vue';

defineProps<{
  form: YearToDateHeader;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
