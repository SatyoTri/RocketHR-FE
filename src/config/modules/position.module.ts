import type { ModuleConfig } from './types';

export const positionModule: ModuleConfig = {
  key: 'position',
  title: 'Position',
  description: 'Manage Position data',
  icon: 'fas fa-users',
  basePath: '/position',
  // permission: 'employee.employee-list.view',
  sidebar: [
    {
      label: 'Master Job Title',
      icon: 'fas fa-tachometer-alt',
      to: '/position/job-title-group',
      permission: 'employee.employee-list.view',
      children: [
        {
          label: 'Job Title Group',
          icon: 'fas fa-tachometer-alt',
          to: '/position/job-title-group',
          permission: 'employee.employee-list.view',
        },
        {
          label: 'Job Title',
          icon: 'fas fa-tachometer-alt',
          to: '/position/job-title',
          permission: 'employee.employee-list.view',
        },
      ],
    },
  ],
};
