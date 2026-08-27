import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const packageHeaderRoutes: RouteRecordRaw[] = [
  {
    name: 'package-header',
    path: 'package-header',
    component: () =>
      import('@/pages/payroll/packageheader/PackageHeaderPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.package-header.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-header-create',
    path: 'package-header/create',
    component: () =>
      import('@/pages/payroll/packageheader/PackageHeaderForm.vue'),
    meta: {
      ...adminPermissionMeta('payroll.package-header.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-header-edit',
    path: 'package-header/:id/edit',
    component: () =>
      import('@/pages/payroll/packageheader/PackageHeaderForm.vue'),
    meta: {
      ...adminPermissionMeta('payroll.package-header.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-header-detail',
    path: 'package-header/:id',
    component: () =>
      import('@/pages/payroll/packageheader/PackageHeaderForm.vue'),
    meta: {
      ...adminPermissionMeta('payroll.package-header.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
