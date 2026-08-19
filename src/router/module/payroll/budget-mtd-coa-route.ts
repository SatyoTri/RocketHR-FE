import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const budgetMtdCoaRoutes: RouteRecordRaw[] = [
  {
    name: 'budget-mtd-coa',
    path: 'budget-mtd-coa',
    component: () =>
      import('@/pages/payroll/budget-mtd-coa/BudgetMtdCoaPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.budget-mtd-coa.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'budget-mtd-coa-create',
    path: 'budget-mtd-coa/create',
    component: () =>
      import('@/pages/payroll/budget-mtd-coa/BudgetMtdCoaFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.budget-mtd-coa.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'budget-mtd-coa-edit',
    path: 'budget-mtd-coa/:id/edit',
    component: () =>
      import('@/pages/payroll/budget-mtd-coa/BudgetMtdCoaFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.budget-mtd-coa.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'budget-mtd-coa-detail',
    path: 'budget-mtd-coa/:id',
    component: () =>
      import('@/pages/payroll/budget-mtd-coa/BudgetMtdCoaFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.budget-mtd-coa.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
