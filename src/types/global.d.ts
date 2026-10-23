export interface GlobalSearchResultItem {
  id: string;
  employeeNo?: string;
  name?: string;
  email?: string;
  employeeStatus?: string;
  letterNo?: string;
  startDate?: string;
}

export interface GlobalSearchSection {
  type: string;
  label?: string;
  title: string;
  count: number;
  hasMore: boolean;
  data: GlobalSearchResultItem[];
}

export interface GlobalSearchResponseDto {
  keyword: string;
  total: number;
  results: GlobalSearchSection[];
}
