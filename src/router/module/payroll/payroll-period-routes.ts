import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const payrollPeriodRoutes: RouteRecordRaw[] = [
  {
    name: 'payroll-period',
    path: 'payroll-period',
    component: () =>
      import('@/pages/payroll/payroll-period/PayrollPeriodPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.payroll-period.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payroll-period-create',
    path: 'payroll-period/create',
    component: () =>
      import('@/pages/payroll/payroll-period/PayrollPeriodFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.payroll-period.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payroll-period-edit',
    path: 'payroll-period/:id/edit',
    component: () =>
      import('@/pages/payroll/payroll-period/PayrollPeriodFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.payroll-period.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payroll-period-detail',
    path: 'payroll-period/:id',
    component: () =>
      import('@/pages/payroll/payroll-period/PayrollPeriodFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.payroll-period.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
