import type { ModuleConfig } from './types';

export const employmentModule: ModuleConfig = {
  key: 'employement',
  title: 'Employment',
  description: 'Manage employeent data',
  icon: 'fas fa-users',
  basePath: '/employment',
  // permission: 'employee.employee-list.view',
  sidebar: [
    {
      label: 'Dashboard',
      icon: 'fas fa-tachometer-alt',
      to: '/employee/dashboard',
      permission: 'employee.employee-list.view',
    },
  ],
};
