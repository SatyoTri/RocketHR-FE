import { Employment } from '@/components/employment/employment';
import { SetDiscipline } from '../setdiscipline/set-discipline';
import { CompanyRegulation } from '../company-regulation/company-regulation';

export interface EmployeeDiscipline {
  id?: string;
  idBackup?: number;
  employmentIdBackup?: number;
  disciplineIdBackup?: number;
  inputDate?: string | Date;
  startDate?: string | Date;
  endDate?: string | Date;
  violationType?: string;
  syncDate?: string | Date;
  extId?: string;
  employmentIdRequestorBackup?: number;
  companyRegulationType1Backup?: number;
  companyRegulationType2Backup?: number;
  companyRegulationType3Backup?: number;
  companyRegulationType4Backup?: number;
  companyRegulationType5Backup?: number;
  letterNo?: string;
  validationDate?: string | Date;
  validateBy?: string;
  isDeleted?: boolean;
  companyRegulationType3?: string;
  employmentId?: string;
  companyRegulationType2?: string;
  companyRegulationType1?: string;
  companyRegulationType5?: string;
  companyRegulationType4?: string;
  employmentIdRequestor?: string;
  disciplineId?: string;
  isActive?: boolean;
  disciplineCategory?: string;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;

  employment?: Employment;
  employmentRequestor?: Employment;
  discipline?: SetDiscipline;

  companyRegulation1?: CompanyRegulation;
  companyRegulation2?: CompanyRegulation;
  companyRegulation3?: CompanyRegulation;
  companyRegulation4?: CompanyRegulation;
  companyRegulation5?: CompanyRegulation;
  validateByEmployment?: Employment;
}

export enum DiscplineCategory {
  None = 'None',
  Non_Productivity = 'None Productivity',
  Productivity = 'Productivity',
}
