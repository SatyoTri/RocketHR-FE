import { Bank } from '@/components/position/company/company';
import { Employment } from '../employment';

export interface EmployeePayroll {
  id?: string;
  name?: string;
  employmentId?: string;
  accountName?: string;
  bankAccount?: string;
  bankBranch?: string;
  bankAddress?: string;
  bankLocation?: string;
  bankCity?: string;
  bankId?: string;
  startDate?: string | Date;
  endDate?: string | Date;
  bankTransferType?: bankTransferType;
  extId?: string;
  flagBpjsTk?: boolean;
  flagBpjsJp?: boolean;
  flagBpjsKesehatan?: boolean;
  taxType?: TaxType;
  taxStatus?: TaxStatus;
  npwp?: string;
  flagKppMutation?: number;
  previousPeriod?: number;
  previousNetIncome?: number;
  previousTax?: number;
  previousTaxPenalty?: number;
  previousOtherPtkp?: number;
  previousPtkp?: number;
  previousBjbt?: number;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  needSync?: boolean;
  syncDate?: string | Date;

  employment?: Employment;
  bank?: Bank;
}

export enum bankTransferType {
  Cash = 'Cash',
  Transfer = 'Transfer',
}

export enum TaxType {
  Local = 'Local',
  Agent = 'Agent',
  Expatriate = 'Expatriate',
  Foreign = 'Foreign',
  Komisaris = 'Komisaris',
  Magang = 'Magang',
}

export enum TaxStatus {
  TK = 'TK',
  T1 = 'T1',
  T2 = 'T2',
  T3 = 'T4',
  K0 = 'K0',
  K1 = 'K1',
  K2 = 'K2',
  K3 = 'K4',
  HB0 = 'HB0',
  HB1 = 'HB1',
  HB2 = 'HB2',
  HB3 = 'HB3',
}
