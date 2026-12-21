export interface NameCodeItem {
  name?: string | null;
  code?: string | null;
  organizationCode?: string | null;
}

export const formatNameCodeLabel = (
  name?: string | null,
  code?: string | null
): string => {
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanCode = typeof code === 'string' ? code.trim() : '';

  if (cleanName && cleanCode) {
    return `${cleanName} - ${cleanCode}`;
  }

  return cleanName || cleanCode;
};

export const formatPositionLabel = (item?: NameCodeItem | null): string =>
  formatNameCodeLabel(item?.name, item?.code);

export const formatOrganizationLabel = (item?: NameCodeItem | null): string =>
  formatNameCodeLabel(item?.name, item?.organizationCode ?? item?.code);

const normalizeUrlPath = (url?: string | null): string => {
  if (!url) return '';
  return url.split('?')[0].replace(/\/+$/, '').toLowerCase();
};

export const resolveDefaultDropdownLabel = (
  url: string | null | undefined,
  labelKey: string,
  item: Record<string, any> | null | undefined
): string | undefined => {
  if (!item || labelKey !== 'name') return undefined;

  const normalizedPath = normalizeUrlPath(url);
  if (normalizedPath === '/api/hcadmin/positions') {
    return formatPositionLabel(item);
  }
  if (normalizedPath === '/api/hcadmin/organizations') {
    return formatOrganizationLabel(item);
  }

  return undefined;
};
