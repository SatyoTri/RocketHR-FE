export type EntityFieldType = 'FIELD' | 'RELATION_FIELD';

export interface EntityField {
  id: string;
  path: string;
  label: string;
  dataType: string;
  type: EntityFieldType;
}

export interface EntityRelation {
  id: string;
  path: string;
  label: string;
  type: 'RELATION';
  targetEntity: string;

  fields: EntityField[];
}

export interface EntityInfo {
  name: string;
  label: string;
}

export interface EntityMetadata {
  entity: EntityInfo;
  fields: EntityField[];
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
  source: 'field' | 'relation';
  entityName: string;
  fieldId: string;
  path: string;
  label: string;
  dataType: string;
  type: EntityFieldType;
  relationId?: string;
  relationPath?: string;
  targetEntity?: string;
}
