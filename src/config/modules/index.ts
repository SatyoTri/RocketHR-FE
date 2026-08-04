import type { ModuleConfig, ModuleMenuItem } from './types';
import { usePermission } from '@/composables/permission';

import { employeeModule } from './employee.module';
import { settingsModule } from './settings.module';
import { employmentModule } from './employement.module';
import { positionModule } from './position.module';

export type { ModuleConfig, ModuleMenuItem };

const MODULE_REGISTRY: ModuleConfig[] = [
  employeeModule,
  settingsModule,
  employmentModule,
  positionModule,
  // tambahkan module baru di sini ↓
];

export function getAllModules(): ModuleConfig[] {
  return MODULE_REGISTRY;
}

export function getModuleByKey(key: string): ModuleConfig | undefined {
  return MODULE_REGISTRY.find((m) => m.key === key);
}

export function getAccessibleModules(): ModuleConfig[] {
  const { hasPermission } = usePermission();

  return MODULE_REGISTRY.map((module) => ({
    ...module,
    sidebar: module.sidebar.filter(
      (item) => !item.permission || hasPermission(item.permission)
    ),
  })).filter((module) => module.sidebar.length > 0);
}
