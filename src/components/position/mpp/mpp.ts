// Pastikan Anda meng-import interface relasi dari file yang sesuai
// import { WorkLocation } from './WorkLocation';
// import { Position } from './Position';
// import { PositionGroup } from './PositionGroup';
// import { MPPDetail } from './MPPDetail';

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
  //   picPosition?: string;
  positionGroup?: PositionGroup;
  //   mppDetail?: MPP;
}
