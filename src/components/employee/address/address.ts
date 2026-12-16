export interface Address {
  id: string | null;
  createdDate?: Date;
  modifiedDate?: Date;
  createdBy: string | null;
  modifiedBy: string | null;
  extId: string | null;
  uuid: string | null;

  addresCode?: string;
  address: string | null;
  rt: string | null;
  rw: string | null;
  subDistrict: string | null;
  district: string | null;
  type: string | null;
  stayStatus: string | null;
  city: string | null;
  phone: string | null;
  country: string | null;
  employeeId: string | null;
  province: string | null;
  zipCode: string | null;
  primaryFlag: string | null;
  employeeName: string | null;
  employmentId?: string | null;
  employmentName?: string | null;
}

export enum AddressType {
  STAY = 'Stay Address',
  KTP = 'KTP Address',
  OTHERS = 'Others',
}

export enum StayStatus {
  OWN = 'Owned',
  CONTRACT = 'Contract / Kost',
  PARENTS = 'Live With Parent',
}

export enum PrimaryFlag {
  YES = 'Yes',
  NO = 'No',
}
