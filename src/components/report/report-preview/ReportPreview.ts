export interface ReportQueryField {
  /**
   * Stable metadata ID.
   *
   * Example:
   * HAEmployee.fullName
   * HAEmployee.department.name
   */
  fieldId: string;

  /**
   * JPA field path.
   *
   * Example:
   * fullName
   * department.name
   */
  path: string;

  /**
   * Label yang digunakan sebagai alias/header.
   */
  alias: string;

  /**
   * Java data type.
   */
  dataType: string;

  /**
   * field atau relation.
   */
  source: 'field' | 'relation';

  /**
   * Relation metadata.
   * Null jika field berasal dari root entity.
   */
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
  /**
   * Root datasource/entity.
   *
   * Example:
   * HAEmployee
   */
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
