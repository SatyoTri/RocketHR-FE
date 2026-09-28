export interface ReportQueryField {
  fieldId: string;
  path: string;
  alias: string;
  dataType: string;
  source: 'field' | 'relation';
  reportId?: string;
  relation: {
    id: string;
    path: string;
    targetEntity: string;
  } | null;
}

export interface ReportFilterCondition {
  fieldId?: string;
  path?: string;
  operator?: string;
  value?: unknown;
}

export interface ReportQueryPayload {
  dataSourceId: string;
  fields: ReportQueryField[];
  filters: {
    logicalOperator: 'AND' | 'OR';
    conditions: ReportFilterCondition[];
  };

  sorts: Array<{
    fieldId: string;
    path: string;
    direction: 'ASC' | 'DESC';
  }>;

  pagination: {
    page: number;
    size: number;
  };
}

export interface BackendResponse<T> {
  statusCode: number;
  status: string;
  message: string;
  data: T;
}

export interface ReportSort {
  fieldId: string;
  path: string;
  direction: 'ASC' | 'DESC';
}
