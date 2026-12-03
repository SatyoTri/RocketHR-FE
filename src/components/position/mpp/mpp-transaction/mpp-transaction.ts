import { MPP } from '../mpp';

export interface MppTransaction {
  id?: string;
  name?: string;
  uuid?: string;
  requestNo?: string;
  requestDate?: string | Date;
  remark?: string;
  requestEmploymentId?: string;
  requestType?: string;
  effectiveDate?: string | Date;

  mppIdDest?: string;
  mppAwal?: number;
  mppSwitch?: number;
  mppAdditional?: number;
  mppFinal?: number;
  mpeFinal?: number;
  startDate?: string | Date;
  endDate?: string | Date;

  mppIdSource?: string;
  mppAwalSource?: number;
  mppSwitchSource?: number;
  mppAdditionalSource?: number;
  mppFinalSource?: number;
  mpeFinalSource?: number;

  mppAddChanges?: number;
  startDateSource?: string | Date;
  endDateSource?: string | Date;

  extId?: string;
  needSync?: boolean;
  syncDate?: string | Date;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;

  mppSource?: MPP;
  mppDest?: MPP;
}

export enum RecordType {
  Addition = 'Additional',
  Switching = 'Switching',
}
