import { AttendanceGroup } from '../attendance-group/attendance-group';
import { BranchClass } from '../branch-class/branch-class';
import { City, Country, State, TaxLocation } from '../company/company';
import { GroupLocation } from '../group-location/group-location';
import { Regional } from '../regional/regional';

export interface WorkLocation {
  id?: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;

  name: string | null;
  regionalId: string | null;
  lat?: number;
  lng?: number;
  type?: string | null;
  tolleranceInMeter?: number;
  timezone?: number;
  companyOfficeId: string | null;
  attendanceGroupId: string | null;
  companyOfficeFlag?: boolean;
  isActive?: boolean;
  branchClassId: string | null;
  taxLocationId: string | null;
  description?: string | null;
  groupLocationId: string | null;
  groupLocation?: GroupLocation;
  astekBaseWage?: string | null;
  isCompanyOffice: boolean;
  isNotVisible?: boolean;
  address?: string | null;
  stateId: string | null;
  countryId: string | null;
  cityId: string | null;
  district: string | null;
  subDistrict?: string | null;
  phone?: string | null;
  email?: string | null;
  fax?: string | null;
  regional?: Regional;
  companyOffice?: WorkLocation;
  attendanceGroup?: AttendanceGroup;
  branchClass?: BranchClass;
  branchClassEntity?: BranchClass;
  taxLocation?: TaxLocation;
  state?: State;
  country?: Country;
  city?: City;
  modifiedDate?: string | null;
  branchId?: string | null;
  zipCode: string | null;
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
