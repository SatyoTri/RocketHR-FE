export interface EntityColumn {
  columnName: string;
  dataType: string;
  label: string;
}

export interface EntityRelation {
  columnName: string;
  referencedTableName: string;
  referencedColumnName: string | null;
  label: string;
  referencedTableColumns: EntityColumn[] | null;
}

export interface EntityMetadata {
  tableName: string;
  label: string;
  columns: EntityColumn[];
  relations: EntityRelation[];
}

export interface EntityMetadataResponse {
  statusCode: number;
  status: string;
  message: string;
  data: EntityMetadata;
}

export interface ReportField {
  id: string;

  // entity utama / relation
  source: 'column' | 'relation';

  tableName: string;

  // kalau field berasal dari relation
  relation?: string;

  columnName: string;
  label: string;
  dataType: string;
}
