import { AttendanceGroup } from '../attendance-group/attendance-group';
import { BranchClass } from '../branch-class/branch-class';
import { City, Country, State, TaxLocation } from '../company/company';
import { GroupLocation } from '../group-location/group-location';
import { Regional } from '../regional/regional';

export interface WorkLocation {
  id?: string;
  createdDate?: string;
  name: string;
  regionalId: string | null;
  lat?: number;
  lng?: number;
  type?: string;
  tolleranceInMeter?: number;
  timezone?: number;
  companyOfficeId: string | null;
  attendanceGroupId: string | null;
  companyOfficeFlag?: boolean;
  isActive?: boolean;
  branchClassId: string | null;
  taxLocationId: string | null;
  description?: string;
  groupLocationId: string;
  groupLocation?: GroupLocation;
  astekBaseWage?: string;
  isCompanyOffice: boolean;
  isNotVisible?: boolean;
  address?: string;
  stateId: string;
  countryId: string;
  cityId: string;
  district: string;
  subDistrict?: string;
  phone?: string;
  email?: string;
  fax?: string;
  regional?: Regional;
  companyOffice?: WorkLocation;
  attendanceGroup?: AttendanceGroup;
  branchClass?: BranchClass;
  taxLocation?: TaxLocation;
  state?: State;
  country?: Country;
  city?: City;
  modifiedDate?: string;
  branchId?: string;
  zipCode: string;
}

export enum TypeLocation {
  FLEET = 'Fleet',
  BO = 'Branch',
  HO = 'HO',
  POOL = 'Pool',
  SATELITE = 'Satelite',
  REGIONAL = 'Regional',
  POS = 'POS',
}
