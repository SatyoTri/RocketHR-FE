import { Employment } from '../employment';

export interface Severance {
  id?: string;
  name?: string;
  employmentId?: string;
  iuranDplk?: number;
  pinjamanKaryawan?: number;
  pelunasanHandphone?: number;
  pelunasanMap?: number;
  pelunasanCap?: number;
  lunasMop?: number;
  numberAgreementMap?: string;
  numberAgreementMop?: string;
  numberAgreementCap?: string;
  keterangan?: string;
  pic1?: string;
  pic2?: string;
  pic3?: string;
  extId?: string;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  needSync?: boolean;
  syncDate?: string | Date;

  employment?: Employment;
}
