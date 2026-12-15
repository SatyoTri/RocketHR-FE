export interface Employee {
  // Primary Info
  id: string | null;
  employeeId: string | null;
  name: string | null;
  applicantNo: string | null;
  birthPlace: string | null;
  bloodType: string | null;
  birthDate: number | null;
  familyCardNo: string | null;
  firstName: string | null;
  ktpName: string | null;
  fullNameTitle: string | null;
  gender: string | null;
  hireDate: number | null;
  lastName: string | null;
  maritalStatus: string | null;
  marriedDate: number | null;
  marriedPlace: string | null;
  middleName: string | null;
  mobilePhone: string | null;
  mobilePhone1: string | null;
  mobilePhone2: string | null;
  mobilePhone3: string | null;
  nationality: string | null;
  npwpNo: string | null;
  npwpDate: number | null;
  nircDate: number | null; // Disesuaikan mengikuti format date (number)
  nircExpirationDate: number | null; // Disesuaikan mengikuti format date (number)
  nircNo: string | null;
  officeMail: string | null;
  email: string | null;
  phone: string | null;
  phoneExt: string | null;
  religion: string | null;
  needSync: boolean;
  lastEducation: string | null;

  // Personal Info & Additional Details (Field Baru)
  initialName: string | null;
  nickname: string | null;
  salutation: string | null;
  educationTitle: string | null;
  educationTitle2: string | null;
  performValue: string | null;
  hobby: string | null;
  workInterest: string | null;
  race: string | null;
  dialect: string | null;

  // Personal Dates (Field Baru)
  anniversaryDate: number | null;
  divorceDate: number | null;
  dplkMandiriDate: number | null;

  // Healthcare & Facilities (Field Baru)
  faskesTingkatSatu: string | null;
  faskesDokterGigi: string | null;
  facility: string | null;

  // Passport (Field Baru)
  passportId: string | null;
  passportNo: string | null;
  passportDate: number | null;
  passportExpiryDate: number | null;

  // Employment Dates (Field Baru)
  officialEndDate: number | null;
  prePensionDate: number | null;

  // Strengths & Weaknesses (Field Baru)
  strongPoint: string | null;
  weakPoint: string | null;

  // Emergency Contact
  emergencyContactName: string | null;
  emergencyContactRelationship: string | null;
  emergencyContactPhone: string | null;
  emergencyContactAddress: string | null;

  // SIM Data
  noSimA: string | null;
  simADate: number | null;
  simAExpiredDate: number | null;
  noSimB: string | null;
  simBDate: number | null;
  simBExpiredDate: number | null;
  noSimC: string | null;
  simCDate: number | null;
  simCExpiredDate: number | null;

  // Insurance & Others
  bpjsTkNo: string | null;
  bpjsKesehatanNo: string | null;
  dplkMandiriNo: string | null;
  lmsSyncDate: string | null; // LocalDateTime biasanya di-serialize ke ISO String

  // User & Relations
  username?: string | null;
  keycloakSyncDate?: string | number | null;
  keycloakSynced?: boolean | null;
  employmentName?: string | null;
  employmentId?: string | null;
  photoProfile: string | null;
  peerIds: number[];
  fkpRequestId: string | null;
  fkpRequestName?: string | null;

  // System Information
  createdBy?: string | null;
  createdDate?: string | number | Date | null;
  modifiedBy?: string | null;
  modifiedDate?: string | number | Date | null;
}
