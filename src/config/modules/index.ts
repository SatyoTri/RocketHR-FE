import type { ModuleConfig, ModuleMenuItem } from './types';
import { usePermission } from '@/composables/permission';

import { employeeModule } from './employee.module';
import { settingsModule } from './settings.module';
import { employmentModule } from './employement.module';
import { positionModule } from './position.module';
import { payrollModule } from './payroll.module';
import { companyModule } from './company.module';
import { reportRoutes } from '@/router/module/report/report';
import { reportModule } from './report.module';

export type { ModuleConfig, ModuleMenuItem };

const MODULE_REGISTRY: ModuleConfig[] = [
  employeeModule,
  settingsModule,
  employmentModule,
  positionModule,
  payrollModule,
  companyModule,
  reportModule,
  // add new module here ↓
];

export function getAllModules(): ModuleConfig[] {
  return MODULE_REGISTRY;
}

export function getModuleByKey(key: string): ModuleConfig | undefined {
  return MODULE_REGISTRY.find((m) => m.key === key);
}

function filterMenu(
  menus: ModuleMenuItem[],
  hasPermission: (permission: string) => boolean
): ModuleMenuItem[] {
  return menus.reduce<ModuleMenuItem[]>((result, menu) => {
    const current = { ...menu };

    if (current.children?.length) {
      current.children = filterMenu(current.children, hasPermission);

      if (current.children.length > 0) {
        result.push(current);
      }

      return result;
    }

    if (!current.permission || hasPermission(current.permission)) {
      result.push(current);
    }

    return result;
  }, []);
}

export function getAccessibleModules(): ModuleConfig[] {
  const { hasPermission } = usePermission();

  return MODULE_REGISTRY.map((module) => ({
    ...module,
    sidebar: filterMenu(module.sidebar, hasPermission),
  })).filter((module) => module.sidebar.length > 0);
}
