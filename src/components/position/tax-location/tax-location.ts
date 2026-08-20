export interface TaxLocation {
  id: string | null;
  name: string | null;
  taxLocation: string | null;
  taxLocationTaxNo: string | null;
  noKpp: string | null;
  taxLocationKlu: string | null;
  taxAuthorize: string | null;
  employmentId: string | null;
  taxLocationAuthorizeEmployeeNpwp: string | null;
  taxLocationAddress: string | null;
  countryId: string | null;
  stateId: string | null;
  cityId: string | null;
  zipCode: string | null;
  phone: string | null;
  locationFax: string | null;

  countryName?: string | null;
  stateName?: string | null;
  cityName?: string | null;
  employmentName?: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;
}
