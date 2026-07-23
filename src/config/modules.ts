export interface ModuleMenuItem {
  label: string;
  icon: string;
  to: string;
  permission: string;
}

export interface ModuleConfig {
  key: string; // unique key, matches route meta.moduleKey
  title: string; // displayed in menu card & navbar
  description: string; // displayed in menu card
  icon: string; // font-awesome class for menu card
  basePath: string; // e.g. '/employee'
  sidebar: ModuleMenuItem[];
  permission?: string;
}

export const MODULE_CONFIG: ModuleConfig[] = [
  {
    key: 'employee',
    title: 'Employee',
    description: 'Manage employee data',
    icon: 'fas fa-users',
    basePath: '/employee',
    permission: 'employee.employee-list.view',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/employee/dashboard',
        permission: 'employee.employee-list.view',
      },
      {
        label: 'Employee List',
        icon: 'fas fa-list',
        to: '/employee/list',
        permission: 'employee.employee-list.view',
      },
    ],
  },
  {
    key: 'settings',
    title: 'Settings',
    description: 'Role Based Access Control',
    icon: 'fas fa-cog',
    basePath: '/settings',
    permission: 'settings.role-list.view',
    sidebar: [
      {
        label: 'Role',
        icon: 'fas fa-user-tag',
        to: '/settings/role',
        permission: 'settings.role-list.view',
      },
      {
        label: 'User Role',
        icon: 'fas fa-user-shield',
        to: '/settings/user-role/',
        permission: 'settings.user-role-list.view',
      },
    ],
  },
];

export function getModuleByKey(key: string): ModuleConfig | undefined {
  return MODULE_CONFIG.find((m) => m.key === key);
}

import { useUserStore } from '@/stores/user/user-store';

export function getAccessibleModules(): ModuleConfig[] {
  const userStore = useUserStore();

  return MODULE_CONFIG.map((module) => {
    const accessibleSidebar = module.sidebar.filter((menu) => {
      if (!menu.permission) {
        return true;
      }

      return userStore.hasPermission(menu.permission);
    });

    return {
      ...module,
      sidebar: accessibleSidebar,
    };
  }).filter((module) => {
    if (module.permission) {
      return userStore.hasPermission(module.permission);
    }

    return module.sidebar.length > 0;
  });
}
