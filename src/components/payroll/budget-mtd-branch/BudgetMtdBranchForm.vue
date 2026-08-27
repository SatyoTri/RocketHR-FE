<template>
  <AppForm id="budget-mtd-branch-form" @submit="$emit('submit')">
    <!-- ========================================== -->
    <!-- GENERAL INFORMATION                       -->
    <!-- ========================================== -->
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          v-if="!isEditMode"
          label="Name"
          v-model="form.name"
          :disabled="!isEditMode"
          column-class="is-12"
        />

        <CompactField
          label="Budget Year"
          v-model="form.budgetYear"
          :disabled="!isEditMode"
          column-class="is-3"
          :rules="[required]"
        />

        <CompactField
          label="Cost Center Dept"
          v-model="form.costCenterDept"
          :disabled="!isEditMode"
          column-class="is-3"
          :rules="[required]"
        />

        <CompactField
          label="Cost Center Loc"
          v-model="form.costCenterLoc"
          :disabled="!isEditMode"
          column-class="is-3"
          :rules="[required]"
        />

        <CompactField
          label="Regional"
          v-model="form.regional"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="HO Regional"
          v-model="form.hoRegional"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Organization Group"
          v-model="form.organizationGroup"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="Keterangan"
          v-model="form.keterangan"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- ALLOWANCE EMPLOYEE BENEFITS               -->
    <!-- ========================================== -->
    <CollabsibleSection
      title="Allowance Employee Benefits"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.allowanceEmployeeBenefitsJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.allowanceEmployeeBenefitsFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.allowanceEmployeeBenefitsMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.allowanceEmployeeBenefitsApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.allowanceEmployeeBenefitsMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.allowanceEmployeeBenefitsJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.allowanceEmployeeBenefitsJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.allowanceEmployeeBenefitsAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.allowanceEmployeeBenefitsSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.allowanceEmployeeBenefitsOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.allowanceEmployeeBenefitsNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.allowanceEmployeeBenefitsDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Allowance Employee Benefits"
          v-model="form.totalAllowanceEmployeeBenefits"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- ALLOWANCE NON PAYROLL                     -->
    <!-- ========================================== -->
    <CollabsibleSection title="Allowance Non Payroll" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.allowanceNonPayrollJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.allowanceNonPayrollFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.allowanceNonPayrollMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.allowanceNonPayrollApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.allowanceNonPayrollMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.allowanceNonPayrollJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.allowanceNonPayrollJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.allowanceNonPayrollAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.allowanceNonPayrollSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.allowanceNonPayrollOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.allowanceNonPayrollNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.allowanceNonPayrollDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Allowance Non Payroll"
          v-model="form.totalAllowanceNonPayroll"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- ALLOWANCE PAYROLL                         -->
    <!-- ========================================== -->
    <CollabsibleSection title="Allowance Payroll" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.allowancePayrollJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.allowancePayrollFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.allowancePayrollMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.allowancePayrollApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.allowancePayrollMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.allowancePayrollJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.allowancePayrollJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.allowancePayrollAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.allowancePayrollSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.allowancePayrollOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.allowancePayrollNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.allowancePayrollDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Allowance Payroll"
          v-model="form.totalAllowancePayroll"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- BIAYA PEGAWAI LAIN-LAIN                  -->
    <!-- ========================================== -->
    <CollabsibleSection title="Biaya Pegawai Lain-Lain" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.biayaPegawaiLainLainJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.biayaPegawaiLainLainFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.biayaPegawaiLainLainMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.biayaPegawaiLainLainApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.biayaPegawaiLainLainMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.biayaPegawaiLainLainJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.biayaPegawaiLainLainJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.biayaPegawaiLainLainAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.biayaPegawaiLainLainSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.biayaPegawaiLainLainOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.biayaPegawaiLainLainNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.biayaPegawaiLainLainDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Biaya Pegawai Lain-Lain"
          v-model="form.totalBiayaPegawaiLainLain"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- BONUS                                      -->
    <!-- ========================================== -->
    <CollabsibleSection title="Bonus" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.bonusJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.bonusFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.bonusMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.bonusApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.bonusMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.bonusJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.bonusJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.bonusAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.bonusSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.bonusOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.bonusNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.bonusDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Bonus"
          v-model="form.totalBonus"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- DPLK                                       -->
    <!-- ========================================== -->
    <CollabsibleSection title="DPLK" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.dplkJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.dplkFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.dplkMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.dplkApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.dplkMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.dplkJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.dplkJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.dplkAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.dplkSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.dplkOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.dplkNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.dplkDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total DPLK"
          v-model="form.totalDplk"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- HEALTH INSURANCE NON PAYROLL              -->
    <!-- ========================================== -->
    <CollabsibleSection
      title="Health Insurance Non Payroll"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.healthInsuranceNonPayrollJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.healthInsuranceNonPayrollFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.healthInsuranceNonPayrollMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.healthInsuranceNonPayrollApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.healthInsuranceNonPayrollMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.healthInsuranceNonPayrollJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.healthInsuranceNonPayrollJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.healthInsuranceNonPayrollAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.healthInsuranceNonPayrollSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.healthInsuranceNonPayrollOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.healthInsuranceNonPayrollNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.healthInsuranceNonPayrollDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Health Insurance Non Payroll"
          v-model="form.totalHealthInsuranceNonPayroll"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- HEALTH INSURANCE PAYROLL                  -->
    <!-- ========================================== -->
    <CollabsibleSection title="Health Insurance Payroll" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.healthInsurancePayrollJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.healthInsurancePayrollFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.healthInsurancePayrollMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.healthInsurancePayrollApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.healthInsurancePayrollMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.healthInsurancePayrollJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.healthInsurancePayrollJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.healthInsurancePayrollAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.healthInsurancePayrollSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.healthInsurancePayrollOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.healthInsurancePayrollNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.healthInsurancePayrollDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Health Insurance Payroll"
          v-model="form.totalHealthInsurancePayroll"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- INCENTIVE                                  -->
    <!-- ========================================== -->
    <CollabsibleSection title="Incentive" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.incentiveJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.incentiveFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.incentiveMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.incentiveApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.incentiveMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.incentiveJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.incentiveJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.incentiveAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.incentiveSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.incentiveOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.incentiveNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.incentiveDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Incentive"
          v-model="form.totalIncentive"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- INCENTIVE ACP                              -->
    <!-- ========================================== -->
    <CollabsibleSection title="Incentive ACP" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.incentiveAcpJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.incentiveAcpFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.incentiveAcpMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.incentiveAcpApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.incentiveAcpMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.incentiveAcpJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.incentiveAcpJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.incentiveAcpAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.incentiveAcpSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.incentiveAcpOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.incentiveAcpNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.incentiveAcpDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Incentive ACP"
          v-model="form.totalIncentiveAcp"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- INCENTIVE BSM                              -->
    <!-- ========================================== -->
    <CollabsibleSection title="Incentive BSM" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.incentiveBsmJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.incentiveBsmFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.incentiveBsmMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.incentiveBsmApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.incentiveBsmMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.incentiveBsmJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.incentiveBsmJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.incentiveBsmAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.incentiveBsmSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.incentiveBsmOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.incentiveBsmNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.incentiveBsmDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Incentive BSM"
          v-model="form.totalIncentiveBsm"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- JAMSOSTEK                                  -->
    <!-- ========================================== -->
    <CollabsibleSection title="Jamsostek" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.jamsostekJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.jamsostekFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.jamsostekMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.jamsostekApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.jamsostekMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.jamsostekJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.jamsostekJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.jamsostekAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.jamsostekSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.jamsostekOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.jamsostekNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.jamsostekDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Jamsostek"
          v-model="form.totalJamsostek"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- PESANGON                                   -->
    <!-- ========================================== -->
    <CollabsibleSection title="Pesangon" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.pesangonJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.pesangonFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.pesangonMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.pesangonApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.pesangonMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.pesangonJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.pesangonJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.pesangonAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.pesangonSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.pesangonOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.pesangonNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.pesangonDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Pesangon"
          v-model="form.totalPesangon"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- SALARY                                     -->
    <!-- ========================================== -->
    <CollabsibleSection title="Salary" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.salaryJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.salaryFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.salaryMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.salaryApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.salaryMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.salaryJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.salaryJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.salaryAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.salarySep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.salaryOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.salaryNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.salaryDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Salary"
          v-model="form.totalSalary"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- THR                                        -->
    <!-- ========================================== -->
    <CollabsibleSection title="THR" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="January"
          v-model="form.thrJan"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="February"
          v-model="form.thrFeb"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="March"
          v-model="form.thrMar"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="April"
          v-model="form.thrApr"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="May"
          v-model="form.thrMay"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="June"
          v-model="form.thrJun"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="July"
          v-model="form.thrJul"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="August"
          v-model="form.thrAug"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="September"
          v-model="form.thrSep"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="October"
          v-model="form.thrOct"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="November"
          v-model="form.thrNov"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="December"
          v-model="form.thrDec"
          :disabled="!isEditMode"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total THR"
          v-model="form.totalThr"
          :disabled="true"
          column-class="is-3"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <div v-if="!isEditMode" class="columns is-multiline is-variable is-1">
      <SystemInfo
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <SystemInfo
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import AppForm from '@/components/~global/AppForm.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';

import useValidation from '@/composables/validation';
import type { BudgetMtdBranch } from './budget-mtd-branch';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';

defineProps<{
  form: BudgetMtdBranch;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
