import type { ModuleConfig } from './types';

export const employmentModule: ModuleConfig = {
  key: 'employment',
  title: 'Employment',
  description: 'Manage employment data',
  icon: 'fas fa-users',
  basePath: '/employment',
  // permission: 'employee.employee-list.view',
  sidebar: [
    {
      label: 'Assignment',
      icon: 'fas fa-tachometer-alt',
      to: '/employment/assignment',
      permission: 'employment.assignment.view',
    },
    {
      label: 'Employment',
      icon: 'fas fa-tachometer-alt',
      to: '/employment/employment-list',
      permission: 'employment.employment.view',
    },
  ],
};
