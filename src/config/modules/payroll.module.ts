import { ModuleConfig } from './types';

export const payrollModule: ModuleConfig = {
  key: 'payroll',
  title: 'Payroll',
  description: 'Process Payroll Data',
  icon: 'fas fa-users',
  basePath: '/payroll',
  sidebar: [
    {
      label: 'Payroll Period',
      icon: 'fas fa-tachometer-alt',
      to: '/payroll/payroll-period',
      permission: 'payroll.payroll-period.view',
    },
    {
      label: 'Grade',
      icon: 'fas fa-tachometer-alt',
      to: '/payroll/grade',
      permission: 'payroll.grade.view',
    },
    {
      label: 'Bank',
      icon: 'fas fa-tachometer-alt',
      to: '/payroll/bank',
      permission: 'payroll.bank.view',
    },
    {
      label: 'Payroll Element',
      icon: 'fas fa-tachometer-alt',
      to: '/payroll/payroll-element',
      permission: 'payroll.element.view',
    },
    {
      label: 'Budget MTD Coa',
      icon: 'fas fa-tachometer-alt',
      to: '/payroll/budget-mtd-coa',
      permission: 'payroll.budget-mtd-coa.view',
    },
    {
      label: 'Budget MTD Branch',
      icon: 'fas fa-tachometer-alt',
      to: '/payroll/budget-mtd-branch',
      permission: 'payroll.budget-mtd-branch.view',
    },
    {
      label: 'Element Value Code',
      icon: 'fas fa-tachometer-alt',
      to: '/payroll/element-value-code',
      permission: 'payroll.element-value-code.view',
    },
    {
      label: 'Package',
      icon: 'fas fa-tachometer-alt',
      to: '/payroll/package-header',
      children: [
        {
          label: 'Package Header',
          icon: 'fas fa-tachometer-alt',
          to: '/payroll/package-header',
          permission: 'payroll.package-header.view',
        },
        {
          label: 'Package',
          icon: 'fas fa-tachometer-alt',
          to: '/payroll/package',
          permission: 'payroll.package.view',
        },
        {
          label: 'Package Payment Salary',
          icon: 'fas fa-tachometer-alt',
          to: '/payroll/package-payment-salary',
          permission: 'payroll.package-payment-salary.view',
        },
        {
          label: 'Payment Package',
          icon: 'fas fa-tachometer-alt',
          to: '/payroll/payment-package',
          permission: 'payroll.payment-package.view',
        },
      ],
    },
  ],
};
