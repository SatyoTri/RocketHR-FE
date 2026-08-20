import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const budgetMtdBranchRoutes: RouteRecordRaw[] = [
  {
    name: 'budget-mtd-branch',
    path: 'budget-mtd-branch',
    component: () =>
      import('@/pages/payroll/budget-mtd-branch/BudgetMtfBranchPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.budget-mtd-branch.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'budget-mtd-branch-create',
    path: 'budget-mtd-branch/create',
    component: () =>
      import('@/pages/payroll/budget-mtd-branch/BudgetMtdBranchForm.vue'),
    meta: {
      ...adminPermissionMeta('payroll.budget-mtd-branch.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'budget-mtd-branch-edit',
    path: 'budget-mtd-branch/:id/edit',
    component: () =>
      import('@/pages/payroll/budget-mtd-branch/BudgetMtdBranchForm.vue'),
    meta: {
      ...adminPermissionMeta('payroll.budget-mtd-branch.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'budget-mtd-branch-detail',
    path: 'budget-mtd-branch/:id',
    component: () =>
      import('@/pages/payroll/budget-mtd-branch/BudgetMtdBranchForm.vue'),
    meta: {
      ...adminPermissionMeta('payroll.budget-mtd-branch.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
