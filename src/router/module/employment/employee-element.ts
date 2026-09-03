import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const employeeElementRoutes: RouteRecordRaw[] = [
  {
    name: 'employee-element',
    path: 'employee-element',
    component: () =>
      import('@/pages/employment/employee-element/EmployeeElementTable.vue'),
    meta: {
      ...adminPermissionMeta('employment.employee-element.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employee-element-create',
    path: 'employee-element/create',
    component: () =>
      import('@/pages/employment/employee-element/EmployeeElementFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employee-element.create'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employee-element-edit',
    path: 'employee-element/:id/edit',
    component: () =>
      import('@/pages/employment/employee-element/EmployeeElementFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employee-element.edit'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employee-element-detail',
    path: 'employee-element/:id',
    component: () =>
      import('@/pages/employment/employee-element/EmployeeElementFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employee-element.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
];
