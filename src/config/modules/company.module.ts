import type { ModuleConfig } from './types';

export const companyModule: ModuleConfig = {
  key: 'company',
  title: 'Company',
  description: 'Manage Company Data',
  icon: 'fas fa-users',
  basePath: '/company',
  // permission: 'employee.employee-list.view',
  sidebar: [
    {
      label: 'Set Discipline',
      icon: 'fas fa-tasks',
      to: '/company/set-discipline',
      permission: 'company.set-discipline.view',
    },
  ],
};
