import type { StepIndicatorItem } from '@/components/~global/StepIndicator.vue';

export interface SelectOption {
  value: string;
  label: string;
}

export interface OnboardingForm {
  name: string;
  gender: string;
  birthPlace: string;
  birthDate: string | undefined;
  religion: string;
  maritalStatus: string;
  mobilePhone: string;
  email: string;
  officeMail: string;
  ktpNo: string;
  familyCardNo: string;
  npwp: string;
  hireDate: string;

  employeeNo: string;
  legalEntityId: string | null;
  employeeStatus: string;
  effectiveDate: string;
  startDateContract: string | undefined;
  endDateContract: string | undefined;
  endDateProbationDate: string | undefined;
  letterNo: string;
  remark: string;

  positionId: string | null;
  gradeId: string | null;
  locationId: string | null;
  attendanceGroupId: string | null;
  payrollPeriodId: string | null;
  directSupervisorId: string | null;
  actionType: string;

  bankId: string | null;
  bankAccount: string;
  accountName: string;
  bankTransferType: string;
  taxType: string;
  taxStatus: string;
  flagBpjsTk: boolean;
  flagBpjsJp: boolean;
  flagBpjsKesehatan: boolean;

  createUserAccount: boolean;
  username: string;
  password: string;
}

export interface OnboardingResponse {
  employeeId?: string;
  employeeName?: string;
  employeeNo?: string;
  assignmentNo?: string;
}

export const MIN_ESS_PASSWORD_LENGTH = 8;

export const ONBOARDING_STEPS: StepIndicatorItem[] = [
  { step: 1, title: 'Personal Info', subtitle: 'Identitas & kontak' },
  { step: 2, title: 'Employment', subtitle: 'NIP, status & kontrak' },
  { step: 3, title: 'Assignment', subtitle: 'Posisi, grade & lokasi' },
  { step: 4, title: 'Payroll & ESS', subtitle: 'Bank, pajak & akun' },
];

export const GENDER_OPTIONS: SelectOption[] = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
];

export const MARITAL_OPTIONS: SelectOption[] = [
  { value: 'Unmarried', label: 'Single / Unmarried' },
  { value: 'Married', label: 'Married' },
  { value: 'Divorced', label: 'Divorced' },
];

export const RELIGION_OPTIONS: SelectOption[] = [
  { value: 'Islam', label: 'Islam' },
  { value: 'Kristen', label: 'Kristen' },
  { value: 'Katolik', label: 'Katolik' },
  { value: 'Hindu', label: 'Hindu' },
  { value: 'Buddha', label: 'Buddha' },
  { value: 'Konghucu', label: 'Konghucu' },
];

export const EMPLOYEE_STATUS_OPTIONS: SelectOption[] = [
  { value: 'Permanent', label: 'Permanent (PKWTT)' },
  { value: 'Contract 1', label: 'Contract 1 (PKWT)' },
  { value: 'Contract 2', label: 'Contract 2 (PKWT)' },
  { value: 'Probation', label: 'Probation' },
  { value: 'Internship', label: 'Internship' },
];

export const TAX_TYPE_OPTIONS: SelectOption[] = [
  { value: 'Local', label: 'Local' },
  { value: 'Expatriate', label: 'Expatriate' },
];

export const TAX_STATUS_OPTIONS: SelectOption[] = [
  { value: 'TK0', label: 'TK/0' },
  { value: 'TK1', label: 'TK/1' },
  { value: 'K0', label: 'K/0' },
  { value: 'K1', label: 'K/1' },
  { value: 'K2', label: 'K/2' },
  { value: 'K3', label: 'K/3' },
];

export const createInitialOnboardingForm = (): OnboardingForm => {
  const todayIso = new Date().toISOString().slice(0, 10);

  return {
    name: '',
    gender: 'Male',
    birthPlace: '',
    birthDate: '',
    religion: 'Islam',
    maritalStatus: 'Unmarried',
    mobilePhone: '',
    email: '',
    officeMail: '',
    ktpNo: '',
    familyCardNo: '',
    npwp: '',
    hireDate: todayIso,

    employeeNo: '',
    legalEntityId: '',
    employeeStatus: 'Permanent',
    effectiveDate: todayIso,
    startDateContract: '',
    endDateContract: '',
    endDateProbationDate: '',
    letterNo: '',
    remark: '',

    positionId: '',
    gradeId: '',
    locationId: '',
    attendanceGroupId: '',
    payrollPeriodId: '',
    directSupervisorId: '',
    actionType: 'Hire',

    bankId: '',
    bankAccount: '',
    accountName: '',
    bankTransferType: 'Transfer',
    taxType: 'Local',
    taxStatus: 'TK0',
    flagBpjsTk: true,
    flagBpjsJp: true,
    flagBpjsKesehatan: true,

    createUserAccount: false,
    username: '',
    password: '',
  };
};

export const buildOnboardingPayload = (form: OnboardingForm) => ({
  ...form,
  hireDate: form.effectiveDate || form.hireDate || undefined,
  birthDate: form.birthDate || undefined,
  startDateContract: form.startDateContract || undefined,
  endDateContract: form.endDateContract || undefined,
  endDateProbationDate: form.endDateProbationDate || undefined,
  legalEntityId: form.legalEntityId || undefined,
  positionId: form.positionId || undefined,
  gradeId: form.gradeId || undefined,
  locationId: form.locationId || undefined,
  attendanceGroupId: form.attendanceGroupId || undefined,
  payrollPeriodId: form.payrollPeriodId || undefined,
  directSupervisorId: form.directSupervisorId || undefined,
  bankId: form.bankId || undefined,
});
