import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const employementListRoutes: RouteRecordRaw[] = [
  {
    name: 'employment',
    path: 'employment-list',
    component: () => import('@/pages/employment/EmploymentPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employment-create',
    path: 'employment-list/create',
    component: () => import('@/pages/employment/EmploymentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.create'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employment-edit',
    path: 'employment-list/:id/edit',
    component: () => import('@/pages/employment/EmploymentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.edit'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employment-detail',
    path: 'employment-list/:id',
    component: () => import('@/pages/employment/EmploymentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
];
