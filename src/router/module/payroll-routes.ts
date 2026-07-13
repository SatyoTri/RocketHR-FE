import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

import PayrollDashboardPage from '@/pages/Payroll/DashboardPage.vue';
import PayrollSalaryPage from '@/pages/Payroll/SalaryPage.vue';
import PayrollAllowancesPage from '@/pages/Payroll/AllowancesPage.vue';
import PayrollDeductionsPage from '@/pages/Payroll/DeductionsPage.vue';
import PayrollPayslipPage from '@/pages/Payroll/PayslipPage.vue';

const payrollRoutes: RouteRecordRaw[] = [
  {
    path: '/payroll',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'payroll' },
    children: [
      { path: '', redirect: '/payroll/dashboard' },
      {
        name: 'payroll-dashboard',
        path: 'dashboard',
        component: PayrollDashboardPage,
        meta: { ...adminPrivateMeta, moduleKey: 'payroll' },
      },
      {
        name: 'payroll-salary',
        path: 'salary',
        component: PayrollSalaryPage,
        meta: { ...adminPrivateMeta, moduleKey: 'payroll' },
      },
      {
        name: 'payroll-allowances',
        path: 'allowances',
        component: PayrollAllowancesPage,
        meta: { ...adminPrivateMeta, moduleKey: 'payroll' },
      },
      {
        name: 'payroll-deductions',
        path: 'deductions',
        component: PayrollDeductionsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'payroll' },
      },
      {
        name: 'payroll-payslip',
        path: 'payslip',
        component: PayrollPayslipPage,
        meta: { ...adminPrivateMeta, moduleKey: 'payroll' },
      },
    ],
  },
];

export { payrollRoutes };
