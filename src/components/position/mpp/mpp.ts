import { Position } from '../position';
import { PositionGroup } from '../position-group/position-group';
import { WorkLocation } from '../work-location/work-location';

export interface MPP {
  id: string;
  createdDate?: string;

  name: string;
  companyOfficeId: string;
  picPositionId: string;
  positionGroupId: string;
  type: string;

  companyOffice?: WorkLocation;
  picPosition?: Position;
  positionGroup?: PositionGroup;
  startDate?: string;
  endDate?: string;
  //   mppDetail?: MPP;
}

export enum MppType {
  HO = 'HO',
  BO = 'BO',
}
