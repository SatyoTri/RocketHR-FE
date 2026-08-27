import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const packagePaymentSalaryRoutes: RouteRecordRaw[] = [
  {
    name: 'package-payment-salary',
    path: 'package-payment-salary',
    component: () =>
      import(
        '@/pages/payroll/packageheader/packagepaymentsalary/PackagePaymentSalaryPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('payroll.package-payment-salary.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-payment-salary-create',
    path: 'package-payment-salary/create',
    component: () =>
      import(
        '@/pages/payroll/packageheader/packagepaymentsalary/PackagePaymentFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('payroll.package-payment-salary.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-payment-salary-edit',
    path: 'package-payment-salary/:id/edit',
    component: () =>
      import(
        '@/pages/payroll/packageheader/packagepaymentsalary/PackagePaymentFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('payroll.package-payment-salary.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'package-payment-salary-detail',
    path: 'package-payment-salary/:id',
    component: () =>
      import(
        '@/pages/payroll/packageheader/packagepaymentsalary/PackagePaymentFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('payroll.package-payment-salary.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
