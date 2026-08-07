export interface TaxLocation {
  id: string;
  name: string;
  taxLocation: string;
  taxLocationTaxNo: string;
  noKpp: string;
  taxLocationKlu: string;
  taxAuthorize: string;
  employmentId: string;
  taxLocationAuthorizeEmployeeNpwp: string;
  taxLocationAddress: string;
  countryId: string | null;
  stateId: string | null;
  cityId: string | null;
  zipCode: string;
  phone: string;
  locationFax: string;

  countryName?: string;
  stateName?: string;
  cityName?: string;
  employmentName?: string;
}
