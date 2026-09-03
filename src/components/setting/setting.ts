import { JobTitleDto } from '../position/job-title/JobTitle';
import { Position } from '../position/position';

export interface HASettingDTO {
  id?: string;
  name?: string;
  owner?: string;
  recordType?: HASettingRecordType;
  extId?: string;

  picHoPaStaffSection?: string;
  picHoPaStaffSectionPosition?: Position;

  picHoPaSpvSection?: string;
  picHoPaSpvSectionPosition?: Position;

  picHoPaDeptHead?: string;
  picHoPaDeptHeadPosition?: Position;

  picHoPaDivHead?: string;
  picHoPaDivHeadPosition?: Position;

  picHoPkwttMt?: string;
  picHoPkwttMtPosition?: Position;

  picPppMt?: string;
  picPppMtPosition?: Position;

  picBoPaStaff?: string;
  picBoPaStaffJobTitle?: JobTitleDto;

  picBoPaStaffCaptive?: string;
  picBoPaStaffCaptiveJobTitle?: JobTitleDto;

  picBoPaSectionHead?: string;
  picBoPaSectionHeadJobTitle?: JobTitleDto;

  picBoPaBm?: string;
  picBoPaBmPosition?: Position;

  picSkStaffSection?: string;
  picSkStaffSectionPosition?: Position;

  picSkDeptHead?: string;
  picSkDeptHeadPosition?: Position;

  picSkDivHead?: string;
  picSkDivHeadPosition?: Position;

  picSkStaffSection2?: string;
  picSkStaffSection2Position?: Position;

  picSkDeptHead2?: string;
  picSkDeptHead2Position?: Position;

  picSkDivHead2?: string;
  picSkDivHead2Position?: Position;

  picSuratPeringatanIii?: string;
  picSuratPeringatanIiiPosition?: Position;

  picSuratPengajuan?: string;
  picSuratPengajuanPosition?: Position;

  picSuratResign?: string;
  picSuratResignPosition?: Position;

  picSuratPengangkatanKaryawan?: string;
  picSuratPengangkatanKaryawanPosition?: Position;

  picSuratPengangkatanKaryawan2?: string;
  picSuratPengangkatanKaryawan2Position?: Position;

  picSuratPromosiGrade2?: string;
  picSuratPromosiGrade2Position?: Position;

  picSuratRangkapPegawai?: string;
  picSuratRangkapPegawaiPosition?: Position;

  picSuratRangkapPegawai2?: string;
  picSuratRangkapPegawai2Position?: Position;

  textMengingatSk1?: string;
  textMengingatSk2?: string;
  textMengingatSk3?: string;
  textMengingatSk4?: string;
  textMengingatSk5?: string;
  textMengingatSkPromosiGolongan1?: string;
  textMengingatSkPromosiGolongan2?: string;
  textMengingatSkRangkap1?: string;
  textMengingatSkRangkap2?: string;
  textMengingatSkRangkap3?: string;
  textMengingatSkRangkap4?: string;

  salaryType?: SalaryType;
  idulFitriDate?: string | Date;
  cutOffProcessPaymentDate?: number;
  coaJournal?: string;
  journalCostCenter?: string;
  startYearCutiPanjang?: string;
  parameterUrl?: string;
  includePreviousTaxKpp?: boolean;
  sptNo?: string;
  sptTahun?: string;
  payslipNote?: string;
  maxBpjsK?: number;
  jkcomElement?: number;
  jkempElement?: number;
  jkkElement?: number;
  jkmElement?: number;
  jhtcomElement?: number;
  jhtempElement?: number;
  maxBpjsJp?: number;
  jpcomElement?: number;
  jpempElement?: number;
  maximalBjbt?: number;
  percentageBjbt?: number;
  taxPenaltyPercentage?: number;
  prosesCalculateRn?: boolean;
  prosesCalculateIn?: boolean;
  prosesCalculateRg?: boolean;
  prosesCalculateIg?: boolean;
  ptkpLajang?: number;
  ptkpMenikah?: number;
  ptkpTanggungan?: number;
  batchPerIteration?: number;
  roundNominal?: number;
  rounding?: Rounding;
  roundingType?: RoundingType;

  username?: string;
  password?: string;
  apiLink?: string;
  lastNipIntegration?: string;
  hasNextIntegrationMtdd?: boolean;

  medicalLimitStartDate?: string | Date;
  medicalLimitEndDate?: string | Date;
  maxViewPage?: number;
  maxViewPageSpt?: number;
  emailToEmployeeAndSpv?: boolean;
  emailTemplateAlert?: string;
  emailTemplateContract?: string;
  emailTemplatePermanent?: string;
  whatsappTemplateContract?: string;
  whatsappTemplatePermanent?: string;
  installedDate?: string | Date;
  pensionAge?: number;
  emailAlertPeriod1?: number;
  emailAlertPeriod2?: number;
  emailAlertPeriod3?: number;
  emailAdminAlert?: string;
  endOfProbationMonths?: number;

