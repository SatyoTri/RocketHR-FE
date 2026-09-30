// Gunakan untuk API yang tidak pakai pagination (seperti getById, atau search ini)
export interface DataResponse<T> {
  statusCode: number;
  status: string;
  message: string;
  data: T; // <-- Langsung T, bukan PageDto<T>
}

export interface GlobalSearchResultItem {
  id: string;
  employeeNo?: string;
  name?: string; // dari tabel employee
  employeeName?: string; // dari tabel employment
  email?: string;
  employeeStatus?: string;
  letterNo?: string;
  startDate?: string;
}

export interface GlobalSearchSection {
  type: string;
  label: string;
  count: number;
  hasMore: boolean;
  data: GlobalSearchResultItem[];
}

export interface GlobalSearchResponseDto {
  keyword: string;
  total: number;
  results: GlobalSearchSection[];
}
