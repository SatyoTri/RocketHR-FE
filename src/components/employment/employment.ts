import { Employee } from '../employee/Employee';
import { Company } from '../position/company/company';
import { AssignmentEmployeeStatus } from './assignment/assignment';

export interface Employment {
  id: string;
  createdDate?: string | null;
  createdBy?: string | null;
  modifiedDate?: string | null;
  modifiedBy?: string | null;

  employeeId: string | null;

  effectiveDate?: string | Date;
  terminationDate?: string | Date;
  terminationNotes?: string;

  officialEndDate?: string | Date;

  name: string | null;
  legalEntityId?: string | null;
  developmentProgram?: DevelopmentProgram;

  lengthOfService?: string;

  employee?: Employee;
  employeeIdEstar?: string;

  companyOsId?: string | null;
  employeeStatus?: EmployeeStatus;
  remark?: string | null;

  eligibleForHire?: boolean;

  startDateContract?: string | Date;
  endDateContract?: string | Date;
  endDateProbationDate?: string | Date;

  letterNo?: string | null;
  resignationCode?: ResignationCode;
  reasonCode?: ReasonCode;
  severanceType?: SeveranceType;

  payThruDate?: string | Date;

  pageReport?: number;
  legalEntity?: Company;
  companyOs?: Company;
}

export enum EmployeeStatus {
  PERMANENT = 'Permanent',
  CONTRACT_1 = 'Contract 1',
  CONTRACT_2 = 'Contract 2',
  PROBATION = 'Probation',
  TRAINEE = 'Trainee',
  OUT_SOURCE_HEAD_COUNT = 'Out Source Head Count',
  OUT_SOURCE_NON_HEAD_COUNT = 'Out Source Non Head Count',
  PENSION_CONTRACT = 'Pension Contract',
  COMMISSIONER = 'Commisioner',
  ASSIGNMENT_BMRI = 'Assignment BMRI',
}

export enum DevelopmentProgram {
  NO = 'NO',
  SDP = 'SDP',
  MDP = 'MDP',
  MMDP = 'MMDP',
  GMDP = 'GMDP',
  MT = 'MT',
}

export enum ResignationCode {
  MENGUNDURKAN_DIRI = 'Mengundurkan Diri',
  DIberhentikan = 'Diberhentikan',
}

export enum ReasonCode {
  PINDAH_KERJA = 'Pindah Kerja',
  MENIKAH = 'Menikah',
  MASALAH_KELUARGA = 'Masalah Keluarga',
  PENDIDIKAN = 'Pendidikan',
  LOKASI = 'Lokasi',
  PEGAWAI_MELAKUKAN_KESALAHAN = 'Pegawai melakukan kesalahan',
  PEGAWAI_SAKIT_BERKEPANJANGAN = 'Pegawai sakit berkepanjangan',
  MENINGGAL_DUNIA = 'Meninggal Dunia',
  PENSIUN = 'Pensiun',
  PEGAWAI_MELANGGAR_PKB_PK_PP = 'Pegawai melanggar PKB/PK/PP',
  PEGAWAI_MELAKUKAN_TINDAK_PIDANA = 'Pegawai melakukan tindak pidana & ditahan yang berwajib',
  MANGKIR = 'Mangkir',
  PERJANJIAN_BERSAMA = 'Perjanjian Bersama',
  BERAKHIR_KONTRAK = 'Berakhir Kontrak',
  WIRASWASTA = 'Wiraswasta',
  KONDISI_KESEHATAN = 'Kondisi Kesehatan',
}

export enum SeveranceType {
  PMTK_1_PLUS_PMK_PLUS_UPH = '1PMTK + PMK + UPH',
  PMTK_2_PLUS_PMK_PLUS_UPH = '2PMTK + PMK + UPH',
  UP_PLUS_UPH_PLUS_ADJUSTMENT = 'UP + UPH + Adjustment',
}

export const reasonCodeByResignationCode: Record<
  ResignationCode,
  ReasonCode[]
> = {
  [ResignationCode.MENGUNDURKAN_DIRI]: [
    ReasonCode.PINDAH_KERJA,
    ReasonCode.MENIKAH,
    ReasonCode.MASALAH_KELUARGA,
    ReasonCode.PENDIDIKAN,
    ReasonCode.LOKASI,
    ReasonCode.WIRASWASTA,
  ],

  [ResignationCode.DIberhentikan]: [
    ReasonCode.PEGAWAI_MELAKUKAN_KESALAHAN,
    ReasonCode.PEGAWAI_SAKIT_BERKEPANJANGAN,
    ReasonCode.MENINGGAL_DUNIA,
    ReasonCode.PENSIUN,
    ReasonCode.PEGAWAI_MELANGGAR_PKB_PK_PP,
    ReasonCode.PEGAWAI_MELAKUKAN_TINDAK_PIDANA,
    ReasonCode.MANGKIR,
    ReasonCode.PERJANJIAN_BERSAMA,
    ReasonCode.BERAKHIR_KONTRAK,
    ReasonCode.KONDISI_KESEHATAN,
  ],
};
