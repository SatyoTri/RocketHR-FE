import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeCertificationRoutes: RouteRecordRaw[] = [
  {
    name: 'certification',
    path: 'certification',
    component: () =>
      import('@/pages/Employee/certification/CertificationListPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'certification-create',
    path: 'certification/create',
    component: () =>
      import('@/pages/Employee/certification/CertificationForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Certification Create',
    },
  },
  {
    name: 'certification-detail',
    path: 'certification/:id',
    component: () =>
      import('@/pages/Employee/certification/CertificationForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Certification Detail',
    },
  },
  {
    name: 'certification-edit',
    path: 'certification/:id/edit',
    component: () =>
      import('@/pages/Employee/certification/CertificationForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.edit', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Certification Edit',
    },
  },
];
