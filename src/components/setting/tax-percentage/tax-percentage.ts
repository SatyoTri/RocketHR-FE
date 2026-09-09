import { HASettingDTO } from '../setting';

export interface TaxPercentage {
  id?: string;
  idBackup?: number;
  name?: string;
  lowerLimitValue?: number;
  upperLimitValue?: number;
  percentage?: number;
  taxYear?: string;
  taxSequentNo?: string;
  taxArticle?: string;
  settingId?: string;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;

  setting?: HASettingDTO;
}
