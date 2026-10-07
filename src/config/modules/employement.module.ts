import type { ModuleConfig } from './types';

import {
  TaskList,
  Cash,
  Calendar,
  UserBadgeCheck,
  UserPlus,
  ArrowRight,
  SettingsProfiles,
} from '@iconoir/vue';

export const employmentModule: ModuleConfig = {
  key: 'employment',
  title: 'Employment',
  description: 'Manage employment data',
  icon: UserBadgeCheck,
  basePath: '/employment',
  // permission: 'employee.employee-list.view',

  sidebar: [
    {
      label: 'Assignment',
      icon: TaskList,
      to: '/employment/assignment',
      permission: 'employment.assignment.view',
    },
    {
      label: 'Employment',
      icon: UserBadgeCheck,
      to: '/employment/employment-list',
      permission: 'employment.employment.view',
    },
    {
      label: 'Severance',
      icon: UserPlus,
      to: '/employment/severances',
      permission: 'employment.severance.view',
    },
    {
      label: 'Employee Payroll',
      icon: Cash,
      to: '/employment/employee-payrolls',
      permission: 'employment.employee-payroll.view',
    },
    {
      label: 'Interface',
      icon: ArrowRight,
      to: '/employment/interfaces',
      permission: 'employment.interface.view',
    },
    {
      label: 'Employee Element',
      icon: SettingsProfiles,
      to: '/employment/employee-element',
      permission: 'employment.employee-element.view',
    },
    {
      label: 'Month To Date Header',
      icon: Calendar,
      to: '/employment/month-to-date-header',
      permission: 'employment.month-to-date-header.view',
    },
    {
      label: 'Month To Date Detail',
      icon: Calendar,
      to: '/employment/month-to-date-detail',
      permission: 'employment.month-to-date-detail.view',
    },
    {
      label: 'Year To Date Header',
      icon: Calendar,
      to: '/employment/year-to-date-header',
      permission: 'employment.year-to-date-header.view',
    },
    {
      label: 'Year To Date Detail',
      icon: Calendar,
      to: '/employment/year-to-date-detail',
      permission: 'employment.year-to-date-detail.view',
    },
  ],
};
