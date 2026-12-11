export interface FamilyDto {
  id: string | null;
  employeeId: string | null;
  employeeName?: string | null;
  employmentId?: string | null;
  employmentName?: string | null;
  name: string | null;
  relationship?: FamilyRelationshipEnum;
  gender?: GenderEnum;
  birthDate: string | null;
  birthPlace: string | null;
  maritalStatus?: MaritalStatusEnum;
  marriedDate: string | null;
  dependentNo: number;
  isCovered: string | null;
  aliveStatus?: AliveStatusEnum;
  deceaseDate: string | null;
  nationality?: NationalityEnum;
  bloodType: BloodTypeEnum | null;
  occupation: string | null;
  nik: string | null;
  familyCardNo: string | null;
  address: string | null;
  city: string | null;
  zipCode: string | null;
  phone: string | null;
  email: string | null;

  // New fields
  childOrder: number | null;
  medicalStatus: string | null;
  lastEducation: string | null;
  divorceDate: string | null;
  remark: string | null;
  npwpNo: string | null;
  passportNo: string | null;
  faskesTingkatSatu: string | null;
  faskesDokterGigi: string | null;
  createdBy?: string | null;
  createdDate?: string | number | Date | null;
  modifiedBy?: string | null;
  modifiedDate?: string | number | Date | null;
}

export enum FamilyRelationshipEnum {
  PARENT = 'Parent',
  SPOUSE = 'Spouse',
  CHILD = 'Child',
  SIBLING = 'Sibling',
  OTHER = 'Other',
}

export enum GenderEnum {
  MALE = 'Male',
  FEMALE = 'Female',
}

export enum MaritalStatusEnum {
  SINGLE = 'Single',
  MARRIED = 'Married',
  DIVORCED = 'Divorced',
  WIDOW = 'Widow',
}

export enum AliveStatusEnum {
  ALIVE = 'Alive',
  DECEASED = 'Passed Away',
}

export enum NationalityEnum {
  WNI = 'WNI',
  WNA = 'WNA',
}

export enum BloodTypeEnum {
  A_POSITIVE = 'A+',
  A_NEGATIVE = 'A-',
  B_POSITIVE = 'B+',
  B_NEGATIVE = 'B-',
  AB_POSITIVE = 'AB+',
  AB_NEGATIVE = 'AB-',
  O_POSITIVE = 'O+',
  O_NEGATIVE = 'O-',
}
