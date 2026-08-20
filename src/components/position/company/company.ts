export interface State {
  id: string;
  name: string;
}

export interface Country {
  id: string;
  name?: string;
}

export interface City {
  id: string;
  name?: string;
}

export interface Bank {
  id: string;
  name?: string;
}

export interface TaxLocation {
  id: string;
  name?: string;
}

export interface Company {
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;
  id?: string | null;
  idBackup?: number;
  accountName?: string | null;
  name?: string | null;
  companyCode?: string | null;
  shortName?: string | null;
  companyVision?: string | null;
  companyMission?: string | null;
  corporateCulture?: string | null;
  remark?: string | null;

  companyStartDate?: string | null;
  companyEndDate?: string | null;

  companyType?: string | null;
  businessType?: string | null;
  authorizedEmployee?: string | null;

  companyCountryId: string | null;
  companyCountry?: Country;

  companyCityId: string | null;
  companyCity?: City;

  companyAddress?: string | null;
  companyZipCode?: string | null;
  companyPhone?: string | null;
  companyFax?: string | null;
  companyEmail?: string | null;

  bankId: string | null;
  bank?: Bank;
  bankAccount?: string | null;

  taxFileNumber?: string | null;
  taxLocationId: string | null;
  taxLocation?: TaxLocation;

  companyLogo?: string | null;
  cultureLogo?: string | null;

  needSync?: boolean;
  syncDate?: string | null;
}
