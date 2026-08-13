export interface MppDetail {
  id?: string;
  createdDate?: string | null;

  mppId: string;
  name: string;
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
  mppName: string;
}
