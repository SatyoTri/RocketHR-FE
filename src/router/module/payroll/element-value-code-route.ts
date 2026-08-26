import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const elementValueCode: RouteRecordRaw[] = [
  {
    name: 'element-value-code',
    path: 'element-value-code',
    component: () =>
      import('@/pages/payroll/elementvaluecode/ElementValueCodePage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.element-value-code.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'element-value-code-create',
    path: 'element-value-code/create',
    component: () =>
      import('@/pages/payroll/elementvaluecode/ElementValueCodeFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.element-value-code.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'element-value-code-edit',
    path: 'element-value-code/:id/edit',
    component: () =>
      import('@/pages/payroll/elementvaluecode/ElementValueCodeFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.element-value-code.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'element-value-code-detail',
    path: 'element-value-code/:id',
    component: () =>
      import('@/pages/payroll/elementvaluecode/ElementValueCodeFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.element-value-code.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
