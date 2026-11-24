export interface TableColumn<T = any> {
  key: keyof T | string;
  label: string;
  width?: string;
  sortable?: boolean;
  field?: (row: T) => any;

  onClick?: (row: T) => void;
  redirect?: {
    routeName: string;
    params: keyof T | string | ((row: T) => Record<string, any>);
  };
  truncate?: boolean;
  maxLines?: number;
  showTooltip?: boolean;
}

export interface PageDto<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
  pagination?: PaginationDto;
}

export interface PaginationDto {
  sortBy: string;
  descending: boolean;
  page: number;
  rowsPerPage: number;
}

export interface TableRequestDto {
  pagination: PaginationDto;
  filter?: string;
  params?: URLSearchParams;
  appFilter?: Record<string, string | string[] | undefined>;
}

export interface ApiResponse<T> {
  statusCode: number;
  status: string;
  message: string;
  data: PageDto<T>;
}

export type PaginationResponse<T> = PageDto<T>;
