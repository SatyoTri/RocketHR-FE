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
      icon: 'fas fa-tasks',
      to: '/employment/assignment',
      permission: 'employment.assignment.view',
    },
    {
      label: 'Employment',
      icon: 'fas fa-user-tie',
      to: '/employment/employment-list',
      permission: 'employment.employment.view',
    },
    {
      label: 'Severance',
      icon: 'fas fa-user-minus',
      to: '/employment/severances',
      permission: 'employment.severance.view',
    },
    {
      label: 'Employee Payroll',
      icon: 'fas fa-money-check-alt',
      to: '/employment/employee-payrolls',
      permission: 'employment.employee-payroll.view',
    },
    {
      label: 'Interface',
      icon: 'fas fa-exchange-alt',
      to: '/employment/interfaces',
      permission: 'employment.interface.view',
    },
    {
      label: 'Employee Element',
      icon: 'fas fa-user-cog',
      to: '/employment/employee-element',
      permission: 'employment.employee-element.view',
    },
    {
      label: 'Month To Date Header',
      icon: 'fas fa-calendar-alt',
      to: '/employment/month-to-date-header',
      permission: 'employment.month-to-date-header.view',
    },
    {
      label: 'Month To Date Detail',
      icon: 'fas fa-calendar-alt',
      to: '/employment/month-to-date-detail',
      permission: 'employment.month-to-date-detail.view',
    },
    {
      label: 'Year To Date Header',
      icon: 'fas fa-calendar-alt',
      to: '/employment/year-to-date-header',
      permission: 'employment.year-to-date-header.view',
    },
    {
      label: 'Year To Date Detail',
      icon: 'fas fa-calendar-alt',
      to: '/employment/year-to-date-detail',
      permission: 'employment.year-to-date-detail.view',
    },
  ],
};
