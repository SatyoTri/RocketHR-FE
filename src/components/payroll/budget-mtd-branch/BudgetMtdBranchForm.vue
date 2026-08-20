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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.allowanceEmployeeBenefitsFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.allowanceEmployeeBenefitsMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.allowanceEmployeeBenefitsApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.allowanceEmployeeBenefitsMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.allowanceEmployeeBenefitsJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.allowanceEmployeeBenefitsJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.allowanceEmployeeBenefitsAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.allowanceEmployeeBenefitsSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.allowanceEmployeeBenefitsOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.allowanceEmployeeBenefitsNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.allowanceEmployeeBenefitsDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Allowance Employee Benefits"
          v-model="form.totalAllowanceEmployeeBenefits"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.allowanceNonPayrollFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.allowanceNonPayrollMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.allowanceNonPayrollApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.allowanceNonPayrollMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.allowanceNonPayrollJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.allowanceNonPayrollJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.allowanceNonPayrollAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.allowanceNonPayrollSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.allowanceNonPayrollOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.allowanceNonPayrollNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.allowanceNonPayrollDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Allowance Non Payroll"
          v-model="form.totalAllowanceNonPayroll"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.allowancePayrollFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.allowancePayrollMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.allowancePayrollApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.allowancePayrollMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.allowancePayrollJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.allowancePayrollJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.allowancePayrollAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.allowancePayrollSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.allowancePayrollOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.allowancePayrollNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.allowancePayrollDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Allowance Payroll"
          v-model="form.totalAllowancePayroll"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.biayaPegawaiLainLainFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.biayaPegawaiLainLainMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.biayaPegawaiLainLainApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.biayaPegawaiLainLainMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.biayaPegawaiLainLainJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.biayaPegawaiLainLainJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.biayaPegawaiLainLainAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.biayaPegawaiLainLainSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.biayaPegawaiLainLainOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.biayaPegawaiLainLainNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.biayaPegawaiLainLainDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Biaya Pegawai Lain-Lain"
          v-model="form.totalBiayaPegawaiLainLain"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.bonusFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.bonusMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.bonusApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.bonusMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.bonusJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.bonusJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.bonusAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.bonusSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.bonusOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.bonusNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.bonusDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Bonus"
          v-model="form.totalBonus"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.dplkFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.dplkMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.dplkApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.dplkMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.dplkJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.dplkJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.dplkAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.dplkSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.dplkOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.dplkNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.dplkDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total DPLK"
          v-model="form.totalDplk"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.healthInsuranceNonPayrollFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.healthInsuranceNonPayrollMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.healthInsuranceNonPayrollApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.healthInsuranceNonPayrollMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.healthInsuranceNonPayrollJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.healthInsuranceNonPayrollJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.healthInsuranceNonPayrollAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.healthInsuranceNonPayrollSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.healthInsuranceNonPayrollOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.healthInsuranceNonPayrollNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.healthInsuranceNonPayrollDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Health Insurance Non Payroll"
          v-model="form.totalHealthInsuranceNonPayroll"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.healthInsurancePayrollFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.healthInsurancePayrollMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.healthInsurancePayrollApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.healthInsurancePayrollMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.healthInsurancePayrollJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.healthInsurancePayrollJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.healthInsurancePayrollAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.healthInsurancePayrollSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.healthInsurancePayrollOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.healthInsurancePayrollNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.healthInsurancePayrollDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Health Insurance Payroll"
          v-model="form.totalHealthInsurancePayroll"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.incentiveFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.incentiveMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.incentiveApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.incentiveMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.incentiveJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.incentiveJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.incentiveAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.incentiveSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.incentiveOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.incentiveNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.incentiveDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Incentive"
          v-model="form.totalIncentive"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.incentiveAcpFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.incentiveAcpMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.incentiveAcpApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.incentiveAcpMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.incentiveAcpJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.incentiveAcpJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.incentiveAcpAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.incentiveAcpSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.incentiveAcpOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.incentiveAcpNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.incentiveAcpDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Incentive ACP"
          v-model="form.totalIncentiveAcp"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.incentiveBsmFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.incentiveBsmMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.incentiveBsmApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.incentiveBsmMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.incentiveBsmJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.incentiveBsmJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.incentiveBsmAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.incentiveBsmSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.incentiveBsmOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.incentiveBsmNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.incentiveBsmDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Incentive BSM"
          v-model="form.totalIncentiveBsm"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.jamsostekFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.jamsostekMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.jamsostekApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.jamsostekMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.jamsostekJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.jamsostekJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.jamsostekAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.jamsostekSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.jamsostekOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.jamsostekNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.jamsostekDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Jamsostek"
          v-model="form.totalJamsostek"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.pesangonFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.pesangonMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.pesangonApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.pesangonMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.pesangonJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.pesangonJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.pesangonAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.pesangonSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.pesangonOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.pesangonNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.pesangonDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Pesangon"
          v-model="form.totalPesangon"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.salaryFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.salaryMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.salaryApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.salaryMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.salaryJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.salaryJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.salaryAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.salarySep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.salaryOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.salaryNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.salaryDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total Salary"
          v-model="form.totalSalary"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="February"
          v-model="form.thrFeb"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="March"
          v-model="form.thrMar"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="April"
          v-model="form.thrApr"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="May"
          v-model="form.thrMay"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="June"
          v-model="form.thrJun"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="July"
          v-model="form.thrJul"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="August"
          v-model="form.thrAug"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="September"
          v-model="form.thrSep"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="October"
          v-model="form.thrOct"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="November"
          v-model="form.thrNov"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="December"
          v-model="form.thrDec"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
          number-format
        />

        <CompactField
          label="Total THR"
          v-model="form.totalThr"
          type="number"
          :disabled="true"
          column-class="is-3"
          number-format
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
