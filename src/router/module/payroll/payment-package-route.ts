import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const paymentPackageRoutes: RouteRecordRaw[] = [
  {
    name: 'payment-package',
    path: 'payment-package',
    component: () =>
      import(
        '@/pages/payroll/packageheader/paymentpackage/PaymentPackagePage.vue'
      ),
    meta: {
      ...adminPermissionMeta('payroll.payment-package.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payment-package-create',
    path: 'payment-package/create',
    component: () =>
      import(
        '@/pages/payroll/packageheader/paymentpackage/PaymentPackageFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('payroll.payment-package.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payment-package-edit',
    path: 'payment-package/:id/edit',
    component: () =>
      import(
        '@/pages/payroll/packageheader/paymentpackage/PaymentPackageFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('payroll.payment-package.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'payment-package-detail',
    path: 'payment-package/:id',
    component: () =>
      import(
        '@/pages/payroll/packageheader/paymentpackage/PaymentPackageFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('payroll.payment-package.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
