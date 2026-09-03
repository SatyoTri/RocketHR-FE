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
    {
      label: 'Severance',
      icon: 'fas fa-tachometer-alt',
      to: '/employment/severances',
      permission: 'employment.severance.view',
    },
    {
      label: 'Employee Payroll',
      icon: 'fas fa-tachometer-alt',
      to: '/employment/employee-payrolls',
      permission: 'employment.employee-payroll.view',
    },
    {
      label: 'Interface',
      icon: 'fas fa-tachometer-alt',
      to: '/employment/interfaces',
      permission: 'employment.interface.view',
    },
    {
      label: 'Employee Element',
      icon: 'fas fa-tachometer-alt',
      to: '/employment/employee-element',
      permission: 'employment.employee-element.view',
    },
  ],
};
