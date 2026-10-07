import type { ModuleConfig } from './types';

import { Building, TaskList, ClipboardCheck, Dashboard } from '@iconoir/vue';

export const companyModule: ModuleConfig = {
  key: 'company',
  title: 'Company',
  description: 'Manage Company Data',
  icon: Building,
  basePath: '/company',

  sidebar: [
    {
      label: 'Set Discipline',
      icon: TaskList,
      to: '/company/set-discipline',
      permission: 'company.set-discipline.view',
    },
    {
      label: 'Company Regulation',
      icon: ClipboardCheck,
      to: '/company/company-regulation',
      permission: 'company.company-regulation.view',
    },
    {
      label: 'Discipline',
      icon: TaskList,
      to: '/company/employee-discipline',
      permission: 'company.employee-discipline.view',
    },
  ],
};
