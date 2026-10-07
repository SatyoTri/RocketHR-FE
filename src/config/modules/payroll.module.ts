import { ModuleConfig } from './types';

import {
  Cash,
  Calendar,
  Bank,
  Puzzle,
  GitBranch,
  Box,
  Package,
  HandCash,
  Page,
  LayoutLeft,
  StatsUpSquare,
  ArTag,
  AlignTopBox,
} from '@iconoir/vue';

export const payrollModule: ModuleConfig = {
  key: 'payroll',
  title: 'Payroll',
  description: 'Process Payroll Data',
  icon: Cash,
  basePath: '/payroll',

  sidebar: [
    {
      label: 'Payroll Period',
      icon: Calendar,
      to: '/payroll/payroll-period',
      permission: 'payroll.payroll-period.view',
    },
    {
      label: 'Grade',
      icon: LayoutLeft,
      to: '/payroll/grade',
      permission: 'payroll.grade.view',
    },
    {
      label: 'Bank',
      icon: Bank,
      to: '/payroll/bank',
      permission: 'payroll.bank.view',
    },
    {
      label: 'Payroll Element',
      icon: Puzzle,
      to: '/payroll/payroll-element',
      permission: 'payroll.element.view',
    },
    {
      label: 'Budget MTD Coa',
      icon: StatsUpSquare,
      to: '/payroll/budget-mtd-coa',
      permission: 'payroll.budget-mtd-coa.view',
    },
    {
      label: 'Budget MTD Branch',
      icon: GitBranch,
      to: '/payroll/budget-mtd-branch',
      permission: 'payroll.budget-mtd-branch.view',
    },
    {
      label: 'Element Value Code',
      icon: ArTag,
      to: '/payroll/element-value-code',
      permission: 'payroll.element-value-code.view',
    },
    {
      label: 'Package',
      icon: Box,
      to: '/payroll/package-header',

      children: [
        {
          label: 'Package Header',
          icon: AlignTopBox,
          to: '/payroll/package-header',
          permission: 'payroll.package-header.view',
        },
        {
          label: 'Package',
          icon: Package,
          to: '/payroll/package',
          permission: 'payroll.package.view',
        },
        {
          label: 'Package Payment Salary',
          icon: HandCash,
          to: '/payroll/package-payment-salary',
          permission: 'payroll.package-payment-salary.view',
        },
        {
          label: 'Payment Package',
          icon: Page,
          to: '/payroll/payment-package',
          permission: 'payroll.payment-package.view',
        },
      ],
    },
  ],
};
