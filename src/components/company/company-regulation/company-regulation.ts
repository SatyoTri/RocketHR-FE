import { SetDiscipline } from '../setdiscipline/set-discipline';

export interface CompanyRegulation {
  id?: string;
  idBackup?: number;
  name?: string;
  companyRegulation?: string;
  pasal?: string;
  ayat?: string;
  huruf?: string;
  poin?: string;
  companyRegulationDescription?: string;
  syncDate?: string | Date;
  disciplineId?: string;
  startDate?: string;
  endDate?: string;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;

  discipline?: SetDiscipline;
}
