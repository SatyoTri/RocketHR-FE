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
    },
    {
      id: 'assignment',
      label: 'Assigment',
      route: 'employment-assignment',
    },
    {
      id: 'employeePayroll',
      label: 'Employee Payroll',
      route: 'employment-employee-payroll',
    },
    {
      id: 'ytdh',
      label: 'Year To Date Header',
      route: 'employment-year-to-date-header',
    },
    {
      id: 'mtdh',
      label: 'Month To Date Header',
      route: 'employment-month-to-date-header',
    },
    {
      id: 'employeElement',
      label: 'Employee Elemeent',
      route: 'employment-employee-element',
    },
    {
      id: 'interface',
      label: 'Interface',
      route: 'employment-interface',
    },
    {
      id: 'severance',
      label: 'Severance',
      route: 'employment-severance',
    },
    {
      id: 'discipline',
      label: 'Disciplines',
      route: 'employment-discipline',
    },
  ],
};
