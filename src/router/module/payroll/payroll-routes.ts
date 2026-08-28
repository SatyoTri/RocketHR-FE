import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';
import { payrollPeriodRoutes } from './payroll-period-routes';
import { gradeRoutes } from './grade-routes';
import { bankRoutes } from './bank-route';
import { payrollElementRoutes } from './payroll-element-route';
import { budgetMtdCoaRoutes } from './budget-mtd-coa-route';
import { budgetMtdBranchRoutes } from './budget-mtd-branch-route';
import { elementValueCode } from './element-value-code-route';
import { packageHeaderRoutes } from './package-header-route';
import { packageRoutes } from './package-route';
import { packagePaymentSalaryRoutes } from './package-payment-salary';
import { paymentPackageRoutes } from './payment-package-route';

const payrollRoutes: RouteRecordRaw[] = [
  {
    path: '/payroll',
    component: ModuleLayout,
    meta: {
      ...adminPrivateMeta,
      ...adminPermissionMeta,
      moduleKey: 'payroll',
    },
    children: [
      ...payrollPeriodRoutes,
      ...gradeRoutes,
      ...bankRoutes,
      ...payrollElementRoutes,
      ...budgetMtdCoaRoutes,
      ...budgetMtdBranchRoutes,
      ...elementValueCode,
      ...packageHeaderRoutes,
      ...packageRoutes,
      ...packagePaymentSalaryRoutes,
      ...paymentPackageRoutes,
    ],
  },
];

export { payrollRoutes };
