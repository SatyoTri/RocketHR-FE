import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const payrollElementRoutes: RouteRecordRaw[] = [
  {
    name: 'payroll-element',
    path: 'payroll-element',
    component: () =>
      import('@/pages/payroll/payroll-element/PayrollElementListPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.element.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payroll-element-create',
    path: 'payroll-element/create',
    component: () =>
      import('@/pages/payroll/payroll-element/PayrollElementFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.element.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payroll-element-edit',
    path: 'payroll-element/:id/edit',
    component: () =>
      import('@/pages/payroll/payroll-element/PayrollElementFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.element.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payroll-element-detail',
    path: 'payroll-element/:id',
    component: () =>
      import('@/pages/payroll/payroll-element/PayrollElementFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.element.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
