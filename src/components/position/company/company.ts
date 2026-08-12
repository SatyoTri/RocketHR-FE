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
  id?: string;
  idBackup?: number;
  accountName?: string;
  name?: string;
  companyCode?: string;
  shortName?: string;
  companyVision?: string;
  companyMission?: string;
  corporateCulture?: string;
  remark?: string;

  companyStartDate?: string;
  companyEndDate?: string;

  companyType?: string;
  businessType?: string;
  authorizedEmployee?: string;

  companyCountryId: string | null;
  companyCountry?: Country;

  companyCityId: string | null;
  companyCity?: City;

  companyAddress?: string;
  companyZipCode?: string;
  companyPhone?: string;
  companyFax?: string;
  companyEmail?: string;

  bankId: string | null;
  bank?: Bank;
  bankAccount?: string;

  taxFileNumber?: string;
  taxLocationId: string | null;
  taxLocation?: TaxLocation;

  companyLogo?: string;
  cultureLogo?: string;

  needSync?: boolean;
  syncDate?: string;
}
