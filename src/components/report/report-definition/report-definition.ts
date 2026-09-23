interface ReportDefinitionDto {
  id?: string;
  reportId?: string;
  version?: string;
  definitionJson: string;
  needSync?: boolean;
  report?: Report;
}
