import type { QSelectValue } from '@/types/components/tselect';

export function mapFromEntity<T extends { id: string; name: string }>(
  item: T
): QSelectValue<T> {
  return {
    value: item.id,
    label: item.name,
    object: item,
  };
}

export function mapFromEntityFlexible<T extends Record<string, unknown>>(
  item: T,
  valueKey: keyof T = 'id',
  labelKey: keyof T = 'name'
): QSelectValue<T> {
  return {
    value: item[valueKey] as string,
    label: item[labelKey] as string,
    object: item,
  };
}

export function mapFromEntityFallback<T extends { id: string; name: string }>(
  entity: T | null,
  fallbackValue: string
): QSelectValue<T | null> {
  return entity
    ? mapFromEntity(entity)
    : {
        label: fallbackValue,
        value: fallbackValue,
        object: null,
      };
}
