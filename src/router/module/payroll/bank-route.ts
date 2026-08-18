import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const bankRoutes: RouteRecordRaw[] = [
  {
    name: 'bank',
    path: 'bank',
    component: () => import('@/pages/payroll/bank/BankListPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.bank.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'bank-create',
    path: 'bank/create',
    component: () => import('@/pages/payroll/bank/BankFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.bank.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'bank-edit',
    path: 'bank/:id/edit',
    component: () => import('@/pages/payroll/bank/BankFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.bank.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'bank-detail',
    path: 'bank/:id',
    component: () => import('@/pages/payroll/bank/BankFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.bank.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
