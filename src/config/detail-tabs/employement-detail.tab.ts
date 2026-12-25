import type { DetailTabsConfig } from './types';

export const employmentDetailTabs: DetailTabsConfig = {
  key: 'employment',
  title: 'Employment',
  backRoute: '/employment/employment-list',

  routeNames: {
    detail: 'employment-detail',
    edit: 'employment-edit',
    create: 'employment-create',
  },

  tabs: [
    {
      id: 'employmentDetail',
      label: 'Employment Detail',
      route: 'employment-detail',
      permission: 'employment.employment.view',
    },
    {
      id: 'assignment',
      label: 'Assignment',
      route: 'employment-assignment',
      permission: 'employment.assignment.view',
    },
    {
      id: 'employeePayroll',
      label: 'Employee Payroll',
      route: 'employment-employee-payroll',
      permission: 'employment.employee-payroll.view',
    },
    {
      id: 'ytdh',
      label: 'Year To Date Header',
      route: 'employment-year-to-date-header',
      permission: 'employment.year-to-date-header.view',
    },
    {
      id: 'mtdh',
      label: 'Month To Date Header',
      route: 'employment-month-to-date-header',
      permission: 'employment.month-to-date-header.view',
    },
    {
      id: 'employeElement',
      label: 'Employee Element',
      route: 'employment-employee-element',
      permission: 'employment.employee-element.view',
    },
    {
      id: 'interface',
      label: 'Interface',
      route: 'employment-interface',
      permission: 'employment.interface.view',
    },
    {
      id: 'severance',
      label: 'Severance',
      route: 'employment-severance',
      permission: 'employment.severance.view',
    },
    {
      id: 'discipline',
      label: 'Disciplines',
      route: 'employment-discipline',
      permission: 'company.employee-discipline.view',
    },
  ],
};
