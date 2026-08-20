import { Position } from '../position';
import { PositionGroup } from '../position-group/position-group';
import { WorkLocation } from '../work-location/work-location';

export interface MPP {
  id?: string;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;

  name: string | null;
  companyOfficeId: string | null;
  picPositionId: string | null;
  positionGroupId: string | null;
  type: string | null;

  companyOffice?: WorkLocation;
  picPosition?: Position;
  positionGroup?: PositionGroup;
  startDate?: string | null;
  endDate?: string | null;
}

export enum MppType {
  HO = 'HO',
  BO = 'BO',
}
