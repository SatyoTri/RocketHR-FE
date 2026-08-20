export interface BudgetMtdBranch {
  id?: string;

  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;

  name?: string;
  budgetYear?: string;
  costCenterDept?: string;
  costCenterLoc?: string;
  hoRegional?: string;
  keterangan?: string;
  organizationGroup?: string;
  regional?: string;

  // ==========================================
  // Allowance Employee Benefits
  // ==========================================
  allowanceEmployeeBenefitsJan?: number;
  allowanceEmployeeBenefitsFeb?: number;
  allowanceEmployeeBenefitsMar?: number;
  allowanceEmployeeBenefitsApr?: number;
  allowanceEmployeeBenefitsMay?: number;
  allowanceEmployeeBenefitsJun?: number;
  allowanceEmployeeBenefitsJul?: number;
  allowanceEmployeeBenefitsAug?: number;
  allowanceEmployeeBenefitsSep?: number;
  allowanceEmployeeBenefitsOct?: number;
  allowanceEmployeeBenefitsNov?: number;
  allowanceEmployeeBenefitsDec?: number;

  // ==========================================
  // Allowance Non Payroll
  // ==========================================
  allowanceNonPayrollJan?: number;
  allowanceNonPayrollFeb?: number;
  allowanceNonPayrollMar?: number;
  allowanceNonPayrollApr?: number;
  allowanceNonPayrollMay?: number;
  allowanceNonPayrollJun?: number;
  allowanceNonPayrollJul?: number;
  allowanceNonPayrollAug?: number;
  allowanceNonPayrollSep?: number;
  allowanceNonPayrollOct?: number;
  allowanceNonPayrollNov?: number;
  allowanceNonPayrollDec?: number;

  // ==========================================
  // Allowance Payroll
  // ==========================================
  allowancePayrollJan?: number;
  allowancePayrollFeb?: number;
  allowancePayrollMar?: number;
  allowancePayrollApr?: number;
  allowancePayrollMay?: number;
  allowancePayrollJun?: number;
  allowancePayrollJul?: number;
  allowancePayrollAug?: number;
  allowancePayrollSep?: number;
  allowancePayrollOct?: number;
  allowancePayrollNov?: number;
  allowancePayrollDec?: number;

  // ==========================================
  // Biaya Pegawai Lain-Lain
  // ==========================================
  biayaPegawaiLainLainJan?: number;
  biayaPegawaiLainLainFeb?: number;
  biayaPegawaiLainLainMar?: number;
  biayaPegawaiLainLainApr?: number;
  biayaPegawaiLainLainMay?: number;
  biayaPegawaiLainLainJun?: number;
  biayaPegawaiLainLainJul?: number;
  biayaPegawaiLainLainAug?: number;
  biayaPegawaiLainLainSep?: number;
  biayaPegawaiLainLainOct?: number;
  biayaPegawaiLainLainNov?: number;
  biayaPegawaiLainLainDec?: number;

  // ==========================================
  // Bonus
  // ==========================================
  bonusJan?: number;
  bonusFeb?: number;
  bonusMar?: number;
  bonusApr?: number;
  bonusMay?: number;
  bonusJun?: number;
  bonusJul?: number;
  bonusAug?: number;
  bonusSep?: number;
  bonusOct?: number;
  bonusNov?: number;
  bonusDec?: number;

  // ==========================================
  // DPLK
  // ==========================================
  dplkJan?: number;
  dplkFeb?: number;
  dplkMar?: number;
  dplkApr?: number;
  dplkMay?: number;
  dplkJun?: number;
  dplkJul?: number;
  dplkAug?: number;
  dplkSep?: number;
  dplkOct?: number;
  dplkNov?: number;
  dplkDec?: number;

  // ==========================================
  // Health Insurance Non Payroll
  // ==========================================
  healthInsuranceNonPayrollJan?: number;
  healthInsuranceNonPayrollFeb?: number;
  healthInsuranceNonPayrollMar?: number;
  healthInsuranceNonPayrollApr?: number;
  healthInsuranceNonPayrollMay?: number;
  healthInsuranceNonPayrollJun?: number;
  healthInsuranceNonPayrollJul?: number;
  healthInsuranceNonPayrollAug?: number;
  healthInsuranceNonPayrollSep?: number;
  healthInsuranceNonPayrollOct?: number;
  healthInsuranceNonPayrollNov?: number;
  healthInsuranceNonPayrollDec?: number;

  // ==========================================
  // Health Insurance Payroll
  // ==========================================
  healthInsurancePayrollJan?: number;
  healthInsurancePayrollFeb?: number;
  healthInsurancePayrollMar?: number;
  healthInsurancePayrollApr?: number;
  healthInsurancePayrollMay?: number;
  healthInsurancePayrollJun?: number;
  healthInsurancePayrollJul?: number;
  healthInsurancePayrollAug?: number;
  healthInsurancePayrollSep?: number;
  healthInsurancePayrollOct?: number;
  healthInsurancePayrollNov?: number;
  healthInsurancePayrollDec?: number;

  // ==========================================
  // Incentive
  // ==========================================
  incentiveJan?: number;
  incentiveFeb?: number;
  incentiveMar?: number;
  incentiveApr?: number;
  incentiveMay?: number;
  incentiveJun?: number;
  incentiveJul?: number;
  incentiveAug?: number;
  incentiveSep?: number;
  incentiveOct?: number;
  incentiveNov?: number;
  incentiveDec?: number;

  // ==========================================
  // Incentive ACP
  // ==========================================
  incentiveAcpJan?: number;
  incentiveAcpFeb?: number;
  incentiveAcpMar?: number;
  incentiveAcpApr?: number;
  incentiveAcpMay?: number;
  incentiveAcpJun?: number;
  incentiveAcpJul?: number;
  incentiveAcpAug?: number;
  incentiveAcpSep?: number;
  incentiveAcpOct?: number;
  incentiveAcpNov?: number;
  incentiveAcpDec?: number;

  // ==========================================
  // Incentive BSM
  // ==========================================
  incentiveBsmJan?: number;
  incentiveBsmFeb?: number;
  incentiveBsmMar?: number;
  incentiveBsmApr?: number;
  incentiveBsmMay?: number;
  incentiveBsmJun?: number;
  incentiveBsmJul?: number;
  incentiveBsmAug?: number;
  incentiveBsmSep?: number;
  incentiveBsmOct?: number;
  incentiveBsmNov?: number;
  incentiveBsmDec?: number;

  // ==========================================
  // Jamsostek
  // ==========================================
  jamsostekJan?: number;
  jamsostekFeb?: number;
  jamsostekMar?: number;
  jamsostekApr?: number;
  jamsostekMay?: number;
  jamsostekJun?: number;
  jamsostekJul?: number;
  jamsostekAug?: number;
  jamsostekSep?: number;
  jamsostekOct?: number;
  jamsostekNov?: number;
  jamsostekDec?: number;

  // ==========================================
  // Pesangon
  // ==========================================
  pesangonJan?: number;
  pesangonFeb?: number;
  pesangonMar?: number;
  pesangonApr?: number;
  pesangonMay?: number;
  pesangonJun?: number;
  pesangonJul?: number;
  pesangonAug?: number;
  pesangonSep?: number;
  pesangonOct?: number;
  pesangonNov?: number;
  pesangonDec?: number;

  // ==========================================
  // Salary
  // ==========================================
  salaryJan?: number;
  salaryFeb?: number;
  salaryMar?: number;
  salaryApr?: number;
  salaryMay?: number;
  salaryJun?: number;
  salaryJul?: number;
  salaryAug?: number;
  salarySep?: number;
  salaryOct?: number;
  salaryNov?: number;
  salaryDec?: number;

  // ==========================================
  // THR
  // ==========================================
  thrJan?: number;
  thrFeb?: number;
  thrMar?: number;
  thrApr?: number;
  thrMay?: number;
  thrJun?: number;
  thrJul?: number;
  thrAug?: number;
  thrSep?: number;
  thrOct?: number;
  thrNov?: number;
  thrDec?: number;

  // ==========================================
  // Totals
  // ==========================================
  totalAllowance?: number;
  totalAllowanceEmployeeBenefits?: number;
  totalAllowanceNonPayroll?: number;
  totalAllowancePayroll?: number;
  totalBiayaPegawaiLainLain?: number;
  totalBonus?: number;
  totalDplk?: number;
  totalHealthInsurance?: number;
  totalHealthInsuranceNonPayroll?: number;
  totalHealthInsurancePayroll?: number;
  totalIncentive?: number;
  totalIncentiveAcp?: number;
  totalIncentiveBsm?: number;
  totalJamsostek?: number;
  totalPesangon?: number;
  totalSalary?: number;
  totalThr?: number;
}
