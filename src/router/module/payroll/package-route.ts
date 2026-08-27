import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const packageRoutes: RouteRecordRaw[] = [
  {
    name: 'package',
    path: 'package',
    component: () =>
      import('@/pages/payroll/packageheader/package/PackagePage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.package.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-create',
    path: 'package/create',
    component: () =>
      import('@/pages/payroll/packageheader/package/PackageFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.package.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-edit',
    path: 'package/:id/edit',
    component: () =>
      import('@/pages/payroll/packageheader/package/PackageFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.package.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-detail',
    path: 'package/:id',
    component: () =>
      import('@/pages/payroll/packageheader/package/PackageFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.package.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
