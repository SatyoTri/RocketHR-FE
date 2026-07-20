export interface Employee {
  // Primary Info
  employeeId: string;
  name: string;
  applicantNo: string;
  birthPlace: string;
  bloodType: string;
  birthDate: number | null;
  familyCardNo: string;
  firstName: string | null;
  ktpName: string;
  fullNameTitle: string;
  gender: string;
  hireDate: number | null;
  lastName: string | null;
  maritalStatus: string;
  marriedDate: number | null;
  marriedPlace: string | null;
  middleName: string | null;
  mobilePhone: string;
  mobilePhone1: string;
  mobilePhone2: string | null;
  mobilePhone3: string | null;
  nationality: string;
  npwpNo: string | null;
  npwpDate: number | null;
  nircDate: number | null; // Disesuaikan mengikuti format date (number)
  nircExpirationDate: number | null; // Disesuaikan mengikuti format date (number)
  nircNo: string | null;
  officeMail: string | null;
  email: string;
  phone: string | null;
  phoneExt: string | null;
  religion: string;
  needSync: boolean;
  lastEducation: string;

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
  username: string;
  photoProfile: string;
  peerIds: number[];
}
