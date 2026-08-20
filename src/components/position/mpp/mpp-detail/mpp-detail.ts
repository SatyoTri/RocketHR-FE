import { MPP } from '../mpp';

export interface MppDetail {
  id?: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;

  mppId?: string | null;
  name: string | null;
  mppAwal?: number | null;
  mppSwitch?: number | null;
  mppAdditional?: number | null;
  mppFinal?: number | null;
  mpeMtf?: number | null;
  mpeOhc?: number | null;
  mpeFinal?: number | null;
  startDate?: string | null;
  endDate?: string | null;

  mppAvailable?: number | null;
  mppAvailableView?: number | null;
  companyOfficeName?: string | null;
  mppName?: string | null;
}
