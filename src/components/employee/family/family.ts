export interface FamilyDto {
  id: string;
  employeeId: string;
  employeeName?: string;
  name: string;
  relationship?: FamilyRelationshipEnum;
  gender?: GenderEnum;
  birthDate: string;
  birthPlace: string;
  maritalStatus?: MaritalStatusEnum;
  marriedDate: string;
  dependentNo: number;
  isCovered: string;
  aliveStatus?: AliveStatusEnum;
  deceaseDate: string;
  nationality?: NationalityEnum;
  bloodType: string;
  occupation: string;
  nik: string;
  familyCardNo: string;
  address: string;
  city: string;
  zipCode: string;
  phone: string;
  email: string;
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
  DECEASED = 'Deceased',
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
