import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeFamilyRoutes: RouteRecordRaw[] = [
  {
    name: 'family',
    path: 'family',
    component: () => import('@/pages/employee/family/FamilyList.vue'),
    meta: {
      ...adminPermissionMeta('employee.family.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'family-create',
    path: 'family/create',
    component: () => import('@/pages/employee/family/FamilyForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.family.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Family Create',
    },
  },
  {
    name: 'family-detail',
    path: 'family/:id',
    component: () => import('@/pages/employee/family/FamilyForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.family.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Family Detail',
    },
  },
  {
    name: 'family-edit',
    path: 'family/:id/edit',
    component: () => import('@/pages/employee/family/FamilyForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.family.edit', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Family Edit',
    },
  },
  {
    name: 'employee-family-create',
    path: 'family/:id/create',
    component: () => import('@/pages/employee/family/EmployeFamilyForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.family.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Family Create',
    },
  },
];
