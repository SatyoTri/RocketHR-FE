export interface SetDiscipline {
  id?: string;
  idBackup?: number;
  name?: string;
  disciplineLevel?: string;
  longDueDateMonth?: number;
  sequence?: number;
  remark?: string;
  syncDate?: string | Date;
  extId?: string;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
}
