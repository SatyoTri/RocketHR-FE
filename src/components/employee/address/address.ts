export interface Address {
  id: string;
  createdDate?: Date;
  modifiedDate?: Date;
  createdBy: string;
  modifiedBy: string;
  extId: string;
  uuid: string;

  address: string;
  type: string;
  stayStatus: string;
  city: string;
  phone: string;
  country: string;
  employeeId: string;
  province: string;
  zipCode: string;
  primaryFlag: string;
  employeeName: string;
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
