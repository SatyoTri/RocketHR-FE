import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const employeePayrollRoutes: RouteRecordRaw[] = [
  {
    name: 'employee-payroll',
    path: 'employee-payrolls',
    component: () =>
      import('@/pages/employment/employee-payroll/EmployeePayrollPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employee-payroll.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employee-payroll-create',
    path: 'employee-payrolls/create',
    component: () =>
      import('@/pages/employment/employee-payroll/EmployeePayrollFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employee-payroll.create'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employee-payroll-edit',
    path: 'employee-payrolls/:id/edit',
    component: () =>
      import('@/pages/employment/employee-payroll/EmployeePayrollFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employee-payroll.edit'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employee-payroll-detail',
    path: 'employee-payrolls/:id',
    component: () =>
      import('@/pages/employment/employee-payroll/EmployeePayrollFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employee-payroll.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
];
