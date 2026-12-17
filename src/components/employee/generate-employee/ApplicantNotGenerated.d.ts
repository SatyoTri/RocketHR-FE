export interface IrcApplicantAddress {
  id: string;
  idBackup?: number | null;
  applicantId?: string | null;
  addressCode?: string | null;
  addressStatus?: string | null;
  stayStatus?: string | null;
  primaryFlag?: string | null;
  addressType?: string | null;
  address?: string | null;
  rt?: string | null;
  rw?: string | null;
  subDistrict?: string | null;
  district?: string | null;
  city?: string | null;
  province?: string | null;
  country?: string | null;
  zipCode?: string | null;
  phone?: string | null;
}

export interface IrcApplicantEducation {
  id: string;
  idBackup?: number | null;
  applicantId?: string | null;
  educationCode?: string | null;
  institutionName?: string | null;
  educationType?: string | null;
  faculty?: string | null;
  major?: string | null;
  country?: string | null;
  stateOrProvince?: string | null;
  city?: string | null;
  startYear?: string | null;
  endYear?: string | null;
  gpaScale?: number | null;
  gpa?: number | null;
}

export interface IrcApplicantFamily {
  id: string;
  idBackup?: number | null;
  applicantId?: string | null;
  familyCode?: string | null;
  familyName?: string | null;
  familyRelationship?: string | null;
  childOrder?: number | null;
  familyBirthPlace?: string | null;
  familyDateOfBirth?: string | null;
  gender?: string | null;
  maritalStatus?: string | null;
  nationality?: string | null;
  familyCardNo?: string | null;
  familyNik?: string | null;
}

export interface IrcApplicantWorkingExperience {
  id: string;
  idBackup?: number | null;
  applicantId?: string | null;
  workingExperienceCode?: string | null;
  workingExperienceSequence?: number | null;
  companyName?: string | null;
  jobDescription?: string | null;
  jobTitle?: string | null;
  lastSalary?: number | null;
  resignationCause?: string | null;
  startMonth?: string | null;
  startYear?: string | null;
  endMonth?: string | null;
  endYear?: string | null;
  achievement?: string | null;
}

export interface ApplicantNotGenerated {
  id: string;
  applicantNo: string | null;
  fullName: string | null;
  firstName?: string | null;
  lastName?: string | null;
  birthplace?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
  familyCardNo?: string | null;
  nik?: string | null;
  nikDate?: string | null;
  npwp: string | null;
  npwpDate?: string | null;
  passportNo?: string | null;
  simANo?: string | null;
  simBNo?: string | null;
  simCNo?: string | null;
  mobilePhone?: string | null;
  mobilePhone2?: string | null;
  mobilePhone3?: string | null;
  homePhone?: string | null;
  primaryEmail?: string | null;
  bpjsTenagaKerja?: string | null;
  bpjsKesehatan?: string | null;
  lastEducation?: string | null;
  religion?: string | null;
  bloodType?: string | null;
  hireDate?: string | null;
  maritalStatus?: string | null;
  nationality?: string | null;
  emergencyContactName?: string | null;
  emergencyContactRelationship?: string | null;
  emergencyContactAddress?: string | null;
  emergencyContactCity?: string | null;
  emergencyContactStateOrProvince?: string | null;
  emergencyContactCountry?: string | null;
  emergencyContactZipCode?: string | null;
  emergencyContactPhone?: string | null;
  emergencyContactOtherPhone?: string | null;
  address?: string | null;
  city?: string | null;
  district?: string | null;
  province?: string | null;
  country?: string | null;
  zipCode?: string | null;
  isGenerate?: boolean | null;
  addresses?: IrcApplicantAddress[];
  educations?: IrcApplicantEducation[];
  families?: IrcApplicantFamily[];
  workingExperiences?: IrcApplicantWorkingExperience[];
}

export interface ApplicantRetryKeycloak {
  id: string;
  applicantNo: string | null;
  fullName: string | null;
  status: string | null;
  errorLog: string | null;
  syncDate?: string | number | null;
}
