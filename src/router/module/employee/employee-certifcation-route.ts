import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeCertificationRoutes: RouteRecordRaw[] = [
  {
    name: 'certification',
    path: 'certification',
    component: () =>
      import('@/pages/employee/certification/CertificationListPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'certification-create',
    path: 'certification/create',
    component: () =>
      import('@/pages/employee/certification/CertificationForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.create', 'detail'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'certification-detail',
    path: 'certification/:id',
    component: () =>
      import('@/pages/employee/certification/CertificationForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.view', 'detail'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'certification-edit',
    path: 'certification/:id/edit',
    component: () =>
      import('@/pages/employee/certification/CertificationForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.edit', 'detail'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'employee-certification-create',
    path: 'certification/:id/create',
    component: () =>
      import('@/pages/employee/certification/EmployeeCertificationForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.create', 'detail'),
      moduleKey: 'employee',
    },
  },
];
