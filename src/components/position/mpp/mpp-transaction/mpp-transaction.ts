import { MPP } from '../mpp';

export interface MppTransaction {
  id?: string;
  name?: string;
  recordType?: string;
  referenceNo?: string;
  requestDate?: string | Date;
  isTemporary?: boolean;
  effectiveDate?: string | Date;
  mppDestinationId?: string;
  mppOriginId?: string;
  mppTotal?: number;
  extId?: string;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  needSync?: boolean;
  syncDate?: string | Date;
  remark?: string;

  mppDestination?: MPP;
  mppOrigin?: MPP;
}

export enum RecordType {
  Addition = 'Additional',
  Switching = 'Switching',
}