  accountNameBn?: string;
  assignmentPayrollName?: string;
  astekableElement?: string;
  attendanceProcess?: boolean;
  autoNumber?: number;
  backPayComponentFixedGross?: string;
  backPayComponentFixedNett?: string;
  backPayComponentNonTaxable?: string;
  backPayComponentVarGross?: string;
  backPayComponentVarNett?: string;
  backPayPeriod?: string;
  bankAccountBn?: string;
  bankNameBn?: string;
  batchEmptyExtid?: number;
  benefitPrintBy?: string;
  bpjskElementBase?: number;
  bpjsLimit?: number;
  bpjstElementBase?: number;
  compPositionAccountName?: string;
  compPositionBank?: string;
  compPositionBankAccount?: string;
  compPositionName?: string;
  compPositionTaxFileNumberNpwp?: string;
  compPositionTaxLocationName?: string;
  contractEndDateReminderDays?: number;
  contractEndDateReminderMonths?: number;
  decimalAffix?: number;
  dependentAgeLimit?: number;
  displayBirthday?: boolean;
  earlyInLimitHour?: number;
  earlyInLimitMinute?: number;
  earlyOutLimitHour?: number;
  earlyOutLimitMinute?: number;
  elementPensiunCompPosition?: number;
  elementPensiunEmployee?: number;
  emailAlertPeriodPensiun1?: number;
  emailAlertPeriodPensiun2?: number;
  eopReminderDays?: number;
  eopReminderMonths?: number;
  graceInLateMinutes?: number;
  graceOutEarlyMinutes?: number;
  inOutInterval?: number;
  isDebug?: boolean;
  isOvertimeRound?: boolean;
  isOvertimeSummary?: boolean;
  isUpdate?: boolean;
  jobTitleEligible?: string;
  jumlahTanggunganMax?: number;
  lastAttendanceProcess?: string | Date;
  lastDateTransferDataMachine?: string | Date;
  lastLeaveProcess?: string | Date;
  lateInLimitHour?: number;
  lateInLimitMinute?: number;
  lateOutLimitHour?: number;
  lateOutLimitMinute?: number;
  loopScheduleProcess?: number;
  massiveLeave?: number;
  medicalDependent?: number;
  noOfDependent?: number;
  noDays?: number;
  overtimeAutomaticFull?: boolean;
  overtimeAutomaticMinimum?: number;
  overtimeAutomaticTotalHour?: number;
  overtimeGradeEligible?: string;
  overtimeLimit?: number;
  overtimeLimitOther?: number;
  overtimeLockDay?: number;
  overtimeLockHour?: number;
  pensionReminderDays?: number;
  pensionReminderMonths?: number;
  pensionReminderYears?: number;
  processJournal?: string;
  productiveTimeHour?: number;
  scanCodeBreakIn?: string;
  scanCodeBreakOut?: string;
  scanCodeIn?: string;
  scanCodeOut?: string;
  startScheduleProcess?: string | Date;
  summaryOfOvertimeAutomaticMaximum?: number;
  test?: string;
  text001?: string;
  text002?: string;
  text003?: string;
  text004?: string;
  text005?: string;
  text006?: string;
  text007?: string;
  text008?: string;
  text009?: string;
  text010?: string;
  text011?: string;
  text012?: string;
  text013?: string;
  text014?: string;
  text015?: string;
  text016?: string;
  text017?: string;
  text018?: string;
  text019?: string;
  text020?: string;
  workLocationTaxLocation?: string;
  workScheduleHour?: number;
  workScheduleMinute?: number;

  companyAccountName?: string;
  companyBank?: string;
  companyBankAccount?: string;
  companyName?: string;
  companyTaxFileNumberNpwp?: string;
  companyTaxLocationName?: string;

  elementPensiunCompany?: number;

  needSync?: boolean;
  syncDate?: string | Date;
  monthLetterNo?: number;
  yearLetterNo?: number;
  lastNipNonOutsource?: string;
  lastNipOutsource?: string;
  prePensionAge?: number;

  createdDate?: string | Date;
  modifiedDate?: string | Date;
  createdBy?: string;
  modifiedBy?: string;
}

export enum HASettingRecordType {
  SETTING_PERSONAL = 'Setting Personal',
  SETTING_PAYROLL = 'Setting Payroll',
  SETTING_INTEGRATION_MOBILE = 'Setting Integration Mobile',
  SETTING_GLOBAL = 'Setting Global',
}

export enum SalaryType {
  GROSS = 'Gross',
  NETT = 'Nett',
  MIX_GROSS = 'Mix (Basic Salary Is Gross)',
  MIX_NETT = 'Mix (Basic Salary Is Nett)',
}

export enum Rounding {
  YES = 'Yes',
  NONE = 'None',
  NO = 'No',
}

export enum RoundingType {
  ROUNDING_UP = 'Rounding Up',
  ROUNDING_Down = 'Rounding Down',
  ROUNDING_ROund = 'Rounding Round',
}
